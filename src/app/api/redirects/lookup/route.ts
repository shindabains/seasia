import { getDatabase } from '@/lib/db/connection'
import { BlogRedirect } from '@/lib/db/models'
import { NextRequest, NextResponse } from 'next/server'

export const dynamic = 'force-dynamic';
// Use Node.js runtime for better stability (MongoDB requires Node.js runtime)
export const runtime = 'nodejs';

// Ensure indexes are created for optimal performance
let indexesCreated = false;
async function ensureIndexes() {
  if (indexesCreated) return;
  
  try {
    const db = await getDatabase();
    const collection = db.collection<BlogRedirect>('pages_redirects');
    
    // Create compound index on sourceUrl and isActive for fast lookups
    await collection.createIndex(
      { sourceUrl: 1, isActive: 1 },
      { background: true, name: 'sourceUrl_isActive_idx' }
    );
    
    indexesCreated = true;
  } catch (error) {
    // Index might already exist, ignore errors
  }
}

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
    // Run index creation in background so first request is not delayed
    ensureIndexes().catch(() => {});

    const { searchParams } = new URL(request.url)
    const path = searchParams.get('path') || ''

    if (!path) {
      return NextResponse.json(
        { found: false },
        {
          headers: {
            'Cache-Control': 'public, max-age=60, stale-while-revalidate=300',
          },
        }
      )
    }

    const db = await getDatabase()
    const collection = db.collection<BlogRedirect>('pages_redirects')

    // Normalize the path we're looking for
    const normalizedPath = normalizeUrl(path)

    // First try exact match for performance
    let rule = await collection.findOne({
      sourceUrl: normalizedPath,
      isActive: true
    })

    // If no exact match, try variations (with/without trailing slash)
    if (!rule) {
      const pathWithoutSlash = normalizedPath.replace(/\/$/, '')
      const pathWithSlash = pathWithoutSlash + '/'
      
      const queryVariations = [
        pathWithoutSlash,
        pathWithSlash,
      ].filter(p => p !== normalizedPath) // Exclude already checked

      if (queryVariations.length > 0) {
        rule = await collection.findOne({
          sourceUrl: { $in: queryVariations },
          isActive: true
        })
      }
    }
    
    if (!rule) {
      return NextResponse.json(
        { found: false },
        {
          headers: {
            'Cache-Control': 'public, max-age=60, stale-while-revalidate=300',
          },
        }
      )
    }

    // Normalize destination URL to ensure it's a path
    const destination = normalizeUrl(rule.destinationUrl)
    
    return NextResponse.json(
      {
        found: true,
        destination,
        type: rule.type
      },
      {
        headers: {
          'Cache-Control': 'public, max-age=60, stale-while-revalidate=300',
        },
      }
    )
  } catch (error) {
    console.error('[Redirect Lookup] Error:', error)
    // Degrade gracefully so client navigations do not surface 500 in the network panel
    // when the database is unavailable (e.g. local dev without MongoDB).
    return NextResponse.json(
      { found: false },
      {
        status: 200,
        headers: {
          'Cache-Control': 'public, max-age=30, stale-while-revalidate=60',
        },
      }
    )
  }
}


