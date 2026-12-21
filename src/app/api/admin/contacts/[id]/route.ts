import { authOptions } from '@/lib/auth/config'
import { getDatabase } from '@/lib/db/connection'
import { getServerSession } from 'next-auth'
import { NextRequest, NextResponse } from 'next/server'
import { ObjectId } from 'mongodb'

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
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
        { error: 'Unauthorized. Only Admin and Editor users can update contact forms.' },
        { status: 403 }
      )
    }

    const { id } = await params
    const { status, table } = await request.json()

    // Validate ObjectId
    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: 'Invalid contact ID' },
        { status: 400 }
      )
    }

    // Validate table name
    if (table !== 'main_contact_submissions' && table !== 'footer_contact_submissions') {
      return NextResponse.json(
        { error: 'Invalid table name. Must be main_contact_submissions or footer_contact_submissions' },
        { status: 400 }
      )
    }

    // Validate status
    const validStatuses = ['new', 'in_progress', 'completed', 'archived']
    if (status && !validStatuses.includes(status)) {
      return NextResponse.json(
        { error: `Invalid status. Must be one of: ${validStatuses.join(', ')}` },
        { status: 400 }
      )
    }

    const db = await getDatabase()

    // Check if contact exists
    const contact = await db.collection(table).findOne({ _id: new ObjectId(id) })
    if (!contact) {
      return NextResponse.json(
        { error: 'Contact not found' },
        { status: 404 }
      )
    }

    // Build update data
    const updateData: Record<string, unknown> = {
      updatedAt: new Date()
    }

    if (status) {
      updateData.status = status
    }

    // Update contact
    const result = await db.collection(table).updateOne(
      { _id: new ObjectId(id) },
      { $set: updateData }
    )

    if (result.matchedCount === 0) {
      return NextResponse.json(
        { error: 'Contact not found' },
        { status: 404 }
      )
    }

    // Fetch updated contact
    const updatedContact = await db.collection(table).findOne({ _id: new ObjectId(id) })

    return NextResponse.json({
      success: true,
      message: 'Contact updated successfully',
      contact: {
        id: updatedContact!._id.toString(),
        firstName: updatedContact!.firstName || '',
        lastName: updatedContact!.lastName || '',
        email: updatedContact!.email || '',
        phone: updatedContact!.phone || '',
        message: updatedContact!.message || '',
        website: updatedContact!.website || '',
        services: updatedContact!.services || '',
        nda: updatedContact!.nda || false,
        files: updatedContact!.files || [],
        status: updatedContact!.status || 'new',
        source: updatedContact!.source || 'contact_form',
        sourcePage: (updatedContact as { sourcePage?: string }).sourcePage || undefined,
        sourceType: (updatedContact as { sourceType?: string }).sourceType || undefined,
        sourceSlug: (updatedContact as { sourceSlug?: string }).sourceSlug || undefined,
        createdAt: updatedContact!.createdAt ? new Date(updatedContact!.createdAt).toISOString() : new Date().toISOString(),
        updatedAt: updatedContact!.updatedAt ? new Date(updatedContact!.updatedAt).toISOString() : new Date().toISOString(),
      }
    })

  } catch (error) {
    console.error('Error updating contact:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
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

    const { id } = await params
    const { searchParams } = new URL(request.url)
    const table = searchParams.get('table')

    // Validate ObjectId
    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: 'Invalid contact ID' },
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

    const db = await getDatabase()

    // Check if contact exists
    const contact = await db.collection(table).findOne({ _id: new ObjectId(id) })
    if (!contact) {
      return NextResponse.json(
        { error: 'Contact not found' },
        { status: 404 }
      )
    }

    // Delete contact
    const result = await db.collection(table).deleteOne({ _id: new ObjectId(id) })

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { error: 'Contact not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Contact deleted successfully'
    })

  } catch (error) {
    console.error('Error deleting contact:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

