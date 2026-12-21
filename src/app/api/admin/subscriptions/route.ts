import { authOptions } from '@/lib/auth/config'
import { getDatabase } from '@/lib/db/connection'
import { SubscribeFormData } from '@/lib/db/models'
import { getServerSession } from 'next-auth'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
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
        { error: 'Unauthorized. Only Admin and Editor users can view subscriptions.' },
        { status: 403 }
      )
    }

    const db = await getDatabase()

    // Get query parameters
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search') || ''
    const source = searchParams.get('source') || ''
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '100')

    // Build query filter
    const query: Record<string, unknown> = {}

    // Search filter (name or email)
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ]
    }

    // Source filter
    if (source && source !== 'All') {
      query.sourceType = source
    }

    // Get total count for pagination
    const total = await db.collection<SubscribeFormData>('SubscribeUs_Form').countDocuments(query)

    // Get subscriptions with pagination
    const subscriptions = await db.collection<SubscribeFormData>('SubscribeUs_Form')
      .find(query)
      .sort({ createdAt: -1 }) // Sort by newest first
      .skip((page - 1) * limit)
      .limit(limit)
      .toArray()

    // Format subscriptions for frontend
    const formattedSubscriptions = subscriptions.map(subscription => ({
      id: subscription._id?.toString() || '',
      name: subscription.name || '',
      email: subscription.email || '',
      createdAt: subscription.createdAt ? new Date(subscription.createdAt).toISOString() : new Date().toISOString(),
      updatedAt: subscription.updatedAt ? new Date(subscription.updatedAt).toISOString() : new Date().toISOString(),
      // Add source information
      sourcePage: subscription.sourcePage || '',
      sourceType: subscription.sourceType || null,
    }))

    return NextResponse.json({
      success: true,
      subscriptions: formattedSubscriptions,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })

  } catch (error) {
    console.error('Error fetching subscriptions:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}