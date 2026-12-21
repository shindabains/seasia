export type SendGridEmailAddress = { email: string; name?: string };

export type SendGridMessage = {
  to: string | string[];
  from: string;
  subject: string;
  html: string;
  text?: string;
  cc?: string | string[];
};

export type SendGridSendResult =
  | { success: true; statusCode: number; messageId?: string }
  | { success: false; statusCode?: number; error: string };

function normalizeEmails(value: string | string[]): SendGridEmailAddress[] {
  const emails = (Array.isArray(value) ? value : [value]).filter(Boolean);
  return emails.map((email) => ({ email }));
}

export async function sendViaSendGridApi(msg: SendGridMessage): Promise<SendGridSendResult> {
  const apiKey = process.env.SENDGRID_API_KEY;
  if (!apiKey) {
    return { success: false, error: 'SendGrid not configured - API key missing' };
  }

  const payload = {
    personalizations: [
      {
        to: normalizeEmails(msg.to),
        ...(msg.cc ? { cc: normalizeEmails(msg.cc) } : {})
      }
    ],
    from: { email: msg.from },
    subject: msg.subject,
    content: [
      ...(msg.text ? [{ type: 'text/plain', value: msg.text }] : []),
      { type: 'text/html', value: msg.html }
    ]
  };

  const res = await fetch('https://api.sendgrid.com/v3/mail/send', {
    method: 'POST',
    headers: {
      authorization: `Bearer ${apiKey}`,
      'content-type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  const messageId = res.headers.get('x-message-id') || undefined;

  if (res.ok) {
    return { success: true, statusCode: res.status, messageId };
  }

  const text = await res.text().catch(() => '');
  return {
    success: false,
    statusCode: res.status,
    error: text || `SendGrid API error: HTTP ${res.status}`
  };
}

