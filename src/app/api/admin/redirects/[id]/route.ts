import { getDatabase } from '@/lib/db/connection'
import { BlogRedirect } from '@/lib/db/models'
import { ObjectId } from 'mongodb'
import { NextRequest, NextResponse } from 'next/server'

// Normalize URL to extract pathname (handles both full URLs and paths)
function normalizeUrl(url: string): string {
  if (!url) return ''
  const trimmed = url.trim()
  // If it's already a path starting with /, return as is
  if (trimmed.startsWith('/')) return trimmed
  // If it's a full URL, extract the pathname
  try {
    const urlObj = new URL(trimmed)
    return urlObj.pathname
  } catch {
    // If URL parsing fails, assume it's a path and add / if missing
    return trimmed.startsWith('/') ? trimmed : `/${trimmed}`
  }
}

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const db = await getDatabase()
    const collection = db.collection<BlogRedirect>('pages_redirects')
    const item = await collection.findOne({ _id: new ObjectId(id) })
    if (!item) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json({ redirect: { ...item, _id: item._id?.toString() || '' } })
  } catch (error) {
    console.error('Error getting redirect:', error)
    return NextResponse.json({ error: 'Failed to get redirect' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const db = await getDatabase()
    const collection = db.collection<BlogRedirect>('pages_redirects')
    const body = await request.json() as Partial<BlogRedirect>

    const update: Partial<BlogRedirect> = { updatedAt: new Date() }
    if (body.sourceUrl !== undefined) update.sourceUrl = normalizeUrl(body.sourceUrl)
    if (body.destinationUrl !== undefined) update.destinationUrl = normalizeUrl(body.destinationUrl)
    if (body.type !== undefined) update.type = body.type
    if (body.isActive !== undefined) update.isActive = body.isActive
    if (body.notes !== undefined) update.notes = body.notes

    await collection.updateOne({ _id: new ObjectId(id) }, { $set: update })
    return NextResponse.json({ message: 'Redirect updated' })
  } catch (error) {
    console.error('Error updating redirect:', error)
    return NextResponse.json({ error: 'Failed to update redirect' }, { status: 500 })
  }
}

export async function DELETE(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const db = await getDatabase()
    const collection = db.collection<BlogRedirect>('pages_redirects')
    await collection.deleteOne({ _id: new ObjectId(id) })
    return NextResponse.json({ message: 'Redirect deleted' })
  } catch (error) {
    console.error('Error deleting redirect:', error)
    return NextResponse.json({ error: 'Failed to delete redirect' }, { status: 500 })
  }
}


