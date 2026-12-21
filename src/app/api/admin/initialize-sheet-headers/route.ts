import { initializeGoogleSheets } from '@/lib/googleSheets';
import { NextResponse } from 'next/server';

/**
 * One-time API endpoint to initialize Google Sheet headers
 * Call this endpoint once to set up the column headers in your Google Sheet
 * 
 * Usage: GET /api/admin/initialize-sheet-headers
 */
export async function GET() {
  try {
    await initializeGoogleSheets();
    
    return NextResponse.json(
      {
        success: true,
        message: 'Sheet headers initialized successfully. You can now close this tab.',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error initializing sheet headers:', error);
    
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to initialize sheet headers',
        message: errorMessage,
      },
      { status: 500 }
    );
  }
}

