import { getDatabase } from '@/lib/db/connection';
import { SubscribeFormData } from '@/lib/db/models';
import { sendViaSendGridApi } from './sendgridApi';

if (!process.env?.SENDGRID_API_KEY) {
  console.warn('SENDGRID_API_KEY not found. Email functionality will be disabled.');
}

export interface EmailData {
  to: string | string[];
  from: string;
  subject: string;
  html: string;
  text?: string;
  cc?: string | string[];
}

export interface EmailResult {
  success: boolean;
  messageId?: string;
  statusCode?: number;
  attempt?: number;
  error?: string;
  code?: string;
  attempts?: number;
}

export const sendEmail = async (emailData: EmailData, retries = 3): Promise<EmailResult> => {
  // Check if SendGrid is configured
  if (!process.env.SENDGRID_API_KEY) {
    console.error('SendGrid API key not found in environment variables');
    return { success: false, error: 'SendGrid not configured - API key missing' };
  }

  // Validate required email fields
  const toEmails = Array.isArray(emailData.to) ? emailData.to : [emailData.to];
  if (!emailData.to || toEmails.length === 0 || !emailData.from || !emailData.subject) {
    console.error('Missing required email fields:', { to: emailData.to, from: emailData.from, subject: emailData.subject });
    return { success: false, error: 'Missing required email fields' };
  }

  const msg = {
    to: emailData.to,
    from: emailData.from,
    subject: emailData.subject,
    html: emailData.html,
    ...(emailData.text && { text: emailData.text }),
    ...(emailData.cc && { cc: emailData.cc }),
  };
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const result = await sendViaSendGridApi(msg);
  
      if (result.success) {
        return {
          success: true,
          messageId: result.messageId,
          statusCode: result.statusCode,
          attempt,
        };
      }
  
      if (result.success === false) {
        throw Object.assign(new Error(result.error || 'SendGrid failed'), {
          response: { statusCode: result.statusCode },
        });
      }
  
    } catch (error: unknown) {
      const isLastAttempt = attempt === retries;
  
      const statusCode =
        typeof error === 'object' && error !== null && 'response' in error
          ? (error as { response?: { statusCode?: number } }).response?.statusCode
          : undefined;
  
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
  
      // 🚫 Optional: stop retrying for non-retryable errors
      const retryableStatusCodes = [429, 500, 502, 503, 504];
      const shouldRetry = retryableStatusCodes.includes(statusCode);
  
      if (isLastAttempt || !shouldRetry) {
        return {
          success: false,
          error: errorMessage,
          attempts: attempt, // 👈 use actual attempts, not retries
          ...(statusCode && { statusCode }),
        };
      }
  
      console.warn(`Retrying (${attempt}/${retries}) due to error:`, errorMessage);
  
      // ⏳ Exponential backoff
      const delay = Math.pow(2, attempt - 1) * 1000;
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }
  // This should never be reached, but TypeScript requires it
  return {
    success: false,
    error: 'Unexpected error: retry loop completed without return',
    attempts: retries
  };
};

export const sendContactFormNotification = async (formData: {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  message: string;
  website?: string;
  services?: string;
  nda?: boolean;
  files?: {
    name: string;
    size: number;
    type: string;
    url: string;
  }[];
}): Promise<EmailResult> => {

  const toEmail = formData.email; // Send to the user who submitted the form
  const fromEmail = process.env.SENDGRID_FROM_EMAIL || 'noreply@yourdomain.com';

  // Validate email address
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(toEmail)) {
    console.error('Invalid recipient email address:', toEmail);
    return { success: false, error: 'Invalid recipient email address' };
  }

  if (!fromEmail || fromEmail === 'noreply@yourdomain.com') {
    console.error('SENDGRID_FROM_EMAIL not configured properly');
    return { success: false, error: 'Sender email not configured' };
  }

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #333; border-bottom: 2px solid #007bff; padding-bottom: 10px;">
        Thank You for Contacting Us!
      </h2>
      
      <p>Dear ${formData.firstName} ${formData.lastName},</p>
      
      <p>Thank you for reaching out to us through our contact form. We have received your message and will get back to you as soon as possible.</p>
      
      <p>Our team typically responds within 24 hours during business days. If you have any urgent inquiries, please don't hesitate to call us directly.</p>
      
      <div style="background-color: #f8f9fa; padding: 20px; border-radius: 5px; margin: 20px 0;">
        <h3 style="color: #495057; margin-top: 0;">Your Message</h3>
        <p style="white-space: pre-wrap; line-height: 1.6; background-color: #fff; padding: 15px; border-radius: 5px; border: 1px solid #dee2e6;">${formData.message}</p>
      </div>
      
      ${formData.website ? `
      <div style="background-color: #f8f9fa; padding: 20px; border-radius: 5px; margin: 20px 0;">
        <h3 style="color: #495057; margin-top: 0;">Website</h3>
        <p style="background-color: #fff; padding: 15px; border-radius: 5px; border: 1px solid #dee2e6; margin: 0;">
          <a href="${formData.website}" style="color: #007bff; text-decoration: none;">${formData.website}</a>
        </p>
      </div>
      ` : ''}
      
      ${formData.services ? `
      <div style="background-color: #f8f9fa; padding: 20px; border-radius: 5px; margin: 20px 0;">
        <h3 style="color: #495057; margin-top: 0;">Services Interested In</h3>
        <p style="background-color: #fff; padding: 15px; border-radius: 5px; border: 1px solid #dee2e6; margin: 0;">${formData.services}</p>
      </div>
      ` : ''}
      
      ${formData.nda ? `
      <div style="background-color: #e8f5e8; padding: 20px; border-radius: 5px; margin: 20px 0; border-left: 4px solid #28a745;">
        <h3 style="color: #155724; margin-top: 0;">NDA Request</h3>
        <p style="color: #155724; margin: 0;">You have requested to sign an NDA. Our team will send you the necessary documentation.</p>
      </div>
      ` : ''}
      
      ${formData.files && formData.files.length > 0 ? `
      <div style="background-color: #f8f9fa; padding: 20px; border-radius: 5px; margin: 20px 0;">
        <h3 style="color: #495057; margin-top: 0;">Attached Files</h3>
        <ul style="background-color: #fff; padding: 15px; border-radius: 5px; border: 1px solid #dee2e6; margin: 0;">
          ${formData.files.map(file => `<li style="margin-bottom: 8px;">${file.name} (${Math.round(file.size / 1024)} KB)</li>`).join('')}
        </ul>
      </div>
      ` : ''}
      
      <div style="background-color: #f8f9fa; padding: 20px; border-radius: 5px; margin: 20px 0;">
        <h3 style="color: #495057; margin-top: 0;">What happens next?</h3>
        <ul style="color: #6c757d;">
          <li>We'll review your message and requirements</li>
          <li>Our team will prepare a personalized response</li>
          <li>We'll contact you via email or phone</li>
          <li>We'll schedule a consultation if needed</li>
        </ul>
      </div>
      
      <p>In the meantime, feel free to explore our website to learn more about our services.</p>
      
      <p>Best regards,<br>The Team</p>
      
      <div style="margin-top: 30px; padding: 15px; background-color: #e9ecef; border-radius: 5px;">
        <p style="margin: 0; color: #6c757d; font-size: 12px;">
          This is an automated confirmation email. Please do not reply to this email.
        </p>
      </div>
    </div>
  `;

  const text = `
Thank You for Contacting Us!

Dear ${formData.firstName} ${formData.lastName},

Thank you for reaching out to us through our contact form. We have received your message and will get back to you as soon as possible.

Our team typically responds within 24 hours during business days. If you have any urgent inquiries, please don't hesitate to call us directly.

Your Message:
${formData.message}

What happens next?
- We'll review your message and requirements
- Our team will prepare a personalized response
- We'll contact you via email or phone
- We'll schedule a consultation if needed

In the meantime, feel free to explore our website to learn more about our services.

Best regards,
The Team

This is an automated confirmation email. Please do not reply to this email.
  `;

  return sendEmail({
    to: toEmail,
    from: fromEmail,
    subject: 'Thank You for Contacting Us - We\'ll Be In Touch Soon!',
    html,
    text,
  });
};

export const sendAdminNotification = async (formData: {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  message: string;
  website?: string;
  services?: string;
  nda?: boolean;
  files?: {
    name: string;
    size: number;
    type: string;
    url: string;
  }[];
}): Promise<EmailResult> => {

  // Primary recipient for all admin notifications
  const primaryAdminEmail = 'dudejaanjali@seasiainfotech.com';
  // Optional additional admin email from environment
  const envAdminEmail = process.env.SENDGRID_ADMIN_EMAIL || process.env.SENDGRID_FROM_EMAIL || 'admin@yourdomain.com';
  const fromEmail = process.env.SENDGRID_FROM_EMAIL || 'noreply@yourdomain.com';

  // Validate email addresses
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(primaryAdminEmail)) {
    console.error('Invalid primary admin email address:', primaryAdminEmail);
    return { success: false, error: 'Invalid primary admin email address' };
  }

  if (!fromEmail || fromEmail === 'noreply@yourdomain.com') {
    console.error('SENDGRID_FROM_EMAIL not configured properly');
    return { success: false, error: 'Sender email not configured' };
  }

  // Build "To" list with both emails
  const toEmails: string[] = [primaryAdminEmail];
  if (emailRegex.test(envAdminEmail) && envAdminEmail !== primaryAdminEmail && envAdminEmail !== 'admin@yourdomain.com') {
    toEmails.push(envAdminEmail);
  }

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #e5e5e5; border-radius: 4px;">
      
      <!-- Header -->
      <div style="background: #f8f9fa; padding: 20px; border-bottom: 1px solid #e5e5e5;">
        <h1 style="color: #333; margin: 0; font-size: 20px; font-weight: 600;">
          New Contact Form Submission
        </h1>
        <p style="color: #666; margin: 4px 0 0 0; font-size: 14px;">
          ${formData.firstName} ${formData.lastName} - ${new Date().toLocaleString()}
        </p>
      </div>
      
      <!-- Contact Details -->
      <div style="padding: 20px;">
        <div style="margin-bottom: 16px;">
          <strong style="color: #333; font-size: 14px;">Email:</strong>
          <a href="mailto:${formData.email}" style="color: #0066cc; text-decoration: none; margin-left: 8px;">${formData.email}</a>
        </div>
        
        ${formData.phone ? `
        <div style="margin-bottom: 16px;">
          <strong style="color: #333; font-size: 14px;">Phone:</strong>
          <a href="tel:${formData.phone}" style="color: #0066cc; text-decoration: none; margin-left: 8px;">${formData.phone}</a>
        </div>
        ` : ''}
        
        ${formData.website ? `
        <div style="margin-bottom: 16px;">
          <strong style="color: #333; font-size: 14px;">Website:</strong>
          <a href="${formData.website}" style="color: #0066cc; text-decoration: none; margin-left: 8px;">${formData.website}</a>
        </div>
        ` : ''}
        
        ${formData.services ? `
        <div style="margin-bottom: 16px;">
          <strong style="color: #333; font-size: 14px;">Services:</strong>
          <span style="color: #666; margin-left: 8px;">${formData.services}</span>
        </div>
        ` : ''}
      </div>
      
      <!-- Message -->
      <div style="padding: 0 20px 20px 20px;">
        <strong style="color: #333; font-size: 14px; display: block; margin-bottom: 8px;">Message:</strong>
        <div style="background: #f8f9fa; padding: 16px; border-radius: 4px; border-left: 3px solid #0066cc;">
          <p style="white-space: pre-wrap; line-height: 1.5; color: #333; margin: 0; font-size: 14px;">
            ${formData.message}
          </p>
        </div>
      </div>
      
      ${formData.nda ? `
      <!-- NDA Notice -->
      <div style="padding: 0 20px 20px 20px;">
        <div style="background: #fff3cd; padding: 12px; border-radius: 4px; border-left: 3px solid #ffc107;">
          <p style="margin: 0; font-size: 14px; color: #856404;">
            <strong>NDA Request:</strong> This client has requested to sign an NDA.
          </p>
        </div>
      </div>
      ` : ''}
      
      ${formData.files && formData.files.length > 0 ? `
      <!-- Files -->
      <div style="padding: 0 20px 20px 20px;">
        <strong style="color: #333; font-size: 14px; display: block; margin-bottom: 8px;">Attached Files (${formData.files.length}):</strong>
        <ul style="margin: 0; padding-left: 20px; font-size: 14px; color: #666;">
          ${formData.files.map(file => `
            <li style="margin-bottom: 4px;">
              ${file.name} (${Math.round(file.size / 1024)} KB)
            </li>
          `).join('')}
        </ul>
      </div>
      ` : ''}
      
      <!-- Actions -->
      <div style="padding: 20px; background: #f8f9fa; border-top: 1px solid #e5e5e5;">
        <a href="mailto:${formData.email}?subject=Re: Your Contact Form Submission" style="display: inline-block; background: #0066cc; color: white; text-decoration: none; padding: 10px 16px; border-radius: 4px; font-weight: 500; font-size: 14px; margin-right: 8px;">
          Reply
        </a>
        ${formData.phone ? `
        <a href="tel:${formData.phone}" style="display: inline-block; background: #28a745; color: white; text-decoration: none; padding: 10px 16px; border-radius: 4px; font-weight: 500; font-size: 14px;">
          Call
        </a>
        ` : ''}
      </div>
      
    </div>
  `;

  const text = `
 New Contact Form Submission

Contact Information:
Name: ${formData.firstName} ${formData.lastName}
Email: ${formData.email}
${formData.phone ? `Phone: ${formData.phone}` : ''}
Submitted: ${new Date().toLocaleString()}

Message:
${formData.message}

Quick Actions:
- Reply to ${formData.firstName}: mailto:${formData.email}?subject=Re: Your Contact Form Submission
${formData.phone ? `- Call ${formData.firstName}: tel:${formData.phone}` : ''}

This notification was sent from your website's contact form.
  `;

  return sendEmail({
    to: toEmails,
    from: fromEmail,
    subject: ` New Contact Form Submission from ${formData.firstName} ${formData.lastName}`,
    html,
    text,
  });
};

export const sendSubscriptionConfirmation = async (subscriptionData: {
  name: string;
  email: string;
  sourcePage?: string;
  sourceType?: 'blog' | 'news' | 'thought_leadership' | null;
}): Promise<EmailResult> => {
  const toEmail = subscriptionData.email;
  const fromEmail = process.env.SENDGRID_FROM_EMAIL || 'noreply@yourdomain.com';

  // Validate email address
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(toEmail)) {
    console.error('Invalid recipient email address:', toEmail);
    return { success: false, error: 'Invalid recipient email address' };
  }

  if (!fromEmail || fromEmail === 'noreply@yourdomain.com') {
    console.error('SENDGRID_FROM_EMAIL not configured properly');
    return { success: false, error: 'Sender email not configured' };
  }

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://www.makemybrandlabs.com';

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #333; border-bottom: 2px solid #007bff; padding-bottom: 10px;">
        Thank You for Subscribing!
      </h2>
      
      <p>Dear ${subscriptionData.name},</p>
      
      <p>Thank you for subscribing to our newsletter! We're excited to have you join our community.</p>
      
      <p>You'll now receive updates about our latest content, insights, and special offers directly in your inbox.</p>
      
      
      
      <div style="background-color: #ffffff; border: 1px solid #e5e7eb; border-radius: 10px; padding: 20px; margin: 25px 0;">
        <h3 style="color: #333;">Explore Our Content Hubs</h3>
        <p style="color: #6c757d;">Stay inspired with stories, announcements, and expert insights tailored to help your brand grow.</p>
        <div style="display: flex; flex-direction: column; gap: 15px;">
          <div style="border: 1px solid #e5e7eb; border-radius: 8px; padding: 15px;">
            <h4 style="margin: 0 0 8px 0; color: #0f172a;">Blog Insights</h4>
            <p style="margin: 0 0 12px 0; color: #475569;">Deep dives into branding, marketing tactics, and growth strategies.</p>
            <a href="${baseUrl}/blogs" style="display: inline-block; padding: 10px 16px; background: #2563eb; color: #fff; text-decoration: none; border-radius: 6px;">Visit Blogs</a>
          </div>
          <div style="border: 1px solid #e5e7eb; border-radius: 8px; padding: 15px;">
            <h4 style="margin: 0 0 8px 0; color: #0f172a;">News &amp; Press</h4>
            <p style="margin: 0 0 12px 0; color: #475569;">Latest announcements, partnerships, and market news from our team.</p>
            <a href="${baseUrl}/news-pr" style="display: inline-block; padding: 10px 16px; background: #0ea5e9; color: #fff; text-decoration: none; border-radius: 6px;">Visit News &amp; PR</a>
          </div>
          <div style="border: 1px solid #e5e7eb; border-radius: 8px; padding: 15px;">
            <h4 style="margin: 0 0 8px 0; color: #0f172a;">Thought Leadership</h4>
            <p style="margin: 0 0 12px 0; color: #475569;">Future-focused perspectives and strategic insights from our experts.</p>
            <a href="${baseUrl}/thought-leadership" style="display: inline-block; padding: 10px 16px; background: #8b5cf6; color: #fff; text-decoration: none; border-radius: 6px;">Visit Thought Leadership</a>
          </div>
        </div>
      </div>
      
      <p>We're committed to providing you with valuable content and will never spam your inbox.</p>
      
      <p>Best regards,<br>The Team</p>
      
      <div style="margin-top: 30px; padding: 15px; background-color: #e9ecef; border-radius: 5px;">
        <p style="margin: 0; color: #6c757d; font-size: 12px;">
          This is an automated confirmation email. Please do not reply to this email.
        </p>
      </div>
    </div>
  `;

  const text = `
Thank You for Subscribing!

Dear ${subscriptionData.name},

Thank you for subscribing to our newsletter! We're excited to have you join our community.

You'll now receive updates about our latest content, insights, and special offers directly in your inbox.


Explore Our Content Hubs:
- Blogs: Deep dives into branding, marketing tactics, and growth strategies (${baseUrl}/blogs)
- News & PR: Latest announcements, partnerships, and market news (${baseUrl}/news-pr)
- Thought Leadership: Future-focused perspectives from our experts (${baseUrl}/thought-leadership)

We're committed to providing you with valuable content and will never spam your inbox.

Best regards,
The Team

This is an automated confirmation email. Please do not reply to this email.
  `;

  return sendEmail({
    to: toEmail,
    from: fromEmail,
    subject: 'Welcome! Thank You for Subscribing to Our Newsletter',
    html,
    text,
  });
};

export const sendNewsletterToSubscribers = async (contentData: {
  title: string;
  slug: string;
  excerpt?: string;
  featuredImage?: string;
  publishDate?: string;
  author?: string;
  tags?: string[];
  contentType: 'blog' | 'news' | 'press-release' | 'thought-leadership';
}): Promise<EmailResult> => {
  const fromEmail = process.env.SENDGRID_FROM_EMAIL || 'noreply@yourdomain.com';

  if (!fromEmail || fromEmail === 'noreply@yourdomain.com') {
    console.error('SENDGRID_FROM_EMAIL not configured properly');
    return { success: false, error: 'Sender email not configured' };
  }

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://www.makemybrandlabs.com';

  // Determine content URL based on type
  let contentUrl = '';
  let contentTypeLabel = '';
  switch (contentData.contentType) {
    case 'blog':
      contentUrl = `${baseUrl}/blog/${contentData.slug}`;
      contentTypeLabel = 'Blog';
      break;
    case 'news':
      contentUrl = `${baseUrl}/news-pr/${contentData.slug}`;
      contentTypeLabel = 'News';
      break;
    case 'press-release':
      contentUrl = `${baseUrl}/news-pr/${contentData.slug}`;
      contentTypeLabel = 'Press Release';
      break;
    case 'thought-leadership':
      contentUrl = `${baseUrl}/thought-leadership/${contentData.slug}`;
      contentTypeLabel = 'Thought Leadership';
      break;
  }

  // Format date
  const formattedDate = contentData.publishDate
    ? new Date(contentData.publishDate).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
    : new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

  // Get featured image URL (make absolute if relative)
  const featuredImageUrl = contentData.featuredImage
    ? (contentData.featuredImage.startsWith('http')
      ? contentData.featuredImage
      : `${baseUrl}${contentData.featuredImage.startsWith('/') ? '' : '/'}${contentData.featuredImage}`)
    : null;

  // Create personalized greeting based on content type
  const greeting = `We're excited to share our latest ${contentTypeLabel.toLowerCase()} with you!`;

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #ffffff;">
      <!-- Header -->
      <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px 20px; text-align: center; border-radius: 8px 8px 0 0;">
        <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: 600;">New ${contentTypeLabel} Published!</h1>
      </div>

      <!-- Content Card -->
      <div style="background-color: #ffffff; border: 1px solid #e5e7eb; border-radius: 0 0 8px 8px; padding: 0; overflow: hidden;">
        ${featuredImageUrl ? `
        <!-- Featured Image -->
        <div style="width: 100%; height: 300px; overflow: hidden; background-color: #f3f4f6;">
          <img src="${featuredImageUrl}" alt="${contentData.title}" style="width: 100%; height: 100%; object-fit: cover; display: block;" />
        </div>
        ` : ''}
        
        <!-- Content -->
        <div style="padding: 30px;">
          <!-- Greeting -->
          <p style="color: #374151; font-size: 16px; line-height: 1.6; margin: 0 0 20px 0; font-weight: 500;">
            ${greeting}
          </p>

          <!-- Title -->
          <h2 style="color: #111827; margin: 0 0 15px 0; font-size: 22px; font-weight: 600; line-height: 1.3;">
            ${contentData.title}
          </h2>

          <!-- Date -->
          <div style="display: flex; align-items: center; gap: 6px; color: #6b7280; font-size: 14px; margin-bottom: 20px; padding-bottom: 20px; border-bottom: 1px solid #e5e7eb;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            <span>${formattedDate}</span>
          </div>

          <!-- Excerpt -->
          ${contentData.excerpt ? `
          <div style="margin-bottom: 25px;">
            <p style="color: #374151; font-size: 16px; line-height: 1.6; margin: 0;">
              ${contentData.excerpt}
            </p>
          </div>
          ` : ''}

          <!-- CTA Button -->
          <div style="text-align: center; margin-top: 30px;">
            <a href="${contentUrl}" 
               style="
                  display: inline-block; 
                  padding: 14px 32px; 
                  background-color: #2563eb; 
                  color: #ffffff; 
                  text-decoration: none; 
                  border-radius: 6px; 
                  font-weight: 600; 
                  font-size: 16px; 
                  box-shadow: 0 4px 6px rgba(37, 99, 235, 0.3); 
                  transition: transform 0.2s;"
            >
              Read Full Article
            </a>
          </div>

        </div>
      </div>

      <!-- Footer -->
      <div style="text-align: center; padding: 30px 20px; color: #6b7280; font-size: 14px;">
        <p style="margin: 0 0 10px 0;">Thank you for being a valued subscriber!</p>
        <p style="margin: 0; font-size: 12px;">
          This email was sent to you because you subscribed to our newsletter.
        </p>
      </div>
    </div>
  `;

  const text = `
New ${contentTypeLabel} Published!

${greeting}

${contentData.title}

${formattedDate}

${contentData.excerpt || ''}

Read the full article: ${contentUrl}

Thank you for being a valued subscriber!
  `;

  // Get all subscribers from database
  try {
    const db = await getDatabase();
    const subscriptionsCollection = db.collection<SubscribeFormData>('SubscribeUs_Form');

    // Fetch all active subscribers
    const subscribers = await subscriptionsCollection.find({}).toArray();

    if (subscribers.length === 0) {
      console.warn('No subscribers found. Newsletter not sent.');
      return { success: true };
    }

    // Send email to each subscriber
    const emailPromises = subscribers.map((subscriber: SubscribeFormData) =>
      sendEmail({
        to: subscriber.email,
        from: fromEmail,
        subject: `New ${contentTypeLabel}: ${contentData.title}`,
        html,
        text,
      })
    );

    // Send emails in batches to avoid overwhelming the email service
    const batchSize = 10;
    let successCount = 0;
    let failureCount = 0;

    for (let i = 0; i < emailPromises.length; i += batchSize) {
      const batch = emailPromises.slice(i, i + batchSize);
      const results = await Promise.allSettled(batch);

      results.forEach((result: PromiseSettledResult<EmailResult>) => {
        if (result.status === 'fulfilled' && result.value.success) {
          successCount++;
        } else {
          failureCount++;
        }
      });

      // Small delay between batches to avoid rate limiting
      if (i + batchSize < emailPromises.length) {
        await new Promise(resolve => setTimeout(resolve, 1000));
      }
    }

    console.warn(`Newsletter sent: ${successCount} successful, ${failureCount} failed out of ${subscribers.length} subscribers`);

    return {
      success: true,
    };
  } catch (error) {
    console.error('Error sending newsletter to subscribers:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to send newsletter',
    };
  }
};

