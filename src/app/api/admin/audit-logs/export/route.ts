import { getDatabase } from '@/lib/db/connection';
import { AuditLog } from '@/lib/db/models';
import { NextRequest, NextResponse } from 'next/server';

interface AuditLogQuery {
  action?: AuditLog['action'];
  resourceType?: AuditLog['resourceType'];
  status?: AuditLog['status'];
  timestamp?: {
    $gte?: Date;
    $lte?: Date;
  };
  $or?: Array<{
    userName?: { $regex: string; $options: string };
    resourceName?: { $regex: string; $options: string };
    details?: { $regex: string; $options: string };
    action?: { $regex: string; $options: string };
  }>;
}

export async function GET(request: NextRequest) {
  try {
    const db = await getDatabase();
    const collection = db.collection<AuditLog>('audit_logs');

    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const action = searchParams.get('action') || '';
    const resourceType = searchParams.get('resourceType') || '';
    const status = searchParams.get('status') || '';
    const startDate = searchParams.get('startDate') || '';
    const endDate = searchParams.get('endDate') || '';

    // Build query (same as GET)
    const query: AuditLogQuery = {};

    if (action) query.action = action as AuditLog['action'];
    if (resourceType) query.resourceType = resourceType as AuditLog['resourceType'];
    if (status) query.status = status as AuditLog['status'];

    if (startDate || endDate) {
      query.timestamp = {};
      if (startDate) query.timestamp.$gte = new Date(startDate);
      if (endDate) query.timestamp.$lte = new Date(endDate);
    }

    if (search) {
      query.$or = [
        { userName: { $regex: search, $options: 'i' } },
        { resourceName: { $regex: search, $options: 'i' } },
        { details: { $regex: search, $options: 'i' } },
        { action: { $regex: search, $options: 'i' } }
      ];
    }

    // Get all matching logs for export (no pagination)
    const logs = await collection
      .find(query)
      .sort({ timestamp: -1 })
      .toArray();

    // Convert to CSV
    const csvHeaders = [
      'Timestamp',
      'User Name',
      'User Email',
      'Action',
      'Resource Type',
      'Resource Name',
      'Details',
      'Status',
      'IP Address'
    ];

    const csvRows = logs.map(log => [
      log.timestamp.toISOString(),
      log.userName,
      log.userEmail,
      log.action,
      log.resourceType,
      log.resourceName,
      `"${log.details.replace(/"/g, '""')}"`, // Escape quotes in CSV
      log.status,
      log.ipAddress
    ]);

    const csvContent = [csvHeaders, ...csvRows]
      .map(row => row.join(','))
      .join('\n');

    return new NextResponse(csvContent, {
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': `attachment; filename="audit-logs-${new Date().toISOString().split('T')[0]}.csv"`
      }
    });
  } catch (error) {
    console.error('Export audit logs error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
