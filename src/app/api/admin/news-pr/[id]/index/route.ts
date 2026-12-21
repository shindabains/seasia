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
      return NextResponse.json({ error: 'Invalid news & PR id' }, { status: 400 })
    }

    const body = await request.json().catch(() => ({})) as { indexed?: boolean }
    if (typeof body.indexed !== 'boolean') {
      return NextResponse.json({ error: 'indexed boolean is required' }, { status: 400 })
    }

    const db = await getDatabase()
    const newsArticlesCollection = db.collection<BlogPost>('news_articles')
    const pressReleaseArticlesCollection = db.collection<BlogPost>('press_release_articles')

    const filter: Record<string, unknown> = { _id: new ObjectId(id) }

    // Load the document from either collection so we can check status and permissions
    const [newsDoc, prDoc] = await Promise.all([
      newsArticlesCollection.findOne(filter),
      pressReleaseArticlesCollection.findOne(filter)
    ])

    const doc = newsDoc || prDoc

    if (!doc) {
      return NextResponse.json({ error: 'News & PR not found' }, { status: 404 })
    }

    const userRole = session.user?.role
    const isAdmin = userRole === 'Admin'
    const isEditor = userRole === 'Editor'

    // Admins can always toggle indexing
    // Editors can toggle indexing only for published News/PR items
    if (!isAdmin) {
      if (!isEditor) {
        return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
      }

      const isPublished = (doc as BlogPost).status === 'Published'

      if (!isPublished) {
        return NextResponse.json(
          { error: 'Editors can only toggle indexing for published News & PR items' },
          { status: 403 }
        )
      }
    }

    const update = { $set: { indexed: body.indexed, updatedAt: new Date(), lastModified: new Date() } }

    // Try both collections
    // Update in the correct collection only
    if (newsDoc) {
      await newsArticlesCollection.updateOne(filter, update)
    } else if (prDoc) {
      await pressReleaseArticlesCollection.updateOne(filter, update)
    }

    return NextResponse.json({ message: 'Index status updated', indexed: body.indexed })
  } catch (error) {
    console.error('Error toggling news-pr index:', error)
    return NextResponse.json({ error: 'Failed to update index status' }, { status: 500 })
  }
}

