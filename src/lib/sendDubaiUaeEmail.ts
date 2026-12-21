import { sendViaSendGridApi } from "@/lib/email/sendgridApi";

const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY;
const FROM_EMAIL = process.env.FROM_EMAIL || "noreply@seasiainfotech.com";

const TEAM_RECIPIENTS = [
  "info@seasiainfotech.com",
  "mkaur3@seasiainfotech.com",
  "singhraman@seasiainfotech.com",
  "kumaranish@seasiainfotech.com",
  "infotechseasia12@gmail.com",
  "bainsshavinder@seasiainfotech.com"
];

export interface DubaiUaeFormEmailData {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  message: string;
  nda: boolean;
  smsConsent: boolean;
  formLocation: "hero" | "cta";
  sourcePage: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

interface LandingEmailCopy {
  subject: string;
  title: string;
  intro: string;
  heroForm: string;
  ctaForm: string;
  footerNote: string;
  ackSubject: string;
  ackBody: string;
}

function landingEmailCopy(sourcePage: string): LandingEmailCopy {
  const page = sourcePage.toLowerCase();

  if (page.includes("/ae/healthcare-software-development")) {
    return {
      subject: "New UAE Healthcare Consultation",
      title: "New UAE Healthcare Consultation Request",
      intro:
        "You have received a new consultation request from the UAE healthcare software development page. Please review the details below and take necessary action.",
      heroForm: "UAE healthcare page — hero consultation form",
      ctaForm: "UAE healthcare page — get started form",
      footerNote:
        "This email was automatically generated from the UAE healthcare consultation form on the Seasia Infotech website.",
      ackSubject: "Your UAE Healthcare Consultation Request | Seasia Infotech",
      ackBody:
        "Thank you for contacting Seasia Infotech about your UAE healthcare software project. We've received your consultation request, and an engineer will review the details.",
    };
  }

  if (page.includes("/us/healthcare-software-development")) {
    return {
      subject: "New USA Healthcare Consultation",
      title: "New USA Healthcare Consultation Request",
      intro:
        "You have received a new consultation request from the USA healthcare software development page. Please review the details below and take necessary action.",
      heroForm: "USA healthcare page — hero consultation form",
      ctaForm: "USA healthcare page — get started form",
      footerNote:
        "This email was automatically generated from the USA healthcare consultation form on the Seasia Infotech website.",
      ackSubject: "Your USA Healthcare Consultation Request | Seasia Infotech",
      ackBody:
        "Thank you for contacting Seasia Infotech about your USA healthcare software project. We've received your consultation request, and an engineer will review the details.",
    };
  }

  if (page.includes("/us/ecommerce-development")) {
    return {
      subject: "New USA E-Commerce Consultation",
      title: "New USA E-Commerce Consultation Request",
      intro:
        "You have received a new consultation request from the USA e-commerce page. Please review the details below and take necessary action.",
      heroForm: "USA e-commerce page — hero consultation form",
      ctaForm: "USA e-commerce page — get started form",
      footerNote:
        "This email was automatically generated from the USA e-commerce consultation form on the Seasia Infotech website.",
      ackSubject: "Your USA E-Commerce Consultation Request | Seasia Infotech",
      ackBody:
        "Thank you for contacting Seasia Infotech about your USA e-commerce project. We've received your consultation request, and an engineer will review the details.",
    };
  }

  return {
    subject: "New Dubai UAE Consultation",
    title: "New Dubai & UAE Consultation Request",
    intro:
      "You have received a new consultation request from the Dubai & UAE e-commerce page. Please review the details below and take necessary action.",
    heroForm: "Dubai page — hero consultation form",
    ctaForm: "Dubai page — get started form",
    footerNote:
      "This email was automatically generated from the Dubai & UAE consultation form on the Seasia Infotech website.",
    ackSubject: "Your Dubai & UAE Consultation Request | Seasia Infotech",
    ackBody:
      "Thank you for contacting Seasia Infotech about your Dubai & UAE e-commerce project. We've received your consultation request, and an engineer will review the details.",
  };
}

function formLocationLabel(
  location: DubaiUaeFormEmailData["formLocation"],
  copy: LandingEmailCopy,
): string {
  return location === "hero" ? copy.heroForm : copy.ctaForm;
}

export async function sendDubaiUaeEmail(data: DubaiUaeFormEmailData): Promise<boolean> {
  if (!SENDGRID_API_KEY) {
    console.error("SendGrid not configured");
    return false;
  }

  try {
    const copy = landingEmailCopy(data.sourcePage || "");
    const name = escapeHtml(data.name);
    const email = escapeHtml(data.email);
    const phone = escapeHtml(data.phone);
    const projectType = escapeHtml(data.projectType);
    const message = escapeHtml(data.message || "No project brief provided.");
    const sourcePage = escapeHtml(data.sourcePage || "https://www.seasiainfotech.com/ae/ecommerce-development");
    const location = escapeHtml(formLocationLabel(data.formLocation, copy));
    const title = escapeHtml(copy.title);
    const intro = escapeHtml(copy.intro);
    const footerNote = escapeHtml(copy.footerNote);

    const html = `
    <!DOCTYPE html>
    <html>
    <head>
    <meta charset="UTF-8" />
    <style>
      body { font-family: Arial, sans-serif; background: #ffffff; margin: 0; padding: 0; color: #111827; }
      .container { max-width: 640px; margin: 0 auto; padding: 28px; }
      .header { border-bottom: 1px solid #e5e7eb; padding-bottom: 14px; margin-bottom: 22px; }
      .brand { font-size: 12px; color: #6b7280; margin-bottom: 6px; }
      .title { font-size: 20px; font-weight: 700; margin: 0; }
      .section { margin-bottom: 26px; }
      .section-title { font-size: 12px; font-weight: 700; color: #000; margin-bottom: 12px; text-transform: uppercase; letter-spacing: 0.6px; }
      .table { width: 100%; border-collapse: collapse; }
      .col { width: 50%; vertical-align: top; padding-right: 16px; }
      .label { font-size: 12px; color: #6b7280; margin-top: 10px; }
      .value { font-size: 14px; color: #111827; margin-top: 4px; word-break: break-word; line-height: 1.5; }
      a { color: #2563eb; text-decoration: none; }
      .message { border-left: 3px solid #e5e7eb; padding-left: 12px; white-space: pre-line; line-height: 1.7; font-size: 14px; color: #111827; }
      .footer { border-top: 1px solid #e5e7eb; margin-top: 26px; padding-top: 14px; font-size: 11px; color: #6b7280; line-height: 1.5; }
    </style>
    </head>
    <body>
    <div class="container">
      <div class="header">
        <div class="brand">Seasia Infotech System Notification</div>
        <h1 class="title">${title}</h1>
      </div>
      <p style="font-size:14px; margin-bottom:18px;">Hello Team,</p>
      <p style="font-size:14px; margin-bottom:22px; color:#374151; line-height:1.6;">
        ${intro}
      </p>
      <div class="section">
        <div class="section-title">Project Details</div>
        <table class="table">
          <tr>
            <td class="col">
              <div class="label">What they are building</div>
              <div class="value">${projectType}</div>
            </td>
            <td class="col">
              <div class="label">Form</div>
              <div class="value">${location}</div>
            </td>
          </tr>
        </table>
      </div>
      <div class="section">
        <div class="section-title">Contact Details</div>
        <table class="table">
          <tr>
            <td class="col">
              <div class="label">Full Name</div>
              <div class="value">${name}</div>
              <div class="label">Phone Number</div>
              <div class="value">${phone}</div>
            </td>
            <td class="col">
              <div class="label">Email Address</div>
              <div class="value"><a href="mailto:${email}">${email}</a></div>
              <div class="label">Source Page</div>
              <div class="value"><a href="${sourcePage}">${sourcePage}</a></div>
            </td>
          </tr>
        </table>
        <div class="label">NDA Required</div>
        <div class="value">${data.nda ? "Yes" : "No"}</div>
        <div class="label">SMS / WhatsApp Consent</div>
        <div class="value">${data.smsConsent ? "Yes" : "No"}</div>
      </div>
      <div class="section">
        <div class="section-title">Project Brief</div>
        <div class="message">${message}</div>
      </div>
      <p style="font-size:14px; margin-top:26px;">
        Regards,<br/>
        <b>Seasia Infotech Pvt. Ltd.</b>
      </p>
      <div class="footer">
        <p style="margin:0 0 8px 0;">${footerNote}</p>
        <p style="margin:0 0 10px 0;">Please do not reply to this email. Use internal systems for communication and tracking.</p>
        <hr style="border:none; border-top:1px solid #e5e7eb; margin:10px 0;" />
        <p style="margin:0; font-weight:600; color:#111827;">© All Rights Reserved by Seasia Infotech</p>
        <p style="margin:6px 0 0;">
          <a href="tel:+917717300288" style="color:#2563eb;">+91 7717300288</a>
          <span style="color:#9ca3af;"> &nbsp;|&nbsp; </span>
          <a href="mailto:info@seasiainfotech.com" style="color:#2563eb;">info@seasiainfotech.com</a>
        </p>
      </div>
    </div>
    </body>
    </html>
    `;

    const text = `
${copy.title}

Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone}
What they're building: ${data.projectType}
Form: ${formLocationLabel(data.formLocation, copy)}
Source: ${data.sourcePage}
NDA Required: ${data.nda ? "Yes" : "No"}
SMS Consent: ${data.smsConsent ? "Yes" : "No"}

Project brief:
${data.message || "No project brief provided."}
    `.trim();

    const res = await sendViaSendGridApi({
      to: TEAM_RECIPIENTS,
      from: FROM_EMAIL,
      subject: `${copy.subject} from ${data.name}`,
      html,
      text,
    });

    if (res.success === false) {
      throw new Error(res.error);
    }

    return true;
  } catch (error) {
    console.error("Dubai UAE email failed:", error);
    return false;
  }
}

export async function sendDubaiUaeAcknowledgmentEmail(
  data: DubaiUaeFormEmailData,
): Promise<boolean> {
  if (!SENDGRID_API_KEY) return false;

  try {
    const copy = landingEmailCopy(data.sourcePage || "");
    const name = escapeHtml(data.name);
    const ackBody = escapeHtml(copy.ackBody);
    const html = `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<style>
  body { font-family: Arial; background:#f5f7fb; padding:20px; }
  .container { max-width:600px; margin:auto; background:#fff; overflow:hidden; }
  .header { background:#1A1408; color:#fff; padding:12px; text-align:center; }
  .content { padding:12px; }
</style>
</head>
<body>
<div class="container">
  <div class="header">
    <h2>Consultation Request Received</h2>
  </div>
  <div class="content">
    <p>Hello <strong>${name}</strong>,</p>
    <p>
      ${ackBody}
      <br/><br/>
      A relevant team member will connect with you shortly to understand your platform constraints and discuss the next steps.
      <br/><br/>
      <strong>For any urgent queries, feel free to contact us</strong>
    </p>
    <p>
      <strong>Phone:</strong> +91 7717300288 <br/>
      <strong>Email:</strong> info@seasiainfotech.com <br/><br/>
      Warm regards, <br/>
      <strong>Team Seasia Infotech</strong>
    </p>
  </div>
</div>
</body>
</html>
`;

    const res = await sendViaSendGridApi({
      to: data.email,
      from: FROM_EMAIL,
      subject: copy.ackSubject,
      html,
      text: `Hello ${data.name},

${copy.ackBody}

For urgent matters, contact us at +91 7717300288 or info@seasiainfotech.com.

Warm regards,
Team Seasia Infotech`,
    });

    if (res.success === false) throw new Error(res.error);
    return true;
  } catch (error) {
    console.error("Dubai UAE acknowledgment email failed:", error);
    return false;
  }
}
