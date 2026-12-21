import { authOptions } from '@/lib/auth/config'
import { getDatabase } from '@/lib/db/connection'
import { BlogPost } from '@/lib/db/models'
import { ObjectId } from 'mongodb'
import { getServerSession } from 'next-auth'
import { NextRequest, NextResponse } from 'next/server'

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params
    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Invalid thought leadership id' }, { status: 400 })
    }

    const body = await request.json().catch(() => ({})) as { indexed?: boolean }
    if (typeof body.indexed !== 'boolean') {
      return NextResponse.json({ error: 'indexed boolean is required' }, { status: 400 })
    }

    const db = await getDatabase()
    const thoughtLeadershipArticlesCollection = db.collection<BlogPost>('thought_leadership_articles')

    // Fetch current document to check status and enforce role-based rules
    const tlFilter: Record<string, unknown> = { _id: new ObjectId(id) }
    const thoughtLeadership = await thoughtLeadershipArticlesCollection.findOne(tlFilter)

    if (!thoughtLeadership) {
      return NextResponse.json({ error: 'Thought Leadership not found' }, { status: 404 })
    }

    const userRole = session.user?.role
    const isAdmin = userRole === 'Admin'
    const isEditor = userRole === 'Editor'

    // Admins can always toggle indexing.
    // Editors can toggle indexing for published thought-leadership posts
    // (once published, it's considered approved).
    if (!isAdmin) {
      if (!isEditor) {
        return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
      }

      const isPublished = thoughtLeadership.status === 'Published'

      if (!isPublished) {
        return NextResponse.json(
          { error: 'Editors can only toggle indexing for published thought leadership posts' },
          { status: 403 }
        )
      }
    }

    // Use a broadly-typed filter to avoid TS conflict between string and ObjectId
    const filter: Record<string, unknown> = { _id: new ObjectId(id) }
    const update = { $set: { indexed: body.indexed, updatedAt: new Date(), lastModified: new Date() } }
    const result = await thoughtLeadershipArticlesCollection.updateOne(filter, update)

    if (result.matchedCount === 0) {
      return NextResponse.json({ error: 'Thought Leadership not found' }, { status: 404 })
    }

    return NextResponse.json({ message: 'Index status updated', indexed: body.indexed })
  } catch (error) {
    console.error('Error toggling thought leadership index:', error)
    return NextResponse.json({ error: 'Failed to update index status' }, { status: 500 })
  }
}

