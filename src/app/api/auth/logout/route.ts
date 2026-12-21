import { verifyRefreshToken } from '@/lib/auth/jwt'
import clientPromise from '@/lib/db/connection'
import type { AuditLog } from '@/lib/db/models'
import { ObjectId } from 'mongodb'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { refreshToken } = await request.json()

    if (!refreshToken) {
      return NextResponse.json(
        { error: 'Refresh token is required' },
        { status: 400 }
      )
    }

    // Verify refresh token
    const decoded = verifyRefreshToken(refreshToken)
    if (!decoded) {
      // Even if token is invalid, return success for security
      return NextResponse.json({ success: true })
    }

    // Connect to database
    const client = await clientPromise
    const db = client.db('8f8dd20c645f')

    // Get user info for audit log
    const user = await db.collection('users').findOne({ _id: new ObjectId(decoded.userId) })

    // Clear refresh token from user
    await db.collection('users').updateOne(
      { _id: new ObjectId(decoded.userId) },
      {
        $set: {
          refreshToken: null,
          updatedAt: new Date()
        }
      }
    )

    // Create audit log for logout
    if (user) {
      try {
        const auditLog: Omit<AuditLog, '_id'> = {
          userId: user._id.toString(),
          userName: user.name || 'Unknown User',
          userEmail: user.email || 'unknown@example.com',
          action: 'LOGOUT',
          resourceType: 'SYSTEM',
          resourceId: 'auth',
          resourceName: 'Admin Panel',
          details: `User ${user.name} logged out successfully`,
          ipAddress: request.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
            request.headers.get('x-real-ip') ||
            '127.0.0.1',
          userAgent: request.headers.get('user-agent') || 'Unknown',
          status: 'SUCCESS',
          timestamp: new Date()
        };
        await db.collection<AuditLog>('audit_logs').insertOne(auditLog);
      } catch (auditError) {
        // Don't fail logout if audit log fails
        console.error('Failed to create logout audit log:', auditError);
      }
    }

    return NextResponse.json({ success: true })

  } catch (error) {
    console.error('Logout error:', error)
    // Return success even on error for security
    return NextResponse.json({ success: true })
  }
}
