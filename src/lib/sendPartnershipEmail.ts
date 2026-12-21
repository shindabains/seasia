import { sendViaSendGridApi } from "@/lib/email/sendgridApi";

const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY;
const FROM_EMAIL = process.env.FROM_EMAIL || "info@seasiainfotech.com";

export interface PartnershipFormData {
  company: string;
  website: string;
  country: string;
  industry: string;
  partnership: string;
  contact: string;
  email: string;
  phone: string;
  message: string;
  recipients: string[];
}

export async function sendPartnershipEmail(
  data: PartnershipFormData
): Promise<boolean> {
  if (!SENDGRID_API_KEY) {
    console.error("SendGrid not configured");
    return false;
  }

  const recipients = [
    'info@seasiainfotech.com',
    'mkaur3@seasiainfotech.com',
    // 'singhraman@seasiainfotech.com',
    'kumaranish@seasiainfotech.com',
    'infotechseasia12@gmail.com',
    'singhsanjay@uiuxden.com'
  ];

  try {
    const html = `
    <!DOCTYPE html>
    <html>
    <head>
    <meta charset="UTF-8" />
    <style>
      body {
        font-family: Arial, sans-serif;
        background: #ffffff;
        margin: 0;
        padding: 0;
        color: #111827;
      }
    
      .container {
        max-width: 640px;
        margin: 0 auto;
        padding: 28px;
      }
    
      .header {
        border-bottom: 1px solid #e5e7eb;
        padding-bottom: 14px;
        margin-bottom: 22px;
      }
    
      .brand {
        font-size: 12px;
        color: #6b7280;
        margin-bottom: 6px;
      }
    
      .title {
        font-size: 20px;
        font-weight: 700;
        margin: 0;
      }
    
      .subtitle {
        font-size: 13px;
        color: #6b7280;
        margin-top: 6px;
      }
    
      .section {
        margin-bottom: 26px;
      }
    
      .section-title {
        font-size: 12px;
        font-weight: 700;
        
        color: #000;
        margin-bottom: 12px;
        text-transform: uppercase;
        letter-spacing: 0.6px;
        
      }
    
      /* TABLE STYLE FOR EMAIL SAFETY */
      .table {
        width: 100%;
        border-collapse: collapse;
        
      }
    
      .col {
        width: 50%;
        vertical-align: top;
        padding-right: 16px;
      }
    
      .label {
        font-size: 12px;
        color: #6b7280;
        margin-top: 10px;
      }
    
      .value {
        font-size: 14px;
        color: #111827;
        margin-top: 4px;
        word-break: break-word;
        line-height: 1.5;
      }
    
      a {
        color: #2563eb;
        text-decoration: none;
      }
    
      .message {
        border-left: 3px solid #e5e7eb;
        padding-left: 12px;
        white-space: pre-line;
        line-height: 1.7;
        font-size: 14px;
        color: #111827;
      }
    
      .footer {
        border-top: 1px solid #e5e7eb;
        margin-top: 26px;
        padding-top: 14px;
        font-size: 11px;
        color: #6b7280;
        line-height: 1.5;
      }
    </style>
    </head>
    
    <body>
    
    <div class="container">
    
      <!-- HEADER -->
      <div class="header">
        <div class="brand">Seasia Infotech System Notification</div>
    
        <h1 class="title">New Partnership Request Received</h1>
    
       
      </div>
    
      <!-- SALUTATION -->
      <p style="font-size:14px; margin-bottom:18px;">
        Hello Team,
      </p>
    
      <p style="font-size:14px; margin-bottom:22px; color:#374151; line-height:1.6;">
        You have received a new partnership request. Please review the details below and take necessary action.
      </p>
    
      <!-- COMPANY DETAILS (2 COLUMN) -->
      <div class="section">
        <div class="section-title">Company Details</div>
    
        <table class="table">
          <tr>
            <td class="col">
    
              <div class="label">Company Name</div>
              <div class="value">${data.company}</div>
    
              <div class="label">Website</div>
              <div class="value">
                <a href="${data.website}" target="_blank">${data.website}</a>
              </div>
    
            </td>
    
            <td class="col">
    
              <div class="label">Industry</div>
              <div class="value">${data.industry}</div>
    
              <div class="label">Country</div>
              <div class="value">${data.country}</div>
    
            </td>
          </tr>
        </table>
      </div>
    
      <!-- CONTACT DETAILS (2 COLUMN) -->
      <div class="section">
        <div class="section-title">Contact Details</div>
    
        <table class="table">
          <tr>
            <td class="col">
    
              <div class="label">Full Name</div>
              <div class="value">${data.contact}</div>
    
            </td>
    
            <td class="col">
    
              <div class="label">Email Address</div>
              <div class="value">${data.email}</div>
    
            </td>
          </tr>
        </table>
    
        <div class="label">Phone Number</div>
        <div class="value">${data.phone}</div>
    
      </div>
    
      <!-- MESSAGE -->
      <div class="section">
        <div class="section-title">Message</div>
        <div class="message">${data.message}</div>
      </div>
    
      <!-- SIGN OFF -->
      <p style="font-size:14px; margin-top:26px;">
        Regards,<br/>
        <b>Seasia Infotech Pvt. Ltd.</b>
      </p>
    
      <!-- FOOTER -->
      <div class="footer">
    
        <p style="margin:0 0 8px 0;">
          This email was automatically generated from the partnership submission form on the Seasia Infotech website.
        </p>
    
        <p style="margin:0 0 10px 0;">
          Please do not reply to this email. Use internal systems for communication and tracking.
        </p>
    
        <hr style="border:none; border-top:1px solid #e5e7eb; margin:10px 0;" />
    
        <p style="margin:0; font-weight:600; color:#111827;">
          © All Rights Reserved by Seasia Infotech
        </p>
    
        <p style="margin:6px 0 0;">
          <a href="tel:+917973257640" style="color:#2563eb;">+91-79-732-57640</a>
          <span style="color:#9ca3af;"> &nbsp;|&nbsp; </span>
          <a href="mailto:info@seasiainfotech.com" style="color:#2563eb;">info@seasiainfotech.com</a>
        </p>
    
      </div>
    
    </div>
    
    </body>
    </html>
    `;

    const text = `
New Partnership Request

Company: ${data.company}
Website: ${data.website}
Country: ${data.country}
Industry: ${data.industry}
Type: ${data.partnership}

Contact: ${data.contact}
Email: ${data.email}
Phone: ${data.phone}

Message:
${data.message}
    `;

    const res = await sendViaSendGridApi({
      to: recipients,
      from: FROM_EMAIL,
      subject: `New Partnership Request from ${data.company}`,
      html,
      text,
    });

    if (res.success === false) {
      throw new Error(res.error);
    }

    return true;
  } catch (error) {
    console.error("Partnership email failed:", error);
    return false;
  }
}