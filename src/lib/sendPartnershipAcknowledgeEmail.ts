import { sendViaSendGridApi } from "@/lib/email/sendgridApi";

const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY;
const FROM_EMAIL = process.env.FROM_EMAIL || "noreply@seasiainfotech.com";

/* ================= TYPES ================= */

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
}

/* ================= TEAM EMAIL ================= */

export async function sendPartnershipEmail(
  data: PartnershipFormData
): Promise<boolean> {
  if (!SENDGRID_API_KEY) {
    console.error("SendGrid not configured");
    return false;
  }

  const recipients = [
    "info@seasiainfotech.com",
    "mkaur3@seasiainfotech.com",
    "singhraman@seasiainfotech.com",
  ];

  try {
    const submittedAt = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date());

    const html = `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<style>
  body { font-family: Arial; background:#f5f7fb; padding:20px; }
  .container { max-width:600px; margin:auto; background:#fff; border-radius:10px; overflow:hidden; }
  .header { background:#2563eb; color:#fff; padding:20px; text-align:center; }
  .content { padding:20px; }
  .card { background:#f9fafc; padding:12px; border-radius:6px; margin-bottom:10px; }
  .label { font-size:12px; color:#666; }
  .value { font-weight:bold; }
</style>
</head>

<body>
<div class="container">

  <div class="header">
    <h2>🚀 New Partnership Request</h2>
  </div>

  <div class="content">

    <div class="card"><div class="label">Company</div><div class="value">${data.company}</div></div>
    <div class="card"><div class="label">Website</div><div class="value">${data.website}</div></div>
    <div class="card"><div class="label">Country</div><div class="value">${data.country}</div></div>
    <div class="card"><div class="label">Industry</div><div class="value">${data.industry}</div></div>
    <div class="card"><div class="label">Partnership Type</div><div class="value">${data.partnership}</div></div>

    <hr/>

    <div class="card"><div class="label">Contact</div><div class="value">${data.contact}</div></div>
    <div class="card"><div class="label">Email</div><div class="value">${data.email}</div></div>
    <div class="card"><div class="label">Phone</div><div class="value">${data.phone}</div></div>

    <hr/>

    <div class="card">
      <div class="label">Message</div>
      <div>${data.message.replace(/\n/g, "<br>")}</div>
    </div>

    <p style="margin-top:20px;font-size:12px;color:#666;">
      Submitted at: ${submittedAt}
    </p>

  </div>

</div>
</body>
</html>
`;

    const res = await sendViaSendGridApi({
      to: recipients,
      from: FROM_EMAIL,
      subject: `New Partnership Request - ${data.company}`,
      html,
      text: `New Partnership Request from ${data.company}`,
    });

    if (res.success === false) throw new Error(res.error);

    return true;
  } catch (error) {
    console.error("❌ Partnership email failed:", error);
    return false;
  }
}

/* ================= USER ACK EMAIL ================= */

export async function sendPartnershipAcknowledgmentEmail(
  data: PartnershipFormData
): Promise<boolean> {
  if (!SENDGRID_API_KEY) return false;

  try {
    const html = `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<style>
  body { font-family: Arial; background:#f5f7fb; padding:20px; }
  .container { max-width:600px; margin:auto; background:#fff;  overflow:hidden; }
  .header { background:#337BFF; color:#fff; padding:12px; text-align:center; }
  .content { padding:12px; }
</style>
</head>

<body>
<div class="container">

  <div class="header">
    <h2>🤝 Partnership Request Received</h2>
  </div>

  <div class="content">
    <p>Hello <strong>${data.contact}</strong>,</p>

    <p>
     Thank you for reaching out to explore a technology partnership with Seasia Infotech.
We’ve received your submission, and our team is currently reviewing the details. <br/> <br />
A relevant team member will connect with you shortly to understand your collaboration goals and discuss the next steps. <br/> 
<br />
 <strong>For any urgent queries, feel free to contact us</strong> <br/>
    </p>

    <p>
    <strong>Phone:</strong> +91 7717300288 <br/>
<strong>Email:</strong>  info@seasiainfotech.com <br/>
<br/>
Warm regards, <br/>
 <strong>Team Seasia Infotech</strong></p>
  </div>

</div>
</body>
</html>
`;

    const res = await sendViaSendGridApi({
      to: data.email,
      from: FROM_EMAIL,
      subject: "Thank You for Exploring a Technology Partnership with Seasia Infotech",
      html,
      text: `Thank You for Exploring a Technology Partnership with Seasia Infotech`,
    });

    if (res.success === false) throw new Error(res.error);

    return true;
  } catch (error) {
    console.error("❌ Acknowledgment email failed:", error);
    return false;
  }
}