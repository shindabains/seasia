import { getDatabase } from '@/lib/db/connection';
import { AuditLog } from '@/lib/db/models';
import { headers } from 'next/headers';

export interface AuditLogServerData {
  userId: string;
  userName: string;
  userEmail: string;
  action: 'CREATE' | 'EDIT' | 'DELETE' | 'LOGIN' | 'LOGOUT' | 'EXPORT' | 'IMPORT' | 'VIEW' | 'DOWNLOAD' | 'UPLOAD';
  resourceType: 'BLOG' | 'FAQ' | 'USER' | 'MEDIA' | 'SERVICE' | 'SEO' | 'SYSTEM' | 'PAGE' | 'FILE';
  resourceId: string;
  resourceName: string;
  details: string;
  status: 'SUCCESS' | 'FAILURE' | 'PENDING';
  metadata?: Record<string, unknown>;
}

/**
 * Create an audit log entry from server-side code
 * This version works in Next.js API routes and Server Components
 * @param auditData - The audit log data
 * @returns Promise<boolean> - Success status
 */
export async function createAuditLogServer(auditData: AuditLogServerData): Promise<boolean> {
  try {
    const db = await getDatabase();
    const collection = db.collection<AuditLog>('audit_logs');

    // Get IP and User Agent from headers
    const headersList = await headers();
    const ipAddress =
      headersList.get('x-forwarded-for')?.split(',')[0].trim() ||
      headersList.get('x-real-ip') ||
      headersList.get('cf-connecting-ip') || // Cloudflare
      '127.0.0.1';
    const userAgent = headersList.get('user-agent') || 'Unknown';

    const auditLog: Omit<AuditLog, '_id'> = {
      ...auditData,
      ipAddress,
      userAgent,
      timestamp: new Date()
    };

    await collection.insertOne(auditLog);
    return true;
  } catch (error) {
    console.error('Failed to create audit log:', error);
    return false;
  }
}

/**
 * Helper functions for common audit log actions (server-side)
 */
export const auditHelpersServer = {
  /**
   * Log a content creation action
   */
  logCreate: (
    userId: string,
    userName: string,
    userEmail: string,
    resourceType: AuditLogServerData['resourceType'],
    resourceId: string,
    resourceName: string,
    details: string,
    metadata?: Record<string, unknown>
  ) => {
    return createAuditLogServer({
      userId,
      userName,
      userEmail,
      action: 'CREATE',
      resourceType,
      resourceId,
      resourceName,
      details,
      status: 'SUCCESS',
      ...(metadata && { metadata })
    });
  },

  /**
   * Log a content edit action
   */
  logEdit: (
    userId: string,
    userName: string,
    userEmail: string,
    resourceType: AuditLogServerData['resourceType'],
    resourceId: string,
    resourceName: string,
    details: string,
    metadata?: Record<string, unknown>
  ) => {
    return createAuditLogServer({
      userId,
      userName,
      userEmail,
      action: 'EDIT',
      resourceType,
      resourceId,
      resourceName,
      details,
      status: 'SUCCESS',
      ...(metadata && { metadata })
    });
  },

  /**
   * Log a content deletion action
   */
  logDelete: (
    userId: string,
    userName: string,
    userEmail: string,
    resourceType: AuditLogServerData['resourceType'],
    resourceId: string,
    resourceName: string,
    details: string,
    metadata?: Record<string, unknown>
  ) => {
    return createAuditLogServer({
      userId,
      userName,
      userEmail,
      action: 'DELETE',
      resourceType,
      resourceId,
      resourceName,
      details,
      status: 'SUCCESS',
      ...(metadata && { metadata })
    });
  },

  /**
   * Log a user login action
   */
  logLogin: (
    userId: string,
    userName: string,
    userEmail: string,
    details: string,
    metadata?: Record<string, unknown>
  ) => {
    return createAuditLogServer({
      userId,
      userName,
      userEmail,
      action: 'LOGIN',
      resourceType: 'SYSTEM',
      resourceId: 'auth',
      resourceName: 'Admin Panel',
      details,
      status: 'SUCCESS',
      ...(metadata && { metadata })
    });
  },

  /**
   * Log a failed login action
   */
  logLoginFailure: (
    userEmail: string,
    details: string,
    metadata?: Record<string, unknown>
  ) => {
    return createAuditLogServer({
      userId: 'unknown',
      userName: 'Unknown User',
      userEmail,
      action: 'LOGIN',
      resourceType: 'SYSTEM',
      resourceId: 'auth',
      resourceName: 'Admin Panel',
      details,
      status: 'FAILURE',
      ...(metadata && { metadata })
    });
  },

  /**
   * Log a user logout action
   */
  logLogout: (
    userId: string,
    userName: string,
    userEmail: string,
    details: string,
    metadata?: Record<string, unknown>
  ) => {
    return createAuditLogServer({
      userId,
      userName,
      userEmail,
      action: 'LOGOUT',
      resourceType: 'SYSTEM',
      resourceId: 'auth',
      resourceName: 'Admin Panel',
      details,
      status: 'SUCCESS',
      ...(metadata && { metadata })
    });
  },

  /**
   * Log a file upload action
   */
  logUpload: (
    userId: string,
    userName: string,
    userEmail: string,
    resourceId: string,
    resourceName: string,
    details: string,
    metadata?: Record<string, unknown>
  ) => {
    return createAuditLogServer({
      userId,
      userName,
      userEmail,
      action: 'UPLOAD',
      resourceType: 'MEDIA',
      resourceId,
      resourceName,
      details,
      status: 'SUCCESS',
      ...(metadata && { metadata })
    });
  },

  /**
   * Log a file download/export action
   */
  logDownload: (
    userId: string,
    userName: string,
    userEmail: string,
    resourceType: AuditLogServerData['resourceType'],
    resourceId: string,
    resourceName: string,
    details: string,
    metadata?: Record<string, unknown>
  ) => {
    return createAuditLogServer({
      userId,
      userName,
      userEmail,
      action: 'DOWNLOAD',
      resourceType,
      resourceId,
      resourceName,
      details,
      status: 'SUCCESS',
      ...(metadata && { metadata })
    });
  },

  /**
   * Log an export action
   */
  logExport: (
    userId: string,
    userName: string,
    userEmail: string,
    resourceType: AuditLogServerData['resourceType'],
    resourceId: string,
    resourceName: string,
    details: string,
    metadata?: Record<string, unknown>
  ) => {
    return createAuditLogServer({
      userId,
      userName,
      userEmail,
      action: 'EXPORT',
      resourceType,
      resourceId,
      resourceName,
      details,
      status: 'SUCCESS',
      ...(metadata && { metadata })
    });
  },

  /**
   * Log a view action
   */
  logView: (
    userId: string,
    userName: string,
    userEmail: string,
    resourceType: AuditLogServerData['resourceType'],
    resourceId: string,
    resourceName: string,
    details: string,
    metadata?: Record<string, unknown>
  ) => {
    return createAuditLogServer({
      userId,
      userName,
      userEmail,
      action: 'VIEW',
      resourceType,
      resourceId,
      resourceName,
      details,
      status: 'SUCCESS',
      ...(metadata && { metadata })
    });
  },

  /**
   * Log a failed action
   */
  logFailure: (
    userId: string,
    userName: string,
    userEmail: string,
    action: AuditLogServerData['action'],
    resourceType: AuditLogServerData['resourceType'],
    resourceId: string,
    resourceName: string,
    details: string,
    metadata?: Record<string, unknown>
  ) => {
    return createAuditLogServer({
      userId,
      userName,
      userEmail,
      action,
      resourceType,
      resourceId,
      resourceName,
      details,
      status: 'FAILURE',
      ...(metadata && { metadata })
    });
  }
};

