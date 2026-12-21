import { getDatabase } from '@/lib/db/connection';
import { AuditLog } from '@/lib/db/models';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(_request: NextRequest) {
  try {
    const db = await getDatabase();
    const collection = db.collection<AuditLog>('audit_logs');

    // Get current date and date from last month for comparison
    const now = new Date();
    const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);

    // Count all logs
    const total = await collection.countDocuments({});

    // Count by status
    const [success, failure, pending] = await Promise.all([
      collection.countDocuments({ status: 'SUCCESS' }),
      collection.countDocuments({ status: 'FAILURE' }),
      collection.countDocuments({ status: 'PENDING' })
    ]);

    // Count by action type
    const [create, edit, deleteCount, login] = await Promise.all([
      collection.countDocuments({ action: 'CREATE' }),
      collection.countDocuments({ action: 'EDIT' }),
      collection.countDocuments({ action: 'DELETE' }),
      collection.countDocuments({ action: 'LOGIN' })
    ]);

    // Count logs from this month
    const thisMonthCount = await collection.countDocuments({
      timestamp: { $gte: thisMonth }
    });

    // Count logs from last month
    const lastMonthCount = await collection.countDocuments({
      timestamp: { $gte: lastMonth, $lt: thisMonth }
    });

    return NextResponse.json({
      success: true,
      stats: {
        totalLogs: {
          value: String(total),
          change: '+0',
          changeType: 'positive' as const
        },
        successLogs: {
          value: String(success),
          change: '+0',
          changeType: 'positive' as const
        },
        failureLogs: {
          value: String(failure),
          change: '+0',
          changeType: 'positive' as const
        },
        pendingLogs: {
          value: String(pending),
          change: '+0',
          changeType: 'positive' as const
        },
        createActions: {
          value: String(create),
          change: '+0',
          changeType: 'positive' as const
        },
        editActions: {
          value: String(edit),
          change: '+0',
          changeType: 'positive' as const
        },
        deleteActions: {
          value: String(deleteCount),
          change: '+0',
          changeType: 'positive' as const
        },
        loginActions: {
          value: String(login),
          change: '+0',
          changeType: 'positive' as const
        },
        thisMonthLogs: {
          value: String(thisMonthCount),
          change: '+0',
          changeType: 'positive' as const
        },
        lastMonthLogs: {
          value: String(lastMonthCount),
          change: '+0',
          changeType: 'positive' as const
        }
      }
    });
  } catch (error) {
    console.error('Error fetching audit logs stats:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch statistics'
    }, { status: 500 });
  }
}



















































