import { google } from "googleapis";

const GOOGLE_SHEETS_CLIENT_EMAIL = process.env.GOOGLE_SHEETS_CLIENT_EMAIL;
const GOOGLE_SHEETS_PRIVATE_KEY = process.env.GOOGLE_SHEETS_PRIVATE_KEY?.replace(/\\n/g, "\n");
const GOOGLE_SHEETS_SPREADSHEET_ID = process.env.GOOGLE_SHEETS_SPREADSHEET_ID;

const SHEET_NAME = "TechPartnersFormData";

export async function writePartnerToGoogleSheets(data: {
  _id?: string;
  company: string;
  website: string;
  country: string;
  industry: string;
  partnership: string;
  contact: string;
  email: string;
  phone: string;
  message: string;
  submittedDate: string;
  ipAddress?: string; // ✅ ADD THIS
}) {
  if (!GOOGLE_SHEETS_CLIENT_EMAIL || !GOOGLE_SHEETS_PRIVATE_KEY || !GOOGLE_SHEETS_SPREADSHEET_ID) {
    console.warn("Google Sheets not configured");
    return false;
  }

  try {
    const auth = new google.auth.JWT({
      email: GOOGLE_SHEETS_CLIENT_EMAIL,
      key: GOOGLE_SHEETS_PRIVATE_KEY,
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });

    const sheets = google.sheets({ version: "v4", auth });

    // ✅ Row data (order must match sheet)
    const row = [
      data.submittedDate,
      data.company,
      data.website,
      data.country,
      data.industry,
      data.partnership,
      data.contact,
      data.email,
      data.phone,
      data.message,
      data.ipAddress || "", // ✅ ADD THIS
    ];

    await sheets.spreadsheets.values.append({
      spreadsheetId: GOOGLE_SHEETS_SPREADSHEET_ID,
      range: `${SHEET_NAME}!A:L`, // ✅ UPDATED RANGE
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values: [row],
      },
    });

    return true;
  } catch (error) {
    console.error("Google Sheets Partner Error:", error);
    return false;
  }
}