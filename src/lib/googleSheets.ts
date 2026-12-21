import { google } from 'googleapis';
import type { sheets_v4 } from 'googleapis';
import { ContactFormData } from './sendEmail';

// Google Sheets configuration from environment variables
const GOOGLE_SHEETS_CLIENT_EMAIL = process.env.GOOGLE_SHEETS_CLIENT_EMAIL;
const GOOGLE_SHEETS_PRIVATE_KEY = process.env.GOOGLE_SHEETS_PRIVATE_KEY?.replace(/\\n/g, '\n');
const GOOGLE_SHEETS_SPREADSHEET_ID = process.env.GOOGLE_SHEETS_SPREADSHEET_ID;

// Fixed sheet name (all data goes here)
const GOOGLE_SHEETS_MAIN_SHEET_NAME = 'MainFormData';

// Base URL for attachment links
const BASE_URL = 'https://www.seasiainfotech.com/';
const isDev = process.env.NODE_ENV !== 'production';

/**
 * Always use one fixed sheet name
 */
function generateSheetName(): string {
  return GOOGLE_SHEETS_MAIN_SHEET_NAME;
}

/**
 * Format date in IST
 * Example:
 * 2026-04-28, Wednesday, 09:07 PM IST
 */
function getFormattedISTDate(): string {
  const now = new Date();

  const formatter = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    weekday: 'long',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  const parts = formatter.formatToParts(now);

  const day = parts.find((p) => p.type === 'day')?.value || '';
  const month = parts.find((p) => p.type === 'month')?.value || '';
  const year = parts.find((p) => p.type === 'year')?.value || '';
  const weekday = parts.find((p) => p.type === 'weekday')?.value || '';
  const hour = parts.find((p) => p.type === 'hour')?.value || '';
  const minute = parts.find((p) => p.type === 'minute')?.value || '';
  const dayPeriod = parts.find((p) => p.type === 'dayPeriod')?.value || '';

  return `${year}-${month}-${day}, ${weekday}, ${hour}:${minute} ${dayPeriod} IST`;
}

/**
 * Check if a sheet exists in the spreadsheet
 */
async function sheetExists(
  sheets: sheets_v4.Sheets,
  spreadsheetId: string,
  sheetName: string
): Promise<boolean> {
  try {
    const spreadsheet = await sheets.spreadsheets.get({ spreadsheetId });
    const sheetList = spreadsheet.data.sheets || [];

    return sheetList.some(
      (sheet: sheets_v4.Schema$Sheet) =>
        sheet.properties?.title === sheetName
    );
  } catch (error) {
    if (isDev) console.error('Error checking if sheet exists:', error);
    return false;
  }
}

/**
 * Create MainFormData sheet with headers
 */
async function createSheetWithHeaders(
  sheets: sheets_v4.Sheets,
  spreadsheetId: string,
  sheetName: string
): Promise<boolean> {
  try {
    const headers = [
      'Date Submitted',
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

    // Create sheet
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

    // Add headers
    await sheets.spreadsheets.values.update({
      spreadsheetId,
      range: `${sheetName}!A1:J1`,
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
 * Ensure MainFormData exists and headers remain correct
 */
async function ensureSheetExists(
  sheets: sheets_v4.Sheets,
  spreadsheetId: string,
  sheetName: string
): Promise<boolean> {
  const exists = await sheetExists(sheets, spreadsheetId, sheetName);

  if (!exists) {
    return await createSheetWithHeaders(sheets, spreadsheetId, sheetName);
  }

  const expectedHeaders = [
    'Date Submitted',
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

  try {
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: `${sheetName}!A1:J1`,
    });

    const currentHeaders = response.data.values?.[0] || [];

    // Add headers if missing
    if (currentHeaders.length === 0) {
      await sheets.spreadsheets.values.update({
        spreadsheetId,
        range: `${sheetName}!A1:K1`,
        valueInputOption: 'USER_ENTERED',
        requestBody: {
          values: [expectedHeaders],
        },
      });
    }

    // Update headers if old version exists
    else if (
      currentHeaders.length !== expectedHeaders.length ||
      !expectedHeaders.every((header) => currentHeaders.includes(header))
    ) {
      await sheets.spreadsheets.values.update({
        spreadsheetId,
        range: `${sheetName}!A1:J1`,
        valueInputOption: 'USER_ENTERED',
        requestBody: {
          values: [expectedHeaders],
        },
      });
    }
  } catch (error) {
    if (isDev) console.error('Error checking/updating headers:', error);
  }

  return true;
}

/**
 * Convert attachments into clickable Google Sheets links
 */
function formatAttachmentsAsLinks(files: ContactFormData['files']): string {
  if (!files || files.length === 0) {
    return '';
  }

  const baseUrl = BASE_URL.replace(/\/$/, '');

  if (!baseUrl) {
    if (isDev) {
      console.warn(
        'BASE_URL not configured. Attachment links will not be clickable.'
      );
    }

    return files.map((file) => file.originalName).join(', ');
  }

  const hyperlinks = files.map((file) => {
    const fileUrl = `${baseUrl}${file.path}`;
    const escapedUrl = fileUrl.replace(/"/g, '""');
    const escapedFilename = file.originalName.replace(/"/g, '""');

    return `=HYPERLINK("${escapedUrl}","${escapedFilename}")`;
  });

  if (hyperlinks.length === 1) {
    return hyperlinks[0];
  }

  return hyperlinks.join(' & CHAR(10) & ');
}

/**
 * Write form data into MainFormData sheet
 */
export async function writeToGoogleSheets(
  formData: ContactFormData
): Promise<boolean> {
  if (
    !GOOGLE_SHEETS_CLIENT_EMAIL ||
    !GOOGLE_SHEETS_PRIVATE_KEY ||
    !GOOGLE_SHEETS_SPREADSHEET_ID
  ) {
    if (isDev) {
      console.warn(
        'Google Sheets not configured. Missing environment variables.'
      );
    }

    return false;
  }

  try {
    const auth = new google.auth.JWT({
      email: GOOGLE_SHEETS_CLIENT_EMAIL,
      key: GOOGLE_SHEETS_PRIVATE_KEY,
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    const sheets = google.sheets({
      version: 'v4',
      auth,
    });

    const sheetName = generateSheetName();

    // Ensure MainFormData exists
    await ensureSheetExists(
      sheets,
      GOOGLE_SHEETS_SPREADSHEET_ID,
      sheetName
    );

    const fullName = formData.lastName
      ? `${formData.firstName} ${formData.lastName}`
      : formData.firstName;

    const attachmentsCell = formatAttachmentsAsLinks(formData.files);

    const rowData = [
      getFormattedISTDate(),
      fullName,
      formData.email,
      formData.phone || '',
      formData.budget || '',
      formData.message,
      formData.nda ? 'Yes' : 'No',
      formData.smsConsent ? 'Yes' : 'No',
      formData.sourcePage || '',
      attachmentsCell,
     
    ];

    // Append to MainFormData
    await sheets.spreadsheets.values.append({
      spreadsheetId: GOOGLE_SHEETS_SPREADSHEET_ID,
      range: `${sheetName}!A:K`,
      valueInputOption: 'USER_ENTERED',
      insertDataOption: 'INSERT_ROWS',
      requestBody: {
        values: [rowData],
      },
    });

    return true;
  } catch (error) {
    if (isDev) {
      console.error('Failed to write to Google Sheets:', {
        error: error instanceof Error ? error.message : 'Unknown error',
        stack: error instanceof Error ? error.stack : undefined,
      });
    }

    return false;
  }
}

/**
 * Initialize MainFormData sheet manually if needed
 */
export async function initializeGoogleSheets(): Promise<boolean> {
  if (
    !GOOGLE_SHEETS_CLIENT_EMAIL ||
    !GOOGLE_SHEETS_PRIVATE_KEY ||
    !GOOGLE_SHEETS_SPREADSHEET_ID
  ) {
    if (isDev) {
      console.warn(
        'Google Sheets not configured. Cannot initialize.'
      );
    }

    return false;
  }

  try {
    const auth = new google.auth.JWT({
      email: GOOGLE_SHEETS_CLIENT_EMAIL,
      key: GOOGLE_SHEETS_PRIVATE_KEY,
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    const sheets = google.sheets({
      version: 'v4',
      auth,
    });

    const sheetName = generateSheetName();

    return await ensureSheetExists(
      sheets,
      GOOGLE_SHEETS_SPREADSHEET_ID,
      sheetName
    );
  } catch (error) {
    if (isDev) {
      console.error('Failed to initialize Google Sheets:', {
        error: error instanceof Error ? error.message : 'Unknown error',
        stack: error instanceof Error ? error.stack : undefined,
      });
    }

    return false;
  }
}