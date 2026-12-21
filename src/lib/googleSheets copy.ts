import { google } from 'googleapis';
import type { sheets_v4 } from 'googleapis';
import { ContactFormData } from './sendEmail';

// Google Sheets configuration from environment variables
const GOOGLE_SHEETS_CLIENT_EMAIL = process.env.GOOGLE_SHEETS_CLIENT_EMAIL;
const GOOGLE_SHEETS_PRIVATE_KEY = process.env.GOOGLE_SHEETS_PRIVATE_KEY?.replace(/\\n/g, '\n');
const GOOGLE_SHEETS_SPREADSHEET_ID = process.env.GOOGLE_SHEETS_SPREADSHEET_ID;
// Optional: Custom sheet name pattern. If not set, will use monthly format (YYYY-MM)
const GOOGLE_SHEETS_SHEET_NAME_PATTERN = process.env.GOOGLE_SHEETS_SHEET_NAME_PATTERN;
// Base URL for attachment links (e.g., https://yourdomain.com)
const BASE_URL = 'https://www.seasiainfotech.com/';
const isDev = process.env.NODE_ENV !== 'production';

/**
 * Generate sheet name automatically based on current date
 * Format: YYYY-MM (e.g., "2025-01" for January 2025)
 * Can be overridden with GOOGLE_SHEETS_SHEET_NAME_PATTERN env variable
 */
function generateSheetName(): string {
  if (GOOGLE_SHEETS_SHEET_NAME_PATTERN) {
    // If custom pattern is provided, use it
    const now = new Date();
    return GOOGLE_SHEETS_SHEET_NAME_PATTERN
      .replace('YYYY', now.getFullYear().toString())
      .replace('MM', String(now.getMonth() + 1).padStart(2, '0'))
      .replace('DD', String(now.getDate()).padStart(2, '0'))
      .replace('MMM', now.toLocaleString('default', { month: 'short' }))
      .replace('MMMM', now.toLocaleString('default', { month: 'long' }));
  }
  
  // Default: Monthly format (YYYY-MM)
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
}

/**
 * Check if a sheet exists in the spreadsheet
 */
async function sheetExists(sheets: sheets_v4.Sheets, spreadsheetId: string, sheetName: string): Promise<boolean> {
  try {
    const spreadsheet = await sheets.spreadsheets.get({ spreadsheetId });
    const sheetList = spreadsheet.data.sheets || [];
    return sheetList.some((sheet: sheets_v4.Schema$Sheet) => sheet.properties?.title === sheetName);
  } catch (error) {
    if (isDev) console.error('Error checking if sheet exists:', error);
    return false;
  }
}

/**
 * Create a new sheet with headers
 */
async function createSheetWithHeaders(sheets: sheets_v4.Sheets, spreadsheetId: string, sheetName: string): Promise<boolean> {
  try {
    const headers = [
      'Full Name',
      'Email',
      'Phone',
      'Budget',
      'Message',
      'NDA Required',
      'SMS Consent',
      'Source Page',
      'Attachments',
    ];

    // Create the sheet
    await sheets.spreadsheets.batchUpdate({
      spreadsheetId,
      requestBody: {
        requests: [
          {
            addSheet: {
              properties: {
                title: sheetName,
              },
            },
          },
        ],
      },
    });

    // Add headers to the new sheet
    await sheets.spreadsheets.values.update({
      spreadsheetId,
      range: `${sheetName}!A1:I1`,
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [headers],
      },
    });
    return true;
  } catch (error) {
    if (isDev) console.error('Error creating sheet:', error);
    return false;
  }
}

/**
 * Ensure sheet exists and has headers (including migration for new columns)
 */
async function ensureSheetExists(sheets: sheets_v4.Sheets, spreadsheetId: string, sheetName: string): Promise<boolean> {
  const exists = await sheetExists(sheets, spreadsheetId, sheetName);
  
  if (!exists) {
    return await createSheetWithHeaders(sheets, spreadsheetId, sheetName);
  }

  const expectedHeaders = [
        'Full Name',
        'Email',
        'Phone',
        'Budget',
        'Message',
        'NDA Required',
        'SMS Consent',
    'Source Page',
        'Attachments',
      ];

  // Check if headers exist and are up-to-date
  try {
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: `${sheetName}!A1:I1`,
    });

    const currentHeaders = response.data.values?.[0] || [];
    
    if (currentHeaders.length === 0) {
      // No headers at all - add them
      await sheets.spreadsheets.values.update({
        spreadsheetId,
        range: `${sheetName}!A1:I1`,
        valueInputOption: 'USER_ENTERED',
        requestBody: {
          values: [expectedHeaders],
        },
      });
    } else if (!currentHeaders.includes('Source Page')) {
      // Old headers without "Source Page" column - migrate by updating headers
      // Insert "Source Page" at position 7 (before "Attachments")
      await sheets.spreadsheets.values.update({
        spreadsheetId,
        range: `${sheetName}!A1:I1`,
        valueInputOption: 'USER_ENTERED',
        requestBody: {
          values: [expectedHeaders],
        },
      });
    }
  } catch (error) {
    if (isDev) console.error('Error checking/adding headers:', error);
  }

  return true;
}

/**
 * Format attachment files as clickable hyperlinks for Google Sheets
 * Creates HYPERLINK formulas for each file
 */
function formatAttachmentsAsLinks(files: ContactFormData['files']): string {
  if (!files || files.length === 0) {
    return '';
  }

  // Get base URL, remove trailing slash if present
  const baseUrl = BASE_URL.replace(/\/$/, '');
  
  // If no base URL is configured, return file names only
  if (!baseUrl) {
    if (isDev) console.warn('BASE_URL not configured. Attachment links will not be clickable.');
    return files.map(f => f.originalName).join(', ');
  }

  // Create hyperlink formulas for each file
  const hyperlinks = files.map(file => {
    const fileUrl = `${baseUrl}${file.path}`;
    // Escape quotes in URL and filename for the formula
    const escapedUrl = fileUrl.replace(/"/g, '""');
    const escapedFilename = file.originalName.replace(/"/g, '""');
    // Google Sheets HYPERLINK formula
    return `=HYPERLINK("${escapedUrl}","${escapedFilename}")`;
  });

  // For single file, return the formula directly
  if (hyperlinks.length === 1) {
    return hyperlinks[0];
  }

  // Join multiple hyperlinks with line breaks (CHAR(10) is newline in Google Sheets)
  // This creates clickable links on separate lines within the same cell
  return hyperlinks.join(' & CHAR(10) & ');
}

/**
 * Write contact form data to Google Sheets
 * @param formData - The contact form data to write
 * @returns Promise<boolean> - Returns true if successful, false otherwise
 */
export async function writeToGoogleSheets(formData: ContactFormData): Promise<boolean> {
  // Check if Google Sheets is configured
  if (!GOOGLE_SHEETS_CLIENT_EMAIL || !GOOGLE_SHEETS_PRIVATE_KEY || !GOOGLE_SHEETS_SPREADSHEET_ID) {
    if (isDev) console.warn('Google Sheets not configured. Missing environment variables.');
    return false;
  }

  try {
    // Authenticate with Google Sheets API using service account
    const auth = new google.auth.JWT({
      email: GOOGLE_SHEETS_CLIENT_EMAIL,
      key: GOOGLE_SHEETS_PRIVATE_KEY,
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    const sheets = google.sheets({ version: 'v4', auth });

    // Generate sheet name automatically (e.g., "2025-01" for January 2025)
    const sheetName = generateSheetName();

    // Ensure the sheet exists and has headers
    await ensureSheetExists(sheets, GOOGLE_SHEETS_SPREADSHEET_ID, sheetName);

    // Prepare the row data
    const fullName = formData.lastName 
      ? `${formData.firstName} ${formData.lastName}` 
      : formData.firstName;
    
    // Format attachments as clickable hyperlinks
    const attachmentsCell = formatAttachmentsAsLinks(formData.files);

    const rowData = [
      fullName, // Full Name
      formData.email, // Email
      formData.phone || '', // Phone
      formData.budget || '', // Budget
      formData.message, // Message
      formData.nda ? 'Yes' : 'No', // NDA Required
      formData.smsConsent ? 'Yes' : 'No', // SMS Consent
      formData.sourcePage || '', // Source Page (last page visited before contact)
      attachmentsCell, // Attachments (with clickable links)
    ];

    // Append the row to the sheet
    // Use USER_ENTERED to allow formulas to be evaluated
    await sheets.spreadsheets.values.append({
      spreadsheetId: GOOGLE_SHEETS_SPREADSHEET_ID,
      range: `${sheetName}!A:I`, // A:I covers 9 columns
      valueInputOption: 'USER_ENTERED',
      insertDataOption: 'INSERT_ROWS',
      requestBody: {
        values: [rowData],
      },
    });
    return true;
  } catch (error) {
    if (isDev) console.error('Failed to write to Google Sheets:', {
      error: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined,
    });
    return false;
  }
}

/**
 * Initialize Google Sheets with headers for the current month's sheet
 * This function is now optional since sheets are created automatically
 * Can be called manually to pre-create sheets if needed
 */
export async function initializeGoogleSheets(): Promise<boolean> {
  if (!GOOGLE_SHEETS_CLIENT_EMAIL || !GOOGLE_SHEETS_PRIVATE_KEY || !GOOGLE_SHEETS_SPREADSHEET_ID) {
    if (isDev) console.warn('Google Sheets not configured. Cannot initialize.');
    return false;
  }

  try {
    const auth = new google.auth.JWT({
      email: GOOGLE_SHEETS_CLIENT_EMAIL,
      key: GOOGLE_SHEETS_PRIVATE_KEY,
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    const sheets = google.sheets({ version: 'v4', auth });
    const sheetName = generateSheetName();

    return await ensureSheetExists(sheets, GOOGLE_SHEETS_SPREADSHEET_ID, sheetName);
  } catch (error) {
    if (isDev) console.error('Failed to initialize Google Sheets:', {
      error: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined,
    });
    return false;
  }
}

