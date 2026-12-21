import { getDatabase } from '@/lib/db/connection';
import { AuditLog } from '@/lib/db/models';
import { NextRequest, NextResponse } from 'next/server';

interface AuditLogQuery {
  action?: AuditLog['action'];
  resourceType?: AuditLog['resourceType'];
  status?: AuditLog['status'];
  userId?: string;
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

    // Get query parameters
    const search = searchParams.get('search') || '';
    const action = searchParams.get('action') || '';
    const resourceType = searchParams.get('resourceType') || '';
    const status = searchParams.get('status') || '';
    const userId = searchParams.get('userId') || '';
    const startDate = searchParams.get('startDate') || '';
    const endDate = searchParams.get('endDate') || '';
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');

    // Build MongoDB query
    const query: AuditLogQuery = {};

    if (action) {
      query.action = action as AuditLog['action'];
    }

    if (resourceType) {
      query.resourceType = resourceType as AuditLog['resourceType'];
    }

    if (status) {
      query.status = status as AuditLog['status'];
    }

    if (userId) {
      query.userId = userId;
    }

    if (startDate || endDate) {
      query.timestamp = {};
      if (startDate) {
        query.timestamp.$gte = new Date(startDate);
      }
      if (endDate) {
        query.timestamp.$lte = new Date(endDate);
      }
    }

    if (search) {
      query.$or = [
        { userName: { $regex: search, $options: 'i' } },
        { resourceName: { $regex: search, $options: 'i' } },
        { details: { $regex: search, $options: 'i' } },
        { action: { $regex: search, $options: 'i' } }
      ];
    }

    // Get total count for pagination
    const total = await collection.countDocuments(query);

    // Get paginated results, sorted by timestamp descending
    const logs = await collection
      .find(query)
      .sort({ timestamp: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .toArray();

    // Convert MongoDB _id to id for frontend compatibility
    const logsWithId = logs.map(log => ({
      ...log,
      id: log._id.toString(),
      _id: undefined
    }));

    return NextResponse.json({
      logs: logsWithId,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasNext: page * limit < total,
        hasPrev: page > 1
      }
    });
  } catch (error) {
    console.error('Audit logs error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const db = await getDatabase();
    const collection = db.collection<AuditLog>('audit_logs');

    const body = await request.json();

    // Create the audit log document
    const auditLog: Omit<AuditLog, '_id'> = {
      ...body,
      timestamp: new Date(body.timestamp || Date.now())
    };

    // Insert into database
    const result = await collection.insertOne(auditLog);

    return NextResponse.json({
      success: true,
      log: {
        ...auditLog,
        id: result.insertedId.toString(),
        _id: undefined
      }
    });
  } catch (error) {
    console.error('Create audit log error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
