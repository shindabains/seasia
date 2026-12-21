import { authOptions } from '@/lib/auth/config'
import { getDatabase } from '@/lib/db/connection'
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
        { error: 'Unauthorized. Only Admin and Editor users can view contact forms.' },
        { status: 403 }
      )
    }

    const db = await getDatabase()

    // Get query parameters
    const { searchParams } = new URL(request.url)
    const table = searchParams.get('table') || 'main_contact_submissions' // 'main_contact_submissions' or 'footer_contact_submissions'
    const search = searchParams.get('search') || ''
    const status = searchParams.get('status') || ''
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '100')

    // Validate table name
    if (table !== 'main_contact_submissions' && table !== 'footer_contact_submissions') {
      return NextResponse.json(
        { error: 'Invalid table name. Must be main_contact_submissions or footer_contact_submissions' },
        { status: 400 }
      )
    }

    // Build query filter
    const query: Record<string, unknown> = {}

    // Status filter
    if (status && status !== 'All') {
      query.status = status
    }

    // Search filter (name, email, or message)
    if (search) {
      query.$or = [
        { firstName: { $regex: search, $options: 'i' } },
        { lastName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { message: { $regex: search, $options: 'i' } }
      ]
    }

    // Get total count for pagination
    const total = await db.collection(table).countDocuments(query)

    // Get contacts with pagination
    const contacts = await db.collection(table)
      .find(query)
      .sort({ createdAt: -1 }) // Sort by newest first
      .skip((page - 1) * limit)
      .limit(limit)
      .toArray()

    // Format contacts for frontend
    const formattedContacts = contacts.map(contact => ({
      id: contact._id.toString(),
      firstName: contact.firstName || '',
      lastName: contact.lastName || '',
      email: contact.email || '',
      phone: contact.phone || '',
      message: contact.message || '',
      website: contact.website || '',
      services: contact.services || '',
      nda: contact.nda || false,
      files: contact.files || [],
      status: contact.status || 'new',
      source: contact.source || 'contact_form',
      sourcePage: (contact as { sourcePage?: string }).sourcePage || undefined,
      sourceType: (contact as { sourceType?: string }).sourceType || undefined,
      sourceSlug: (contact as { sourceSlug?: string }).sourceSlug || undefined,
      createdAt: contact.createdAt ? new Date(contact.createdAt).toISOString() : new Date().toISOString(),
      updatedAt: contact.updatedAt ? new Date(contact.updatedAt).toISOString() : new Date().toISOString(),
    }))

    return NextResponse.json({
      success: true,
      contacts: formattedContacts,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })

  } catch (error) {
    console.error('Error fetching contacts:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

