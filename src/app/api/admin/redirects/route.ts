import { getDatabase } from '@/lib/db/connection'
import { BlogRedirect } from '@/lib/db/models'
import type { Sort } from 'mongodb'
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

export async function GET(request: NextRequest) {
  try {
    const db = await getDatabase()
    const collection = db.collection<BlogRedirect>('pages_redirects')

    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '12')
    const search = searchParams.get('search') || ''
    const status = searchParams.get('status') || 'all'
    const redirectType = searchParams.get('redirectType') || 'all' // 'all' | 'posts' | 'internal-pages'
    const sortBy = searchParams.get('sortBy') || 'updatedAt'
    const sortOrder = searchParams.get('sortOrder') || 'desc'

    const query: Record<string, unknown> = {}
    
    // Build base query conditions
    const conditions: Record<string, unknown>[] = []
    
    if (search) {
      conditions.push({
        $or: [
          { sourceUrl: { $regex: search, $options: 'i' } },
          { destinationUrl: { $regex: search, $options: 'i' } },
          { notes: { $regex: search, $options: 'i' } },
        ]
      })
    }
    
    if (status !== 'all') {
      query.isActive = status === 'active'
    }

    // Add redirect type filter to query if specified
    if (redirectType !== 'all') {
      if (redirectType === 'posts') {
        // Posts redirects: source or destination starts with /blog/, /news-pr/, or /thought-leadership/
        conditions.push({
          $or: [
            { sourceUrl: { $regex: '^(/blog/|/news-pr/|/thought-leadership/)', $options: 'i' } },
            { destinationUrl: { $regex: '^(/blog/|/news-pr/|/thought-leadership/)', $options: 'i' } }
          ]
        })
      } else if (redirectType === 'internal-pages') {
        // Internal pages redirects: NOT posts (neither source nor destination starts with post prefixes)
        conditions.push({
          $and: [
            { sourceUrl: { $not: { $regex: '^(/blog/|/news-pr/|/thought-leadership/)', $options: 'i' } } },
            { destinationUrl: { $not: { $regex: '^(/blog/|/news-pr/|/thought-leadership/)', $options: 'i' } } }
          ]
        })
      }
    }

    // Combine all conditions
    if (conditions.length === 1) {
      // If only one condition, merge it directly into query
      Object.assign(query, conditions[0])
    } else if (conditions.length > 1) {
      // Multiple conditions need $and
      query.$and = conditions
    }

    const sort: Sort = { [sortBy]: sortOrder === 'desc' ? -1 : 1 }
    const skip = (page - 1) * limit

    // Fetch items with pagination
    const [items, total] = await Promise.all([
      collection.find(query).sort(sort).skip(skip).limit(limit).toArray(),
      collection.countDocuments(query)
    ])

    const mapped = items.map(item => ({ ...item, _id: item._id?.toString() || '' }))
    return NextResponse.json({
      redirects: mapped,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) }
    })
  } catch (error) {
    console.error('Error fetching redirects:', error)
    return NextResponse.json({ error: 'Failed to fetch redirects' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const db = await getDatabase()
    const collection = db.collection<BlogRedirect>('pages_redirects')

    const body = await request.json() as Partial<BlogRedirect>

    if (!body.sourceUrl) {
      return NextResponse.json({ error: 'Source full path is required' }, { status: 400 })
    }
    if (!body.destinationUrl) {
      return NextResponse.json({ error: 'Destination full path is required' }, { status: 400 })
    }

    // Normalize URLs to extract pathname from full URLs
    const normalizedSource = normalizeUrl(body.sourceUrl)
    const normalizedDestination = normalizeUrl(body.destinationUrl)

    const now = new Date()
    const baseDoc: Omit<BlogRedirect, '_id'> = {
      sourceUrl: normalizedSource,
      destinationUrl: normalizedDestination,
      type: (body.type as 301 | 302) || 301,
      isActive: body.isActive ?? true,
      createdAt: now,
      updatedAt: now,
    }
    const doc: BlogRedirect = body.notes !== undefined
      ? { ...baseDoc, notes: body.notes }
      : baseDoc

    // prevent duplicate rule for same source
    const exists = await collection.findOne({ sourceUrl: doc.sourceUrl })
    if (exists) {
      return NextResponse.json({ error: 'A redirect for this source already exists' }, { status: 400 })
    }

    const result = await collection.insertOne(doc)
    return NextResponse.json({ message: 'Redirect created', id: result.insertedId.toString() }, { status: 201 })
  } catch (error) {
    console.error('Error creating redirect:', error)
    return NextResponse.json({ error: 'Failed to create redirect' }, { status: 500 })
  }
}


