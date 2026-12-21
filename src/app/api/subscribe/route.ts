import { getDatabase } from '@/lib/db/connection';
import { SubscribeFormData } from '@/lib/db/models';
import { sendSubscriptionConfirmation } from '@/lib/email/sendgrid';
// import { appendSubscribeForm } from '@/lib/googleSheets'; // TODO: Function needs to be implemented
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    // Get source tracking data
    const sourcePage = formData.get('sourcePage') as string | null;
    const sourceType = formData.get('sourceType') as 'blog' | 'news' | 'thought_leadership' | null;

    // Validate required fields
    if (!name || !email) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Save to database
    const db = await getDatabase();
    const collection = db.collection<SubscribeFormData>('SubscribeUs_Form');

    // Check if email already exists
    const existingSubscriber = await collection.findOne({ email: email.trim().toLowerCase() });

    if (existingSubscriber) {
      return NextResponse.json(
        {
          success: true,
          message: 'Already subscribed',
          id: existingSubscriber._id,
        },
        { status: 200 }
      );
    }

    // Create subscription data for new subscriber
    const subscribeData: Omit<SubscribeFormData, '_id'> = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      createdAt: new Date(),
      updatedAt: new Date(),
      source: 'subscribe_form',
    };

    // Add source tracking data if available
    if (sourcePage) {
      subscribeData.sourcePage = sourcePage;
    }
    if (sourceType) {
      subscribeData.sourceType = sourceType;
    }

    const result = await collection.insertOne(subscribeData as SubscribeFormData);

    if (!result.insertedId) {
      throw new Error('Failed to save subscription to database');
    }

    // Save to Google Sheets (non-blocking - don't fail if Sheets fails)
    // TODO: Implement appendSubscribeForm function in googleSheets.ts
    // try {
    //   await appendSubscribeForm({
    //     name: subscribeData.name,
    //     email: subscribeData.email,
    //     ...(subscribeData.sourcePage && { sourcePage: subscribeData.sourcePage }),
    //     ...(subscribeData.sourceType && { sourceType: subscribeData.sourceType }),
    //     createdAt: subscribeData.createdAt,
    //   });
    // } catch (sheetsError) {
    //   // Log error but don't fail the subscription
    //   console.error('Failed to save to Google Sheets (non-critical):', sheetsError);
    // }

    // Send confirmation email to user (don't fail if email fails)
    try {
      await sendSubscriptionConfirmation({
        name: subscribeData.name,
        email: subscribeData.email,
        ...(subscribeData.sourcePage && { sourcePage: subscribeData.sourcePage }),
        ...(subscribeData.sourceType && { sourceType: subscribeData.sourceType }),
      });
    } catch (emailError) {
      // Log error but don't fail the subscription
      console.error('Failed to send subscription confirmation email:', emailError);
      // Continue with success response even if email fails
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Subscription submitted successfully',
        id: result.insertedId,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error('Subscription form submission error:', error);

    // Handle specific error types
    if (error instanceof Error) {
      // Handle FormData parsing errors
      if (error.message.includes('FormData') || error.message.includes('multipart')) {
        return NextResponse.json(
          {
            error: 'Invalid form data',
            message: 'There was an issue processing your form. Please try again.',
          },
          { status: 400 }
        );
      }
    }

    // Return more specific error information
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';

    return NextResponse.json(
      {
        error: 'Internal server error',
        message: `Failed to submit subscription form: ${errorMessage}`,
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    { error: 'Method not allowed' },
    { status: 405 }
  );
}