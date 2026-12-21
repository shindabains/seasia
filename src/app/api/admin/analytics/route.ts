import { authOptions } from '@/lib/auth/config';
import { google } from 'googleapis';
import { getServerSession } from 'next-auth';
import { NextResponse } from 'next/server';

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
    metric?: { metricName: string };
    dimension?: { dimensionName: string };
    desc?: boolean;
  }>;
  limit?: number;
}

interface AdvancedMetrics {
  engagedSessions: number;
  engagedSessionsPrev: number;
  engagementRate: number;
  engagementRatePrev: number;
  averageEngagedSessionDuration: number;
  averageEngagedSessionDurationPrev: number;
  eventCount: number;
  eventCountPrev: number;
}

interface GoogleAnalyticsRow {
  dimensionValues?: Array<{
    value: string;
  }>;
  metricValues?: Array<{
    value: string;
  }>;
}


// Helper function to get access token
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
async function runReport(propertyId: string, requestBody: GoogleAnalyticsRequestBody) {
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

// Helper functions for formatting data
const formatNumber = (num: number) => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'k';
  }
  return num.toString();
};

const calculateChange = (current: number, previous: number) => {
  if (previous === 0) return '0';
  return ((current - previous) / previous * 100).toFixed(1);
};

const formatDuration = (seconds: number) => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
};

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Check if user has required role (Admin, Editor, or Author)
    const userRole = session.user?.role;
    if (!['Admin', 'Editor', 'Author'].includes(userRole)) {
      return NextResponse.json({ error: 'Insufficient permissions' }, { status: 403 });
    }

    // Check if Google Analytics credentials are configured
    if (!process.env.GOOGLE_ANALYTICS_PROPERTY_ID ||
      !process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL ||
      !process.env.GOOGLE_PRIVATE_KEY) {
      return NextResponse.json({
        success: false,
        error: 'Google Analytics not configured',
        message: 'Please configure Google Analytics credentials in environment variables',
        configured: false
      });
    }

    const propertyId = process.env.GOOGLE_ANALYTICS_PROPERTY_ID!;

    // Get date ranges for current and previous period
    const now = new Date();
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    const sixtyDaysAgo = new Date(now.getTime() - 60 * 24 * 60 * 60 * 1000);

    const currentPeriod = {
      startDate: thirtyDaysAgo.toISOString().split('T')[0],
      endDate: now.toISOString().split('T')[0]
    };

    const previousPeriod = {
      startDate: sixtyDaysAgo.toISOString().split('T')[0],
      endDate: thirtyDaysAgo.toISOString().split('T')[0]
    };

    try {
      // Helper functions for safe parsing
      const safeParseInt = (value: string) => parseInt(value || '0') || 0;
      const safeParseFloat = (value: string) => parseFloat(value || '0') || 0;

      // Fetch basic overview metrics first (these are always available)
      const [currentMetrics, previousMetrics] = await Promise.all([
        runReport(propertyId, {
          dateRanges: [{ startDate: currentPeriod.startDate, endDate: currentPeriod.endDate }],
          metrics: [
            { name: 'totalUsers' },
            { name: 'sessions' },
            { name: 'screenPageViews' },
            { name: 'bounceRate' },
            { name: 'averageSessionDuration' },
            { name: 'newUsers' }
          ],
        }),
        runReport(propertyId, {
          dateRanges: [{ startDate: previousPeriod.startDate, endDate: previousPeriod.endDate }],
          metrics: [
            { name: 'totalUsers' },
            { name: 'sessions' },
            { name: 'screenPageViews' },
            { name: 'bounceRate' },
            { name: 'averageSessionDuration' },
            { name: 'newUsers' }
          ],
        })
      ]);

      // Fetch advanced metrics separately with error handling
      let advancedMetrics: AdvancedMetrics = {
        engagedSessions: 0,
        engagedSessionsPrev: 0,
        engagementRate: 0,
        engagementRatePrev: 0,
        averageEngagedSessionDuration: 0,
        averageEngagedSessionDurationPrev: 0,
        eventCount: 0,
        eventCountPrev: 0
      };
      try {
        const [currentAdvanced, previousAdvanced] = await Promise.all([
          runReport(propertyId, {
            dateRanges: [{ startDate: currentPeriod.startDate, endDate: currentPeriod.endDate }],
            metrics: [
              { name: 'engagedSessions' },
              { name: 'engagementRate' },
              { name: 'averageEngagedSessionDuration' },
              { name: 'eventCount' }
            ],
          }),
          runReport(propertyId, {
            dateRanges: [{ startDate: previousPeriod.startDate, endDate: previousPeriod.endDate }],
            metrics: [
              { name: 'engagedSessions' },
              { name: 'engagementRate' },
              { name: 'averageEngagedSessionDuration' },
              { name: 'eventCount' }
            ],
          })
        ]);

        const currentAdvValues = currentAdvanced.rows?.[0]?.metricValues || [];
        const previousAdvValues = previousAdvanced.rows?.[0]?.metricValues || [];

        advancedMetrics = {
          engagedSessions: safeParseInt(currentAdvValues[0]?.value),
          engagedSessionsPrev: safeParseInt(previousAdvValues[0]?.value),
          engagementRate: safeParseFloat(currentAdvValues[1]?.value) * 100,
          engagementRatePrev: safeParseFloat(previousAdvValues[1]?.value) * 100,
          averageEngagedSessionDuration: safeParseFloat(currentAdvValues[2]?.value),
          averageEngagedSessionDurationPrev: safeParseFloat(previousAdvValues[2]?.value),
          eventCount: safeParseInt(currentAdvValues[3]?.value),
          eventCountPrev: safeParseInt(previousAdvValues[3]?.value)
        };
      } catch {
        advancedMetrics = {
          engagedSessions: 0,
          engagedSessionsPrev: 0,
          engagementRate: 0,
          engagementRatePrev: 0,
          averageEngagedSessionDuration: 0,
          averageEngagedSessionDurationPrev: 0,
          eventCount: 0,
          eventCountPrev: 0
        };
      }

      // Extract metric values with better error handling
      const currentValues = currentMetrics.rows?.[0]?.metricValues || [];
      const previousValues = previousMetrics.rows?.[0]?.metricValues || [];

      // Basic metrics (always available)
      const totalUsers = safeParseInt(currentValues[0]?.value);
      const totalUsersPrev = safeParseInt(previousValues[0]?.value);
      const sessions = safeParseInt(currentValues[1]?.value);
      const sessionsPrev = safeParseInt(previousValues[1]?.value);
      const pageViews = safeParseInt(currentValues[2]?.value);
      const pageViewsPrev = safeParseInt(previousValues[2]?.value);
      const bounceRate = safeParseFloat(currentValues[3]?.value) * 100;
      const bounceRatePrev = safeParseFloat(previousValues[3]?.value) * 100;
      const avgSessionDuration = safeParseFloat(currentValues[4]?.value);
      const avgSessionDurationPrev = safeParseFloat(previousValues[4]?.value);
      const newUsers = safeParseInt(currentValues[5]?.value);
      const newUsersPrev = safeParseInt(previousValues[5]?.value);

      // Advanced metrics (may not be available)
      const {
        engagedSessions,
        engagedSessionsPrev,
        engagementRate,
        engagementRatePrev,
        averageEngagedSessionDuration: avgEngagedSessionDuration,
        averageEngagedSessionDurationPrev: avgEngagedSessionDurationPrev,
        eventCount,
        eventCountPrev
      } = advancedMetrics;

      // E-commerce metrics (usually not available for free GA4)
      const totalRevenue = 0;
      const totalRevenuePrev = 0;
      const transactions = 0;
      const transactionsPrev = 0;
      const conversions = 0;
      const conversionsPrev = 0;

      // Fetch real-time data (optional)
      let realTimeData = null;
      try {
        const today = new Date().toISOString().split('T')[0];
        const realTimeResponse = await runReport(propertyId, {
          dateRanges: [{ startDate: today, endDate: today }],
          dimensions: [
            { name: 'pagePath' },
            { name: 'pageTitle' }
          ],
          metrics: [
            { name: 'activeUsers' }
          ],
          orderBys: [{ metric: { metricName: 'activeUsers' }, desc: true }],
          limit: 10
        });

        realTimeData = (realTimeResponse.rows || []).map((row: GoogleAnalyticsRow) => ({
          pagePath: row.dimensionValues?.[0]?.value || '',
          pageTitle: row.dimensionValues?.[1]?.value || '',
          activeUsers: safeParseInt(row.metricValues?.[0]?.value || '0')
        }));
      } catch {
      }

      // Fetch additional comprehensive data with individual error handling
      const runReportSafe = async (query: GoogleAnalyticsRequestBody) => {
        try {
          return await runReport(propertyId, query);
        } catch {
          return { rows: [] };
        }
      };

      const [
        topPagesResponse,
        trafficSourcesResponse,
        deviceCategoriesResponse,
        geographicResponse,
        eventsResponse,
        hourlyResponse,
        landingPagesResponse,
        exitPagesResponse
      ] = await Promise.all([
        // Top Pages with basic metrics
        runReportSafe({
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
        }),
        // Traffic Sources (simplified)
        runReportSafe({
          dateRanges: [{ startDate: currentPeriod.startDate, endDate: currentPeriod.endDate }],
          dimensions: [
            { name: 'sessionDefaultChannelGrouping' }
          ],
          metrics: [
            { name: 'sessions' },
            { name: 'totalUsers' },
            { name: 'screenPageViews' },
            { name: 'bounceRate' },
            { name: 'averageSessionDuration' },
            { name: 'newUsers' }
          ],
          orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
          limit: 20
        }),
        // Device Categories (simplified)
        runReportSafe({
          dateRanges: [{ startDate: currentPeriod.startDate, endDate: currentPeriod.endDate }],
          dimensions: [
            { name: 'deviceCategory' }
          ],
          metrics: [
            { name: 'sessions' },
            { name: 'totalUsers' },
            { name: 'screenPageViews' },
            { name: 'bounceRate' },
            { name: 'averageSessionDuration' }
          ],
          orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
          limit: 50
        }),
        // Geographic data (simplified)
        runReportSafe({
          dateRanges: [{ startDate: currentPeriod.startDate, endDate: currentPeriod.endDate }],
          dimensions: [
            { name: 'country' }
          ],
          metrics: [
            { name: 'sessions' },
            { name: 'totalUsers' },
            { name: 'screenPageViews' },
            { name: 'bounceRate' }
          ],
          orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
          limit: 50
        }),
        // Events data
        runReportSafe({
          dateRanges: [{ startDate: currentPeriod.startDate, endDate: currentPeriod.endDate }],
          dimensions: [
            { name: 'eventName' }
          ],
          metrics: [
            { name: 'eventCount' },
            { name: 'totalUsers' },
            { name: 'eventValue' }
          ],
          orderBys: [{ metric: { metricName: 'eventCount' }, desc: true }],
          limit: 20
        }),
        // Hourly traffic pattern
        runReportSafe({
          dateRanges: [{ startDate: currentPeriod.startDate, endDate: currentPeriod.endDate }],
          dimensions: [
            { name: 'hour' }
          ],
          metrics: [
            { name: 'sessions' },
            { name: 'totalUsers' },
            { name: 'screenPageViews' }
          ],
          orderBys: [{ dimension: { dimensionName: 'hour' } }],
          limit: 24
        }),
        // Landing pages (simplified)
        runReportSafe({
          dateRanges: [{ startDate: currentPeriod.startDate, endDate: currentPeriod.endDate }],
          dimensions: [
            { name: 'landingPage' }
          ],
          metrics: [
            { name: 'sessions' },
            { name: 'totalUsers' },
            { name: 'bounceRate' },
            { name: 'averageSessionDuration' }
          ],
          orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
          limit: 20
        }),
        // Exit pages
        runReportSafe({
          dateRanges: [{ startDate: currentPeriod.startDate, endDate: currentPeriod.endDate }],
          dimensions: [
            { name: 'exitPage' }
          ],
          metrics: [
            { name: 'exits' },
            { name: 'exitRate' },
            { name: 'screenPageViews' }
          ],
          orderBys: [{ metric: { metricName: 'exits' }, desc: true }],
          limit: 20
        })
      ]);

      // Helper to safely determine change type
      const getChangeType = (change: string, lowerIsBetter = false) => {
        const changeValue = parseFloat(change);
        if (isNaN(changeValue)) return 'positive';
        if (lowerIsBetter) {
          return changeValue <= 0 ? 'positive' : 'negative';
        }
        return changeValue >= 0 ? 'positive' : 'negative';
      };

      const analyticsData = {
        overview: {
          totalUsers: {
            value: formatNumber(totalUsers),
            change: calculateChange(totalUsers, totalUsersPrev),
            changeType: getChangeType(calculateChange(totalUsers, totalUsersPrev))
          },
          sessions: {
            value: formatNumber(sessions),
            change: calculateChange(sessions, sessionsPrev),
            changeType: getChangeType(calculateChange(sessions, sessionsPrev))
          },
          pageViews: {
            value: formatNumber(pageViews),
            change: calculateChange(pageViews, pageViewsPrev),
            changeType: getChangeType(calculateChange(pageViews, pageViewsPrev))
          },
          bounceRate: {
            value: `${bounceRate.toFixed(1)}%`,
            change: calculateChange(bounceRate, bounceRatePrev),
            changeType: getChangeType(calculateChange(bounceRate, bounceRatePrev), true) // Lower is better
          },
          avgSessionDuration: {
            value: formatDuration(avgSessionDuration),
            change: calculateChange(avgSessionDuration, avgSessionDurationPrev),
            changeType: getChangeType(calculateChange(avgSessionDuration, avgSessionDurationPrev))
          },
          newUsers: {
            value: formatNumber(newUsers),
            change: calculateChange(newUsers, newUsersPrev),
            changeType: getChangeType(calculateChange(newUsers, newUsersPrev))
          },
          engagedSessions: {
            value: formatNumber(engagedSessions),
            change: calculateChange(engagedSessions, engagedSessionsPrev),
            changeType: getChangeType(calculateChange(engagedSessions, engagedSessionsPrev))
          },
          engagementRate: {
            value: `${engagementRate.toFixed(1)}%`,
            change: calculateChange(engagementRate, engagementRatePrev),
            changeType: getChangeType(calculateChange(engagementRate, engagementRatePrev))
          },
          avgEngagedSessionDuration: {
            value: formatDuration(avgEngagedSessionDuration),
            change: calculateChange(avgEngagedSessionDuration, avgEngagedSessionDurationPrev),
            changeType: getChangeType(calculateChange(avgEngagedSessionDuration, avgEngagedSessionDurationPrev))
          },
          totalRevenue: {
            value: `$${totalRevenue.toFixed(2)}`,
            change: calculateChange(totalRevenue, totalRevenuePrev),
            changeType: getChangeType(calculateChange(totalRevenue, totalRevenuePrev))
          },
          transactions: {
            value: formatNumber(transactions),
            change: calculateChange(transactions, transactionsPrev),
            changeType: getChangeType(calculateChange(transactions, transactionsPrev))
          },
          eventCount: {
            value: formatNumber(eventCount),
            change: calculateChange(eventCount, eventCountPrev),
            changeType: getChangeType(calculateChange(eventCount, eventCountPrev))
          },
          conversions: {
            value: formatNumber(conversions),
            change: calculateChange(conversions, conversionsPrev),
            changeType: getChangeType(calculateChange(conversions, conversionsPrev))
          }
        },
        topPages: (topPagesResponse.rows || [])
          .filter((row: GoogleAnalyticsRow) => {
            const path = row.dimensionValues?.[0]?.value || '';
            // Filter out admin pages and invalid paths
            return path && !path.startsWith('/admin') && !path.startsWith('/_next');
          })
          .map((row: GoogleAnalyticsRow) => ({
            path: row.dimensionValues?.[0]?.value || '',
            title: row.dimensionValues?.[1]?.value || 'Untitled Page',
            entranceRate: 0, // Not available in simplified query
            exitRate: 0, // Not available in simplified query
            views: safeParseInt(row.metricValues?.[0]?.value || '0'),
            users: safeParseInt(row.metricValues?.[1]?.value || '0'),
            avgSessionDuration: safeParseFloat(row.metricValues?.[2]?.value || '0'),
            bounceRate: safeParseFloat(row.metricValues?.[3]?.value || '0') * 100,
            engagedSessions: 0, // Not available in simplified query
            eventCount: 0 // Not available in simplified query
          }))
          .filter((page: { views: number }) => page.views > 0), // Only include pages with views
        trafficSources: (trafficSourcesResponse.rows || [])
          .map((row: GoogleAnalyticsRow) => ({
            channelGrouping: row.dimensionValues?.[0]?.value || 'Unknown',
            medium: '', // Not available in simplified query
            source: '', // Not available in simplified query
            sessions: safeParseInt(row.metricValues?.[0]?.value || '0'),
            users: safeParseInt(row.metricValues?.[1]?.value || '0'),
            pageViews: safeParseInt(row.metricValues?.[2]?.value || '0'),
            bounceRate: safeParseFloat(row.metricValues?.[3]?.value || '0') * 100,
            avgSessionDuration: safeParseFloat(row.metricValues?.[4]?.value || '0'),
            newUsers: safeParseInt(row.metricValues?.[5]?.value || '0'),
            engagedSessions: 0 // Not available in simplified query
          }))
          .filter((source: { sessions: number }) => source.sessions > 0), // Only include sources with sessions
        deviceCategories: (deviceCategoriesResponse.rows || [])
          .map((row: GoogleAnalyticsRow) => ({
            device: row.dimensionValues?.[0]?.value || 'Unknown',
            operatingSystem: '', // Not available in simplified query
            browser: '', // Not available in simplified query
            sessions: safeParseInt(row.metricValues?.[0]?.value || '0'),
            users: safeParseInt(row.metricValues?.[1]?.value || '0'),
            pageViews: safeParseInt(row.metricValues?.[2]?.value || '0'),
            bounceRate: safeParseFloat(row.metricValues?.[3]?.value || '0') * 100,
            avgSessionDuration: safeParseFloat(row.metricValues?.[4]?.value || '0')
          }))
          .filter((device: { sessions: number }) => device.sessions > 0), // Only include devices with sessions
        geographic: (geographicResponse.rows || [])
          .map((row: GoogleAnalyticsRow) => ({
            country: row.dimensionValues?.[0]?.value || 'Unknown',
            region: '', // Not available in simplified query
            city: '', // Not available in simplified query
            sessions: safeParseInt(row.metricValues?.[0]?.value || '0'),
            users: safeParseInt(row.metricValues?.[1]?.value || '0'),
            pageViews: safeParseInt(row.metricValues?.[2]?.value || '0'),
            bounceRate: safeParseFloat(row.metricValues?.[3]?.value || '0') * 100
          }))
          .filter((location: { sessions: number; country: string }) => location.sessions > 0 && location.country !== '(not set)'), // Filter out invalid locations
        events: (eventsResponse.rows || [])
          .map((row: GoogleAnalyticsRow) => ({
            name: row.dimensionValues?.[0]?.value || 'Unknown Event',
            count: safeParseInt(row.metricValues?.[0]?.value || '0'),
            users: safeParseInt(row.metricValues?.[1]?.value || '0'),
            value: safeParseFloat(row.metricValues?.[2]?.value || '0')
          }))
          .filter((event: { count: number }) => event.count > 0), // Only include events with count
        hourly: (hourlyResponse.rows || []).map((row: GoogleAnalyticsRow) => ({
          hour: safeParseInt(row.dimensionValues?.[0]?.value || '0'),
          sessions: safeParseInt(row.metricValues?.[0]?.value || '0'),
          users: safeParseInt(row.metricValues?.[1]?.value || '0'),
          pageViews: safeParseInt(row.metricValues?.[2]?.value || '0')
        })),
        landingPages: (landingPagesResponse.rows || []).map((row: GoogleAnalyticsRow) => ({
          page: row.dimensionValues?.[0]?.value || '',
          pageWithQuery: '', // Not available in simplified query
          sessions: safeParseInt(row.metricValues?.[0]?.value || '0'),
          users: safeParseInt(row.metricValues?.[1]?.value || '0'),
          bounceRate: safeParseFloat(row.metricValues?.[2]?.value || '0') * 100,
          avgSessionDuration: safeParseFloat(row.metricValues?.[3]?.value || '0')
        })),
        exitPages: (exitPagesResponse.rows || []).map((row: GoogleAnalyticsRow) => ({
          page: row.dimensionValues?.[0]?.value || '',
          exits: safeParseInt(row.metricValues?.[0]?.value || '0'),
          exitRate: safeParseFloat(row.metricValues?.[1]?.value || '0') * 100,
          pageViews: safeParseInt(row.metricValues?.[2]?.value || '0')
        })),
        realTime: realTimeData || [],
        dateRange: {
          current: currentPeriod,
          previous: previousPeriod
        }
      };


      return NextResponse.json({
        success: true,
        data: analyticsData,
        configured: true
      });

    } catch (analyticsError) {
      console.error('Google Analytics API error:', analyticsError);
      return NextResponse.json({
        success: false,
        error: 'Failed to fetch analytics data',
        message: 'Unable to connect to Google Analytics. Please check your credentials.',
        configured: true
      }, { status: 500 });
    }

  } catch (error) {
    console.error('Analytics API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
