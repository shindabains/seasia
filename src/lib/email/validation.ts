export interface EmailConfigValidation {
  isValid: boolean;
  errors: string[];
  warnings: string[];
  config: {
    hasApiKey: boolean;
    hasFromEmail: boolean;
    hasAdminEmail: boolean;
    fromEmail: string | null;
    adminEmail: string | null;
  };
}

export const validateEmailConfiguration = (): EmailConfigValidation => {
  const errors: string[] = [];
  const warnings: string[] = [];
  
  const hasApiKey = !!process.env.SENDGRID_API_KEY;
  const hasFromEmail = !!process.env.SENDGRID_FROM_EMAIL;
  const hasAdminEmail = !!process.env.SENDGRID_ADMIN_EMAIL;
  
  const fromEmail = process.env.SENDGRID_FROM_EMAIL || null;
  const adminEmail = process.env.SENDGRID_ADMIN_EMAIL || null;
  
  // Critical errors
  if (!hasApiKey) {
    errors.push('SENDGRID_API_KEY environment variable is missing');
  }
  
  if (!hasFromEmail) {
    errors.push('SENDGRID_FROM_EMAIL environment variable is missing');
  }
  
  // Warnings
  if (!hasAdminEmail) {
    warnings.push('SENDGRID_ADMIN_EMAIL is not set, will use SENDGRID_FROM_EMAIL for admin notifications');
  }
  
  // Validate email formats
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  if (fromEmail && !emailRegex.test(fromEmail)) {
    errors.push('SENDGRID_FROM_EMAIL has invalid email format');
  }
  
  if (adminEmail && !emailRegex.test(adminEmail)) {
    errors.push('SENDGRID_ADMIN_EMAIL has invalid email format');
  }
  
  // Check for default values
  if (fromEmail === 'noreply@yourdomain.com') {
    errors.push('SENDGRID_FROM_EMAIL is set to default placeholder value');
  }
  
  if (adminEmail === 'admin@yourdomain.com') {
    warnings.push('SENDGRID_ADMIN_EMAIL is set to default placeholder value');
  }
  
  return {
    isValid: errors.length === 0,
    errors,
    warnings,
    config: {
      hasApiKey,
      hasFromEmail,
      hasAdminEmail,
      fromEmail,
      adminEmail
    }
  };
};

export const getEmailConfigurationHelp = (): string => {
  return `
Email Configuration Help
========================

Required Environment Variables:
- SENDGRID_API_KEY: Your SendGrid API key
- SENDGRID_FROM_EMAIL: Verified sender email address

Optional Environment Variables:
- SENDGRID_ADMIN_EMAIL: Admin email for notifications (defaults to SENDGRID_FROM_EMAIL)

Setup Steps:
1. Create a SendGrid account at https://sendgrid.com/
2. Generate an API key in the SendGrid dashboard
3. Verify your sender email address in SendGrid
4. Set the environment variables in your .env.local file

Example .env.local:
SENDGRID_API_KEY=SG.your-api-key-here
SENDGRID_FROM_EMAIL=noreply@yourdomain.com
SENDGRID_ADMIN_EMAIL=admin@yourdomain.com

Common Issues:
- API key not set or invalid
- Sender email not verified in SendGrid
- Invalid email format
- Using placeholder email addresses
- Missing environment variables in production

Test your configuration:
- GET /api/test-email - Check configuration status
- POST /api/test-email - Send a test email
  `;
};
