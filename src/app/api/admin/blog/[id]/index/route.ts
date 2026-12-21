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
      return NextResponse.json({ error: 'Invalid blog id' }, { status: 400 })
    }

    const body = await request.json().catch(() => ({})) as { indexed?: boolean }
    if (typeof body.indexed !== 'boolean') {
      return NextResponse.json({ error: 'indexed boolean is required' }, { status: 400 })
    }

    const db = await getDatabase()
    const blogs = db.collection<BlogPost>('blogs')

    // Get the blog to check its status and approval
    const blogFilter: Record<string, unknown> = { _id: new ObjectId(id) }
    const blog = await blogs.findOne(blogFilter)

    if (!blog) {
      return NextResponse.json({ error: 'Blog not found' }, { status: 404 })
    }

    const userRole = session.user?.role
    const isAdmin = userRole === 'Admin'
    const isEditor = userRole === 'Editor'

    // Admins can always toggle indexing
    // Editors can toggle indexing for all published posts (published = already approved)
    if (!isAdmin) {
      if (!isEditor) {
        return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
      }

      // For editors, only allow toggling index for published posts
      // If a post is published, it's considered approved (otherwise it wouldn't be published)
      const isPublished = blog.status === 'Published'

      if (!isPublished) {
        return NextResponse.json(
          { error: 'Editors can only toggle indexing for published posts' },
          { status: 403 }
        )
      }
    }

    // Use a broadly-typed filter to avoid TS conflict between string and ObjectId
    const filter: Record<string, unknown> = { _id: new ObjectId(id) }
    const update = { $set: { indexed: body.indexed, updatedAt: new Date(), lastModified: new Date() } }
    const result = await blogs.updateOne(filter, update)

    if (result.matchedCount === 0) {
      return NextResponse.json({ error: 'Blog not found' }, { status: 404 })
    }

    return NextResponse.json({ message: 'Index status updated', indexed: body.indexed })
  } catch (error) {
    console.error('Error toggling blog index:', error)
    return NextResponse.json({ error: 'Failed to update index status' }, { status: 500 })
  }
}


