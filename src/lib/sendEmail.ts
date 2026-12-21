import { sendViaSendGridApi } from '@/lib/email/sendgridApi';

const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY;
const FROM_EMAIL = process.env.FROM_EMAIL || 'noreply@seasiainfotech.com';

// Debug function to check environment setup
export function debugEmailConfig() {
  return {
    hasSendGridKey: !!SENDGRID_API_KEY,
    sendGridKeyLength: SENDGRID_API_KEY?.length || 0,
    fromEmail: FROM_EMAIL,
    nodeEnv: process.env.NODE_ENV,
    platform: process.platform,
  };
}

// SendGrid is used via HTTPS API calls; no SDK init needed.

export interface ContactFormData {
  firstName: string;
  lastName?: string;
  email: string;
  phone?: string;
  budget?: string;
  message: string;
  nda?: boolean;
  smsConsent?: boolean;
  sourcePage?: string;
  files?: Array<{
    filename: string;
    originalName: string;
    mimetype: string;
    size: number;
    path: string;
  }>;
}

export async function sendAcknowledgmentEmail(formData: ContactFormData): Promise<boolean> {
  if (!SENDGRID_API_KEY) {
    console.error('SENDGRID_API_KEY not configured, skipping acknowledgment email sending.');
    return false;
  }

  try {
    const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Inquiry Acknowledged - Seasia Infotech</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333333;
            background-color: #f8f9fa;
            margin: 0;
            padding: 20px;
        }
        .container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }
        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 40px 30px;
            text-align: center;
        }
        .header h1 {
            margin: 0;
            font-size: 24px;
            font-weight: 600;
        }
        .content {
            padding: 40px 30px;
        }
        .greeting {
            font-size: 18px;
            color: #222222;
            margin-bottom: 20px;
        }
        .message {
            font-size: 16px;
            line-height: 1.7;
            color: #555555;
            margin-bottom: 30px;
        }
        .contact-info {
            background-color: #f8f9fa;
            border: 1px solid #e0e0e0;
            border-radius: 6px;
            padding: 20px;
            margin: 30px 0;
        }
        .contact-info h3 {
            margin: 0 0 15px 0;
            color: #222222;
            font-size: 16px;
        }
        .contact-item {
            margin: 8px 0;
            color: #555555;
        }
        .highlight {
            color: #667eea;
            font-weight: 600;
        }
        .footer {
            background-color: #f8f9fa;
            padding: 30px;
            text-align: center;
            color: #666666;
            font-size: 14px;
            border-top: 1px solid #e0e0e0;
        }
        .signature {
            margin-top: 20px;
            color: #222222;
            font-weight: 600;
        }
        @media (max-width: 600px) {
            .container {
                margin: 10px;
            }
            .content {
                padding: 30px 20px;
            }
            .header {
                padding: 30px 20px;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Your Message Is with Our Team</h1>
        </div>

        <div class="content">
            <div class="greeting">
                Hello ${formData.firstName},
            </div>

            <div class="message">
                Thank you for contacting Seasia Infotech. We've received your inquiry and our team is reviewing the details. A representative will reach out shortly with next steps or clarifications, if required.
            </div>

            <div class="contact-info">
                <h3>For urgent matters, you may contact us:</h3>
                <div class="contact-item">
                    <strong>Phone:</strong> <span class="highlight">+91 7717300288</span>
                </div>
                <div class="contact-item">
                    <strong>Email:</strong> <span class="highlight">info@seasiainfotech.com</span>
                </div>
            </div>

            <div class="signature">
                Regards,<br>
                Team Seasia Infotech
            </div>
        </div>

        <div class="footer">
            <p>This is an automated acknowledgment of your inquiry.</p>
            <p>Seasia Infotech - Your Technology Partner</p>
        </div>
    </div>
</body>
</html>`;

    const msg = {
      to: formData.email,
      from: FROM_EMAIL,
      subject: 'Your Message Is with Our Team | Seasia Infotech | Inquiry Acknowledged',
      html: htmlContent,
      text: `Hello ${formData.firstName},

Thank you for contacting Seasia Infotech. We've received your inquiry and our team is reviewing the details. A representative will reach out shortly with next steps or clarifications, if required.

For urgent matters, you may contact us at +91 7717300288 or info@seasiainfotech.com.

Regards,
Team Seasia Infotech`
    };

    const res = await sendViaSendGridApi({
      to: msg.to,
      from: msg.from,
      subject: msg.subject,
      html: msg.html,
      text: msg.text
    });
    if (res.success === false) {
      throw new Error(res.error || 'Failed to send acknowledgment email');
    }
    return true;
  } catch (error) {
    console.error('Failed to send acknowledgment email:', {
      error: error,
      message: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined,
      userEmail: formData.email,
      fromEmail: FROM_EMAIL,
      hasApiKey: !!SENDGRID_API_KEY
    });
    return false;
  }
}

export async function sendContactEmail(formData: ContactFormData): Promise<boolean> {
  if (!SENDGRID_API_KEY) {
    console.error('SENDGRID_API_KEY not configured, skipping email sending. Check environment variables.');
    console.error('FROM_EMAIL:', process.env.FROM_EMAIL || 'not set');
    return false;
  }

  const recipientEmails = [
    'info@seasiainfotech.com',
    'mkaur3@seasiainfotech.com',
    'singhraman@seasiainfotech.com',
    'kumaranish@seasiainfotech.com',
    'infotechseasia12@gmail.com',
  ];

  try {

    // Format the email content
    const fullName = formData.lastName ? `${formData.firstName} ${formData.lastName}` : formData.firstName;
    const displayTimezone = process.env.DISPLAY_TIMEZONE || 'Asia/Kolkata';
    // Node/ICU compatibility note:
    // Some environments don't support `dateStyle`/`timeStyle` on Intl formatting.
    // Use explicit date/time parts instead to avoid "Invalid option" runtime errors.
    const receivedAt = (() => {
      try {
        return new Intl.DateTimeFormat('en-IN', {
          timeZone: displayTimezone,
          year: 'numeric',
          month: 'short',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false
        }).format(new Date());
      } catch {
        // Fallback: always return *something* even if timezone formatting fails.
        return new Date().toISOString();
      }
    })();

    const emailContent = `
Contact Information:
- Name: ${fullName}
- Email: ${formData.email}
- Phone: ${formData.phone || 'Not provided'}
- Budget: ${formData.budget || 'Not specified'}

Message:
${formData.message}

Additional Details:
- NDA Required: ${formData.nda ? 'Yes' : 'No'}
- SMS Consent: ${formData.smsConsent ? 'Yes' : 'No'}

${formData.files && formData.files.length > 0 ? `Attachments:
${formData.files.map(file => `- ${file.originalName} (${(file.size / 1024).toFixed(1)} KB)`).join('\n')}` : 'No attachments'}
    `.trim();

    // Create styled HTML email template
    const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>New Contact Form Submission</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333333;
            background-color: #ffffff;
            margin: 0;
            padding: 20px;
        }
        .container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
            border: 1px solid #e0e0e0;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }
        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 30px 20px;
            text-align: center;
        }
        .header h1 {
            margin: 0;
            font-size: 24px;
            font-weight: 600;
            color: #212121;
        }
        .content {
            padding: 30px 20px;
        }
        .section {
            margin-bottom: 25px;
        }
        .section-title {
            font-size: 18px;
            font-weight: 600;
            color: #222222;
            margin-bottom: 15px;
            border-bottom: 2px solid #667eea;
            padding-bottom: 8px;
        }
        .info-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 15px;
            margin-bottom: 20px;
        }
        .info-item {
            background-color: #f8f9fa;
            padding: 15px;
            border-radius: 6px;
            border-left: 4px solid #667eea;
        }
        .info-label {
            font-weight: 600;
            color: #555555;
            font-size: 14px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 5px;
        }
        .info-value {
            color: #333333;
            font-size: 16px;
            word-break: break-word;
        }
        .message-box {
            background-color: #f8f9fa;
            border: 1px solid #e0e0e0;
            border-radius: 6px;
            padding: 20px;
            margin: 20px 0;
            white-space: pre-wrap;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
        }
        .message-box strong {
            color: #222222;
        }
        .additional-details {
            background-color: #f8f9fa;
            padding: 20px;
            border-radius: 6px;
            margin-top: 20px;
        }
        .detail-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 8px 0;
            border-bottom: 1px solid #e0e0e0;
        }
        .detail-item:last-child {
            border-bottom: none;
        }
        .detail-label {
            font-weight: 500;
            color: #555555;
        }
        .detail-value {
            font-weight: 600;
            color: #222222;
        }
        .attachments {
            background-color: #f0f8ff;
            border: 1px solid #b3d9ff;
            border-radius: 6px;
            padding: 20px;
            margin-top: 20px;
        }
        .attachment-item {
            background-color: white;
            padding: 10px 15px;
            margin: 5px 0;
            border-radius: 4px;
            border: 1px solid #e0e0e0;
            font-family: monospace;
            font-size: 14px;
        }
        .footer {
            background-color: #f8f9fa;
            padding: 20px;
            text-align: center;
            color: #666666;
            font-size: 12px;
            border-top: 1px solid #e0e0e0;
        }
        .highlight {
            background-color: #fff3cd;
            border: 1px solid #ffeaa7;
            color: #856404;
            padding: 3px 8px;
            border-radius: 3px;
            font-weight: 600;
        }
        .no-data {
            color: #6c757d;
            font-style: italic;
        }
        @media (max-width: 600px) {
            .info-grid {
                grid-template-columns: 1fr;
            }
            .container {
                margin: 10px;
            }
            .content {
                padding: 20px 15px;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1 class="heading">New Contact Form Submission</h1>
        </div>

        <div class="content">
            <div class="section">
                <h2 class="section-title"> Contact Information</h2>
                <div class="info-grid">
                    <div class="info-item">
                        <div class="info-label">Full Name</div>
                        <div class="info-value">${fullName}</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">Email Address</div>
                        <div class="info-value">${formData.email}</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">Phone Number</div>
                        <div class="info-value">${formData.phone || '<span class="no-data">Not provided</span>'}</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">Budget Range</div>
                        <div class="info-value">${formData.budget || '<span class="no-data">Not specified</span>'}</div>
                    </div>
                </div>
            </div>

            <div class="section">
                <h2 class="section-title"> Message</h2>
                <div class="message-box">
                    ${formData.message.replace(/\n/g, '<br>')}
                </div>
            </div>

            <div class="section">
                <h2 class="section-title"> Additional Details</h2>
                <div class="additional-details">
                    <div class="detail-item">
                        <span class="detail-label">NDA Required</span>
                        <span class="detail-value ${formData.nda ? 'highlight' : ''}">${formData.nda ? 'Yes' : 'No'}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">SMS Consent</span>
                        <span class="detail-value ${formData.smsConsent ? 'highlight' : ''}">${formData.smsConsent ? 'Yes' : 'No'}</span>
                    </div>
                </div>
            </div>

            ${formData.files && formData.files.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Attachments</h2>
                <div class="attachments">
                    ${formData.files.map(file => `<div class="attachment-item">${file.originalName} <span style="color: #666;">(${(file.size / 1024).toFixed(1)} KB)</span></div>`).join('')}
                </div>
            </div>
            ` : ''}

        </div>

        <div class="footer">
            <p>This contact form submission was received on ${receivedAt}</p>
            <p>Seasia Infotech - Professional Contact Form System</p>
        </div>
    </div>
</body>
</html>`;

    const msg = {
      to: recipientEmails,
      from: FROM_EMAIL,
      subject: `New Contact Form Submission from ${fullName}`,
      text: emailContent,
      html: htmlContent,
    };

    const res = await sendViaSendGridApi({
      to: msg.to,
      from: msg.from,
      subject: msg.subject,
      html: msg.html,
      text: msg.text
    });
    if (res.success === false) {
      throw new Error(res.error);
    }

    // Send acknowledgment email to the user (don't fail the whole function if this fails)
    try {
      await sendAcknowledgmentEmail(formData);
    } catch (ackError) {
      console.error('Acknowledgment email failed, but continuing:', ackError);
    }

    return true;
  } catch (error) {
    console.error('Failed to send contact email:', {
      error: error,
      message: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined,
      recipientEmails,
      fromEmail: FROM_EMAIL,
      hasApiKey: !!SENDGRID_API_KEY
    });
    return false;
  }
}
