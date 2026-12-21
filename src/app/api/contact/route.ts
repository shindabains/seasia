import { NextRequest, NextResponse } from 'next/server';
import { writeFile, mkdir } from 'fs/promises';
import { getDatabase } from '@/lib/db/connection';
// import Contact from '@/models/Contact'; // Using native MongoDB driver instead of mongoose
import { sendContactEmail } from '@/lib/sendEmail';
import { writeToGoogleSheets } from '@/lib/googleSheets';
import { getUploadsDir } from '@/lib/uploads';

const RECAPTCHA_SECRET_KEY = process.env.RECAPTCHA_SECRET_KEY;
const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB

interface RecaptchaResponse {
  success: boolean;
  'error-codes'?: string[];
}

async function verifyRecaptcha(token: string): Promise<boolean> {
  if (!RECAPTCHA_SECRET_KEY) {
    console.warn('RECAPTCHA_SECRET_KEY not configured, skipping verification');
    return true; // Skip verification in development if not configured
  }

  try {
    const response = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        secret: RECAPTCHA_SECRET_KEY,
        response: token,
      }),
    });

    const data: RecaptchaResponse = await response.json();
    return data.success;
  } catch (error) {
    console.error('reCAPTCHA verification error:', error);
    return false;
  }
}

export async function POST(request: NextRequest) {
  try {
    // Parse form data
    const formData = await request.formData();

    // Extract fields
    const firstName = formData.get('firstName') as string;
    const lastName = formData.get('lastName') as string;
    const email = formData.get('email') as string;
    const phone = formData.get('phone') as string;
    const budget = formData.get('budget') as string;
    const message = formData.get('message') as string;
    const nda = formData.get('nda') === 'true';
    const smsConsent = formData.get('smsConsent') === 'true';
    const recaptchaToken = formData.get('recaptchaToken') as string;
    const sourcePage = formData.get('sourcePage') as string;

    // Validate required fields
    if (!firstName || !email || !message) {
      return NextResponse.json(
        { error: 'Missing required fields: firstName, email, and message are required' },
        { status: 400 }
      );
    }

    const isProduction = process.env.NODE_ENV === 'production';

// Always log for debugging (remove later)
console.log('recaptchaToken:', recaptchaToken, 'isProduction:', isProduction);

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Dubai landing form has no captcha widget — skip verification for that page only.
    const skipRecaptcha =
      typeof sourcePage === "string" &&
      (sourcePage.includes("/ae/ecommerce-development") ||
        sourcePage.includes("/us/ecommerce-development") ||
        sourcePage.includes("/dubai-uae"));

    // Verify reCAPTCHA (if token provided or if secret key is configured)
    if (RECAPTCHA_SECRET_KEY && !skipRecaptcha) {
      if (!recaptchaToken) {
        return NextResponse.json(
          { error: 'reCAPTCHA token missing. Please refresh and try again.' },
          { status: 400 }
        );
      }
    
      const isValidCaptcha = await verifyRecaptcha(recaptchaToken);
    
      if (!isValidCaptcha) {
        // In development → allow but warn
        if (!isProduction) {
          console.warn('⚠️ Invalid reCAPTCHA token (allowed in development)');
        } else {
          return NextResponse.json(
            { error: 'reCAPTCHA verification failed. Please try again.' },
            { status: 400 }
          );
        }
      }
    } else {
      console.warn('⚠️ RECAPTCHA_SECRET_KEY not set');
    }

    // Process files
    const files: {
      filename: string;
      originalName: string;
      mimetype: string;
      size: number;
      path: string;
    }[] = [];

    const fileEntries = formData.getAll('files');
    
    const uploadsDir = getUploadsDir();

    if (fileEntries.length > 0) {
      await mkdir(uploadsDir, { recursive: true });
    }

    for (const fileEntry of fileEntries) {
      if (fileEntry instanceof File && fileEntry.size > 0) {
        // Validate file size
        if (fileEntry.size > MAX_FILE_SIZE) {
          return NextResponse.json(
            { 
              error: `File "${fileEntry.name}" exceeds the maximum allowed size of 2MB`,
              message: `File size must be less than 2MB. "${fileEntry.name}" is ${(fileEntry.size / (1024 * 1024)).toFixed(2)}MB`
            },
            { status: 400 }
          );
        }

        // Generate unique filename
        const uniqueFilename = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}-${fileEntry.name.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
        const filePath = getUploadsDir(uniqueFilename);
        const publicPath = `/api/uploads/${uniqueFilename}`;

        // Convert file to buffer and save to disk
        const arrayBuffer = await fileEntry.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        await writeFile(filePath, buffer);

        files.push({
          filename: uniqueFilename,
          originalName: fileEntry.name,
          mimetype: fileEntry.type,
          size: fileEntry.size,
          path: publicPath,
        });
      }
    }


    // Get database connection and save contact
    const db = await getDatabase();
    const contactsCollection = db.collection('contacts');
    
    const contactData = {
      firstName: firstName.trim(),
      lastName: lastName?.trim() || '',
      email: email.trim().toLowerCase(),
      phone: phone?.trim() || '',
      budget: budget?.trim() || '',
      message: message.trim(),
      nda,
      smsConsent,
      files: files.length > 0 ? files : undefined,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Save to database
    const result = await contactsCollection.insertOne(contactData);
    const contactId = result.insertedId;

    // Send email notification (don't block on email failure)
    try {
      await sendContactEmail({
        firstName: firstName.trim(),
        lastName: lastName?.trim() || '',
        email: email.trim().toLowerCase(),
        phone: phone?.trim() || '',
        budget: budget?.trim() || '',
        message: message.trim(),
        nda,
        smsConsent,
        sourcePage: sourcePage?.trim() || '',
        files: files.length > 0 ? files : undefined,
      });
    } catch (emailError) {
      console.error('Email sending failed, but form submission succeeded:', emailError);
      // Don't fail the request if email fails - the contact was saved successfully
    }

    // Write to Google Sheets (don't block on Google Sheets failure)
    try {
      await writeToGoogleSheets({
        firstName: firstName.trim(),
        lastName: lastName?.trim() || '',
        email: email.trim().toLowerCase(),
        phone: phone?.trim() || '',
        budget: budget?.trim() || '',
        message: message.trim(),
        nda,
        smsConsent,
        sourcePage: sourcePage?.trim() || '',
        files: files.length > 0 ? files : undefined,
      });
    } catch (sheetsError) {
      console.error('Google Sheets write failed, but form submission succeeded:', sheetsError);
      // Don't fail the request if Google Sheets fails - the contact was saved successfully
    }

    // Return success response
    return NextResponse.json(
      { 
        success: true, 
        message: 'Contact form submitted successfully',
        id: contactId 
      },
      { status: 201 }
    );

  } catch (error) {
    console.error('Contact form submission error:', error);
    
    // Handle mongoose validation errors
    if (error instanceof Error && error.name === 'ValidationError') {
      return NextResponse.json(
        { error: 'Validation error', message: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Internal server error. Please try again later.' },
      { status: 500 }
    );
  }
}

// GET endpoint to check API status (optional, for debugging)
export async function GET() {
  const { debugEmailConfig } = await import('@/lib/sendEmail');
  const emailConfig = debugEmailConfig();

  return NextResponse.json({
    status: 'Contact API is running',
    emailConfig: {
      ...emailConfig,
      // Don't expose the actual API key for security
      sendGridKeyLength: emailConfig.sendGridKeyLength
    },
    timestamp: new Date().toISOString()
  });
}

