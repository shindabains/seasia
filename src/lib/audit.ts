export interface AuditLogData {
  userId: string;
  userName: string;
  userEmail: string;
  action: 'CREATE' | 'EDIT' | 'DELETE' | 'LOGIN' | 'LOGOUT' | 'EXPORT' | 'IMPORT' | 'VIEW' | 'DOWNLOAD' | 'UPLOAD';
  resourceType: 'BLOG' | 'FAQ' | 'USER' | 'MEDIA' | 'SERVICE' | 'SEO' | 'SYSTEM' | 'PAGE' | 'FILE';
  resourceId: string;
  resourceName: string;
  details: string;
  ipAddress?: string;
  userAgent?: string;
  status: 'SUCCESS' | 'FAILURE' | 'PENDING';
  metadata?: Record<string, unknown>;
}

/**
 * Create an audit log entry
 * @param auditData - The audit log data
 * @returns Promise<boolean> - Success status
 */
export async function createAuditLog(auditData: AuditLogData): Promise<boolean> {
  try {
    // Get client IP and user agent if not provided
    const ipAddress = auditData.ipAddress || await getClientIP();
    const userAgent = auditData.userAgent || (typeof window !== 'undefined' ? window.navigator.userAgent : '');

    const logData = {
      ...auditData,
      ipAddress,
      userAgent,
      timestamp: new Date().toISOString()
    };

    // Send to audit logs API
    const response = await fetch('/api/admin/audit-logs', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(logData),
    });

    if (!response.ok) {
      console.warn('Failed to create audit log:', response.statusText);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error creating audit log:', error);
    return false;
  }
}

/**
 * Get client IP address (simplified - in production, you'd get this from your server)
 */
async function getClientIP(): Promise<string> {
  try {
    // In a real app, you'd get this from your server context
    // For now, we'll use a placeholder
    return '127.0.0.1';
  } catch {
    return 'unknown';
  }
}

/**
 * Helper functions for common audit log actions
 */
export const auditHelpers = {
  /**
   * Log a content creation action
   */
  logCreate: (
    userId: string,
    userName: string,
    userEmail: string,
    resourceType: AuditLogData['resourceType'],
    resourceId: string,
    resourceName: string,
    details: string,
    metadata?: Record<string, unknown>
  ) => {
    return createAuditLog({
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
    resourceType: AuditLogData['resourceType'],
    resourceId: string,
    resourceName: string,
    details: string,
    metadata?: Record<string, unknown>
  ) => {
    return createAuditLog({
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
    resourceType: AuditLogData['resourceType'],
    resourceId: string,
    resourceName: string,
    details: string,
    metadata?: Record<string, unknown>
  ) => {
    return createAuditLog({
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
    return createAuditLog({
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
   * Log a user logout action
   */
  logLogout: (
    userId: string,
    userName: string,
    userEmail: string,
    details: string,
    metadata?: Record<string, unknown>
  ) => {
    return createAuditLog({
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
    return createAuditLog({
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
    resourceType: AuditLogData['resourceType'],
    resourceId: string,
    resourceName: string,
    details: string,
    metadata?: Record<string, unknown>
  ) => {
    return createAuditLog({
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
  }
};
