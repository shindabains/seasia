import { authOptions } from '@/lib/auth/config'
import { getDatabase } from '@/lib/db/connection'
import { getServerSession } from 'next-auth'
import { NextRequest, NextResponse } from 'next/server'
import { ObjectId } from 'mongodb'

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    // Check if user is authenticated and is Admin
    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized. Please log in.' },
        { status: 401 }
      )
    }

    if (session.user.role !== 'Admin' && session.user.role !== 'Editor') {
      return NextResponse.json(
        { error: 'Unauthorized. Only Admin and Editor users can delete contact forms.' },
        { status: 403 }
      )
    }

    const { ids, table } = await request.json()

    // Validate inputs
    if (!Array.isArray(ids) || ids.length === 0) {
      return NextResponse.json(
        { error: 'Invalid or empty IDs array' },
        { status: 400 }
      )
    }

    // Validate table name
    if (!table || (table !== 'main_contact_submissions' && table !== 'footer_contact_submissions')) {
      return NextResponse.json(
        { error: 'Invalid table name. Must be main_contact_submissions or footer_contact_submissions' },
        { status: 400 }
      )
    }

    // Validate all ObjectIds
    const validIds = ids.filter((id: string) => ObjectId.isValid(id))
    if (validIds.length === 0) {
      return NextResponse.json(
        { error: 'No valid contact IDs provided' },
        { status: 400 }
      )
    }

    const db = await getDatabase()

    // Convert string IDs to ObjectIds
    const objectIds = validIds.map((id: string) => new ObjectId(id))

    // Delete contacts
    const result = await db.collection(table).deleteMany({
      _id: { $in: objectIds }
    })

    return NextResponse.json({
      success: true,
      message: `Successfully deleted ${result.deletedCount} contact(s)`,
      deletedCount: result.deletedCount
    })

  } catch (error) {
    console.error('Error bulk deleting contacts:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
































