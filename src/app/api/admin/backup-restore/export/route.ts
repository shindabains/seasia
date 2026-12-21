import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import { readdir, stat } from 'fs/promises';
import { google } from 'googleapis';
import sizeOf from 'image-size';
import { Parser } from 'json2csv';
import { Db } from 'mongodb';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';
import { join } from 'path';
import { getUploadsDir } from '@/lib/uploads';

// Type definitions for Google Analytics API
interface GoogleAnalyticsRequestBody {
  dateRanges: Array<{
    startDate: string;
    endDate: string;
  }>;
  metrics?: Array<{
    name: string;
  }>;
  dimensions?: Array<{
    name: string;
  }>;
  orderBys?: Array<{
    metric: {
      metricName: string;
    };
    desc?: boolean;
  }>;
  limit?: number;
}

interface GoogleAnalyticsRow {
  dimensionValues?: Array<{
    value: string;
  }>;
  metricValues?: Array<{
    value: string;
  }>;
}

interface GoogleAnalyticsResponse {
  rows?: GoogleAnalyticsRow[];
}

interface MediaItem {
  filename: string;
  originalName: string;
  path: string;
  url: string;
  type: 'image' | 'video' | 'document';
  mimeType: string;
  size: number;
  usedIn: Array<{
    type: string;
    id: string;
    title: string;
    field: string;
  }>;
  uploadedAt: string;
  dimensions?: {
    width: number;
    height: number;
  };
}

interface AnalyticsOverview {
  totalUsers: number;
  sessions: number;
  pageViews: number;
  bounceRate: number;
  avgSessionDuration: number;
  newUsers: number;
  dateRange: {
    startDate: string;
    endDate: string;
  };
}

interface TopPage {
  path: string;
  title: string;
  views: number;
  users: number;
  avgSessionDuration: number;
  bounceRate: number;
}

interface TrafficSource {
  channelGrouping: string;
  sessions: number;
  users: number;
  pageViews: number;
}

interface AnalyticsData {
  overview: AnalyticsOverview;
  topPages: TopPage[];
  trafficSources: TrafficSource[];
}

// Configure for large exports
export const maxDuration = 300; // 5 minutes for large exports
export const dynamic = 'force-dynamic';

// Helper function to get access token for Google Analytics
async function getAccessToken() {
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY;

  if (!clientEmail || !privateKey) {
    throw new Error('Google Analytics credentials not configured');
  }

  const auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: clientEmail,
      private_key: privateKey.replace(/\\n/g, '\n'),
    },
    scopes: ['https://www.googleapis.com/auth/analytics.readonly'],
  });

  return await auth.getAccessToken();
}

// Helper function to make GA API request
async function runReport(propertyId: string, requestBody: GoogleAnalyticsRequestBody): Promise<GoogleAnalyticsResponse> {
  const accessToken = await getAccessToken();
  const url = `https://analyticsdata.googleapis.com/v1beta/properties/${propertyId}:runReport`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(requestBody),
  });

  if (!response.ok) {
    throw new Error(`GA API error: ${response.status} ${response.statusText}`);
  }

  return await response.json();
}

// Helper function to fetch analytics data for export
async function fetchAnalyticsData() {
  try {
    if (!process.env.GOOGLE_ANALYTICS_PROPERTY_ID ||
      !process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL ||
      !process.env.GOOGLE_PRIVATE_KEY) {
      throw new Error('Google Analytics credentials not configured. Please configure GOOGLE_ANALYTICS_PROPERTY_ID, GOOGLE_SERVICE_ACCOUNT_EMAIL, and GOOGLE_PRIVATE_KEY environment variables.');
    }

    const propertyId = process.env.GOOGLE_ANALYTICS_PROPERTY_ID;

    // Get date ranges for current period
    const now = new Date();
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    const currentPeriod = {
      startDate: thirtyDaysAgo.toISOString().split('T')[0],
      endDate: now.toISOString().split('T')[0]
    };

    // Fetch basic overview metrics
    const currentMetrics = await runReport(propertyId, {
      dateRanges: [{ startDate: currentPeriod.startDate, endDate: currentPeriod.endDate }],
      metrics: [
        { name: 'totalUsers' },
        { name: 'sessions' },
        { name: 'screenPageViews' },
        { name: 'bounceRate' },
        { name: 'averageSessionDuration' },
        { name: 'newUsers' }
      ],
    });

    // Fetch top pages data
    const topPagesResponse = await runReport(propertyId, {
      dateRanges: [{ startDate: currentPeriod.startDate, endDate: currentPeriod.endDate }],
      dimensions: [
        { name: 'pagePath' },
        { name: 'pageTitle' }
      ],
      metrics: [
        { name: 'screenPageViews' },
        { name: 'totalUsers' },
        { name: 'averageSessionDuration' },
        { name: 'bounceRate' }
      ],
      orderBys: [{ metric: { metricName: 'screenPageViews' }, desc: true }],
      limit: 1000
    });

    // Fetch traffic sources
    const trafficSourcesResponse = await runReport(propertyId, {
      dateRanges: [{ startDate: currentPeriod.startDate, endDate: currentPeriod.endDate }],
      dimensions: [
        { name: 'sessionDefaultChannelGrouping' }
      ],
      metrics: [
        { name: 'sessions' },
        { name: 'totalUsers' },
        { name: 'screenPageViews' }
      ],
      orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
      limit: 20
    });

    return {
      overview: {
        totalUsers: parseInt(currentMetrics.rows?.[0]?.metricValues?.[0]?.value || '0'),
        sessions: parseInt(currentMetrics.rows?.[0]?.metricValues?.[1]?.value || '0'),
        pageViews: parseInt(currentMetrics.rows?.[0]?.metricValues?.[2]?.value || '0'),
        bounceRate: parseFloat(currentMetrics.rows?.[0]?.metricValues?.[3]?.value || '0') * 100,
        avgSessionDuration: parseFloat(currentMetrics.rows?.[0]?.metricValues?.[4]?.value || '0'),
        newUsers: parseInt(currentMetrics.rows?.[0]?.metricValues?.[5]?.value || '0'),
        dateRange: currentPeriod
      },
      topPages: (topPagesResponse.rows || []).map((row: GoogleAnalyticsRow) => ({
        path: row.dimensionValues?.[0]?.value || '',
        title: row.dimensionValues?.[1]?.value || '',
        views: parseInt(row.metricValues?.[0]?.value || '0'),
        users: parseInt(row.metricValues?.[1]?.value || '0'),
        avgSessionDuration: parseFloat(row.metricValues?.[2]?.value || '0'),
        bounceRate: parseFloat(row.metricValues?.[3]?.value || '0') * 100
      })),
      trafficSources: (trafficSourcesResponse.rows || []).map((row: GoogleAnalyticsRow) => ({
        channelGrouping: row.dimensionValues?.[0]?.value || '',
        sessions: parseInt(row.metricValues?.[0]?.value || '0'),
        users: parseInt(row.metricValues?.[1]?.value || '0'),
        pageViews: parseInt(row.metricValues?.[2]?.value || '0')
      }))
    };
  } catch (error) {
    console.error('Error fetching analytics data:', error);
    throw new Error('Failed to fetch analytics data from Google Analytics');
  }
}

// Helper functions for media data
function getFileType(filename: string): 'image' | 'video' | 'document' {
  const ext = filename.toLowerCase().split('.').pop() || '';

  const imageExts = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'];
  const videoExts = ['mp4', 'webm', 'ogg', 'mov', 'avi'];

  if (imageExts.includes(ext)) return 'image';
  if (videoExts.includes(ext)) return 'video';
  return 'document';
}

function getMimeType(filename: string): string {
  const ext = filename.toLowerCase().split('.').pop() || '';

  const mimeTypes: Record<string, string> = {
    'jpg': 'image/jpeg',
    'jpeg': 'image/jpeg',
    'png': 'image/png',
    'gif': 'image/gif',
    'webp': 'image/webp',
    'svg': 'image/svg+xml',
    'mp4': 'video/mp4',
    'webm': 'video/webm',
    'ogg': 'video/ogg',
    'mov': 'video/quicktime',
    'avi': 'video/x-msvideo',
  };

  return mimeTypes[ext] || 'application/octet-stream';
}

async function getImageDimensions(filePath: string): Promise<{ width: number; height: number } | undefined> {
  try {
    const { readFile } = await import('fs/promises');
    const buffer = await readFile(filePath);
    const dimensions = sizeOf(buffer);
    if (dimensions.width && dimensions.height) {
      return {
        width: dimensions.width,
        height: dimensions.height
      };
    }
  } catch (error) {
    console.error('Error getting image dimensions:', error);
  }
  return undefined;
}

// Helper function to fetch media data for export
async function fetchMediaData(db: Db): Promise<MediaItem[]> {
  try {
    // Get all blogs to track media usage
    const blogsCollection = db.collection('blogs');
    const blogs = await blogsCollection.find({}).toArray();

    // Scan the uploads/blogs directory
    const uploadsDir = getUploadsDir('blogs');
    let files: string[] = [];

    try {
      files = await readdir(uploadsDir);
    } catch (error) {
      console.error('Error reading uploads directory:', error);
      return [];
    }

    // Build media items with usage information
    const mediaItems: MediaItem[] = [];

    for (const file of files) {
      const filePath = join(uploadsDir, file);
      const fileStat = await stat(filePath);

      if (!fileStat.isFile()) continue;

      const fileUrl = `/uploads/blogs/${file}`;
      const fileType = getFileType(file);

      // Track where this file is used
      const usedIn: Array<{
        type: string;
        id: string;
        title: string;
        field: string;
      }> = [];

      for (const blog of blogs) {
        const blogId = blog._id?.toString() || '';

        // Check featured image
        if (blog.featuredImage?.includes(file)) {
          usedIn.push({
            type: 'blog',
            id: blogId,
            title: blog.title || 'Untitled',
            field: 'featuredImage'
          });
        }

        // Check OG image
        if (blog.ogImage?.includes(file)) {
          usedIn.push({
            type: 'blog',
            id: blogId,
            title: blog.title || 'Untitled',
            field: 'ogImage'
          });
        }

        // Check Twitter image
        if (blog.twitterImage?.includes(file)) {
          usedIn.push({
            type: 'blog',
            id: blogId,
            title: blog.title || 'Untitled',
            field: 'twitterImage'
          });
        }

        // Check content
        if (blog.content?.includes(fileUrl)) {
          usedIn.push({
            type: 'blog',
            id: blogId,
            title: blog.title || 'Untitled',
            field: 'content'
          });
        }
      }

      // Get dimensions for images
      const dimensions = fileType === 'image' ? await getImageDimensions(filePath) : undefined;

      const mediaItem: MediaItem = {
        filename: file,
        originalName: file,
        path: filePath,
        url: fileUrl,
        type: fileType,
        mimeType: getMimeType(file),
        size: fileStat.size,
        usedIn,
        uploadedAt: fileStat.birthtime.toISOString(),
        ...(dimensions && { dimensions })
      };

      mediaItems.push(mediaItem);
    }

    return mediaItems;
  } catch (error) {
    console.error('Error fetching media data:', error);
    throw new Error('Failed to fetch media data');
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { type, format } = body;

    if (!type || !format) {
      return NextResponse.json(
        { error: 'Export type and format are required' },
        { status: 400 }
      );
    }

    if (!['blogs', 'users', 'faqs', 'media', 'analytics'].includes(type)) {
      return NextResponse.json(
        { error: 'Invalid export type' },
        { status: 400 }
      );
    }

    if (!['csv', 'json'].includes(format)) {
      return NextResponse.json(
        { error: 'Invalid format. Must be csv or json' },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    let data: Record<string, unknown>[] | AnalyticsData | MediaItem[] | undefined;
    let collectionName = '';
    let filename = '';

    // Fetch data based on type
    try {
      switch (type) {
        case 'blogs':
          collectionName = 'blogs';
          const blogsCollection = db.collection(collectionName);
          data = await blogsCollection.find({}).toArray();
          filename = `blogs_export_${new Date().toISOString().split('T')[0]}.${format}`;
          break;

        case 'users':
          collectionName = 'users';
          const usersCollection = db.collection(collectionName);
          // Exclude passwords from export
          data = await usersCollection.find({}, { projection: { password: 0 } }).toArray();
          filename = `users_export_${new Date().toISOString().split('T')[0]}.${format}`;
          break;

        case 'faqs':
          collectionName = 'faqs';
          const faqsCollection = db.collection(collectionName);
          data = await faqsCollection.find({}).toArray();
          filename = `faqs_export_${new Date().toISOString().split('T')[0]}.${format}`;
          break;

        case 'media':
          // Export media data from filesystem scan
          data = await fetchMediaData(db);
          filename = `media_export_${new Date().toISOString().split('T')[0]}.${format}`;
          break;

        case 'analytics':
          // Export analytics data from Google Analytics API
          data = await fetchAnalyticsData();
          filename = `analytics_export_${new Date().toISOString().split('T')[0]}.${format}`;
          break;

        default:
          return NextResponse.json(
            { error: 'Invalid export type' },
            { status: 400 }
          );
      }
    } catch (fetchError) {
      console.error(`Error fetching ${type} data:`, fetchError);
      return NextResponse.json(
        { error: `Failed to fetch ${type} data: ${fetchError instanceof Error ? fetchError.message : 'Unknown error'}` },
        { status: 500 }
      );
    }

    // Check data size and warn if too large
    const dataSize = JSON.stringify(data).length;
    const MAX_SIZE = 50 * 1024 * 1024; // 50MB limit for safety

    if (dataSize > MAX_SIZE) {
      console.warn(`Export size (${(dataSize / 1024 / 1024).toFixed(2)}MB) exceeds recommended limit`);
    }

    // Check if data is empty
    const isEmpty = Array.isArray(data) ? data.length === 0 : (data && Object.keys(data).length === 0);
    if (isEmpty) {
      console.warn(`No data found for export type: ${type}`);
      return NextResponse.json(
        { error: `No ${type} data found to export. Please ensure you have data in your database.` },
        { status: 404 }
      );
    }

    // Convert data to requested format
    let exportData: string;
    let contentType: string;

    try {
      if (format === 'csv') {
        // Convert to CSV
        if ((Array.isArray(data) && data.length === 0) || (!Array.isArray(data) && Object.keys(data).length === 0)) {
          exportData = 'No data available';
        } else {
          let flattenedData: Record<string, unknown>[] = [];

          if (Array.isArray(data)) {
            // Handle array data (blogs, users, faqs, media)
            flattenedData = data.map(item => {
              const flattened: Record<string, unknown> = {};
              const itemRecord = item as unknown as Record<string, unknown>;
              Object.keys(itemRecord).forEach(key => {
                if (typeof itemRecord[key] === 'object' && itemRecord[key] !== null && !Array.isArray(itemRecord[key])) {
                  // Convert nested objects to JSON string
                  flattened[key] = JSON.stringify(itemRecord[key]);
                } else if (Array.isArray(itemRecord[key])) {
                  // Convert arrays to comma-separated string
                  flattened[key] = (itemRecord[key] as unknown[]).join(', ');
                } else {
                  flattened[key] = itemRecord[key];
                }
              });
              return flattened;
            });
          } else {
            // Handle object data (analytics)
            // Convert the analytics object to a flat structure
            const flattened: Record<string, unknown> = {};

            // Flatten overview metrics
            if (data.overview) {
              const overviewRecord = data.overview as unknown as Record<string, unknown>;
              Object.keys(overviewRecord).forEach(key => {
                flattened[`overview_${key}`] = overviewRecord[key];
              });
            }

            // Flatten top pages (take first 10 for CSV)
            if ((data as AnalyticsData).topPages && Array.isArray((data as AnalyticsData).topPages)) {
              (data as AnalyticsData).topPages.slice(0, 10).forEach((page: TopPage, index: number) => {
                const pageRecord = page as unknown as Record<string, unknown>;
                Object.keys(pageRecord).forEach(key => {
                  flattened[`top_page_${index + 1}_${key}`] = pageRecord[key];
                });
              });
            }

            // Flatten traffic sources (take first 5 for CSV)
            if ((data as AnalyticsData).trafficSources && Array.isArray((data as AnalyticsData).trafficSources)) {
              (data as AnalyticsData).trafficSources.slice(0, 5).forEach((source: TrafficSource, index: number) => {
                const sourceRecord = source as unknown as Record<string, unknown>;
                Object.keys(sourceRecord).forEach(key => {
                  flattened[`traffic_source_${index + 1}_${key}`] = sourceRecord[key];
                });
              });
            }

            flattenedData = [flattened];
          }

          try {
            const parser = new Parser();
            exportData = parser.parse(flattenedData);
          } catch (csvError) {
            console.error('CSV parsing error:', csvError);
            throw new Error('Failed to convert data to CSV format');
          }
        }
        contentType = 'text/csv';
      } else {
        // JSON format
        exportData = JSON.stringify(data, null, 2);
        contentType = 'application/json';
      }
    } catch (conversionError) {
      console.error('Data conversion error:', conversionError);
      return NextResponse.json(
        { error: 'Failed to convert data to requested format' },
        { status: 500 }
      );
    }

    // Log export activity
    const exportHistoryCollection = db.collection('export_history');
    await exportHistoryCollection.insertOne({
      type: type.charAt(0).toUpperCase() + type.slice(1),
      filename,
      size: Buffer.byteLength(exportData, 'utf8'),
      format,
      createdAt: new Date(),
      createdBy: session.user?.email || 'Unknown',
      status: 'completed'
    });

    // Return file as download
    return new NextResponse(exportData, {
      headers: {
        'Content-Type': contentType,
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Content-Length': Buffer.byteLength(exportData, 'utf8').toString(),
      },
    });
  } catch (error) {
    console.error('Error exporting data:', error);
    return NextResponse.json(
      { error: 'Failed to export data' },
      { status: 500 }
    );
  }
}

// Get export history
export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await getDatabase();
    const exportHistoryCollection = db.collection('export_history');

    const history = await exportHistoryCollection
      .find({})
      .sort({ createdAt: -1 })
      .limit(50)
      .toArray();

    // Format history for frontend
    const formattedHistory = history.map(item => ({
      id: item._id.toString(),
      type: item.type,
      filename: item.filename,
      size: item.size ? `${(item.size / (1024 * 1024)).toFixed(2)} MB` : 'Unknown',
      createdAt: item.createdAt.toISOString(),
      status: item.status || 'completed'
    }));

    return NextResponse.json({
      success: true,
      history: formattedHistory
    });
  } catch (error) {
    console.error('Error fetching export history:', error);
    return NextResponse.json(
      { error: 'Failed to fetch export history' },
      { status: 500 }
    );
  }
}

