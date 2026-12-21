import { getDatabase } from '@/lib/db/connection';
import { DailyWorkRecord } from '@/lib/db/models';
import { NextRequest } from 'next/server';

export type ModuleType = 'blog' | 'news' | 'thought' | 'faq' | 'media';
export type ActionType = 'create' | 'update' | 'delete' | 'publish' | 'draft' | 'unpublish';

interface LogWorkRecordParams {
  userId: string;
  userName: string;
  userEmail: string;
  moduleType: ModuleType;
  actionType: ActionType;
  objectId: string;
  objectTitle: string;
  objectSlug?: string;
  actionDetails: string;
  metadata?: {
    fieldsChanged?: string[];
    previousValues?: Record<string, unknown>;
    newValues?: Record<string, unknown>;
    status?: string;
  };
  request?: NextRequest; // Optional request object to extract IP and user agent
}

/**
 * Logs a work record to the daily_work_record collection
 * This is an append-only operation - records cannot be deleted
 */
export async function logWorkRecord(params: LogWorkRecordParams): Promise<void> {
  try {
    const db = await getDatabase();
    const workRecordsCollection = db.collection<DailyWorkRecord>('daily_work_record');

    // Extract IP address and user agent from request if available
    let ipAddress: string | undefined;
    let userAgent: string | undefined;

    if (params.request) {
      // Try to get IP from various headers (for proxies/load balancers)
      ipAddress =
        params.request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
        params.request.headers.get('x-real-ip') ||
        params.request.headers.get('cf-connecting-ip') ||
        undefined;

      userAgent = params.request.headers.get('user-agent') || undefined;
    }

    // Get timezone (default to UTC if not available)
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';

    const now = new Date();

    const workRecord: Omit<DailyWorkRecord, '_id'> = {
      userId: params.userId,
      userName: params.userName,
      userEmail: params.userEmail,
      moduleType: params.moduleType,
      actionType: params.actionType,
      objectId: params.objectId,
      objectTitle: params.objectTitle,
      ...(params.objectSlug && { objectSlug: params.objectSlug }),
      actionDetails: params.actionDetails,
      ...(params.metadata && { metadata: params.metadata }),
      ...(ipAddress && { ipAddress }),
      ...(userAgent && { userAgent }),
      timezone,
      timestamp: now,
      createdAt: now,
    };

    await workRecordsCollection.insertOne(workRecord);
  } catch (error) {
    // Log error but don't throw - we don't want to break the main operation
    // if work record logging fails
    console.error('Failed to log work record:', error);
  }
}

/**
 * Helper function to create action details summary from changes
 */
export function createActionDetails(
  actionType: ActionType,
  objectTitle: string,
  moduleType: ModuleType,
  fieldsChanged?: string[],
  statusChange?: string
): string {
  const moduleName = {
    blog: 'Blog',
    news: 'News-PR',
    thought: 'Thought & Leadership',
    faq: 'FAQ',
    media: 'Media',
  }[moduleType];

  let details = `${actionType.charAt(0).toUpperCase() + actionType.slice(1)}d ${moduleName}: "${objectTitle}"`;

  if (statusChange) {
    details += ` (Status: ${statusChange})`;
  }

  if (fieldsChanged && fieldsChanged.length > 0) {
    details += `. Fields changed: ${fieldsChanged.join(', ')}`;
  }

  return details;
}

/**
 * Helper to extract changed fields from previous and new values
 */
export function extractChangedFields(
  previous: Record<string, unknown>,
  current: Record<string, unknown>
): string[] {
  const changed: string[] = [];
  const allKeys = new Set([...Object.keys(previous), ...Object.keys(current)]);

  for (const key of allKeys) {
    const prevVal = JSON.stringify(previous[key]);
    const currVal = JSON.stringify(current[key]);
    if (prevVal !== currVal) {
      changed.push(key);
    }
  }

  return changed;
}
















































