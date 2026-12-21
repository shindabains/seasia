import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import { ServiceMeta } from '@/lib/db/models';
import type { Sort } from 'mongodb';
import { getServerSession } from 'next-auth';
import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Check if user has required role (Admin only)
    const userRole = session.user?.role;
    if (userRole !== 'Admin') {
      return NextResponse.json({ error: 'Insufficient permissions' }, { status: 403 });
    }
    const db = await getDatabase();
    const collection = db.collection<ServiceMeta>('service_meta');

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limitParam = searchParams.get('limit');
    // Support fetching all records when limit is '0' or very high number (for Manage Service Pages)
    const limit = limitParam === '0' || parseInt(limitParam || '10') >= 10000 
      ? 0 // 0 means no limit in MongoDB
      : parseInt(limitParam || '10');
    const search = searchParams.get('search') || '';
    const status = searchParams.get('status') || '';
    const indexedParam = searchParams.get('indexed');
    const isVisibleParam = searchParams.get('isVisible');
    const sortBy = searchParams.get('sortBy') || 'updatedAt';
    const sortOrder = searchParams.get('sortOrder') || 'desc';

    const query: Record<string, unknown> = {};
    const andConditions: Record<string, unknown>[] = [];
    
    if (search) {
      andConditions.push({
        $or: [
          { serviceName: { $regex: search, $options: 'i' } },
          { slug: { $regex: search, $options: 'i' } },
          { metaTitle: { $regex: search, $options: 'i' } },
          { metaDescription: { $regex: search, $options: 'i' } }
        ]
      });
    }
    if (status) {
      query.status = status;
    }
    
    // Handle indexed filter
    if (indexedParam !== null && indexedParam !== '') {
      const indexedValue = indexedParam === 'true';
      if (indexedValue) {
        // For indexed=true, include both indexed: true and indexed: undefined (defaults to indexed)
        andConditions.push({
          $or: [
            { indexed: true },
            { indexed: { $exists: false } }
          ]
        });
      } else {
        // For indexed=false, only include indexed: false
        query.indexed = false;
      }
    }
    
    // Handle isVisible filter
    if (isVisibleParam !== null && isVisibleParam !== '') {
      const isVisibleValue = isVisibleParam === 'true';
      if (isVisibleValue) {
        // For isVisible=true, include both isVisible: true and isVisible: undefined (defaults to visible)
        andConditions.push({
          $or: [
            { isVisible: true },
            { isVisible: { $exists: false } }
          ]
        });
      } else {
        // For isVisible=false, only include isVisible: false
        query.isVisible = false;
      }
    }
    
    // Combine all conditions
    if (andConditions.length > 0) {
      // Add simple conditions (status, indexed=false, isVisible=false) to $and
      const simpleConditions: Record<string, unknown> = {};
      if (query.status) {
        simpleConditions.status = query.status;
        delete query.status;
      }
      if (query.indexed !== undefined) {
        simpleConditions.indexed = query.indexed;
        delete query.indexed;
      }
      if (query.isVisible !== undefined) {
        simpleConditions.isVisible = query.isVisible;
        delete query.isVisible;
      }
      
      // Combine all conditions
      if (Object.keys(simpleConditions).length > 0) {
        query.$and = [...andConditions, simpleConditions];
      } else {
        if (andConditions.length === 1) {
          Object.assign(query, andConditions[0]);
        } else {
          query.$and = andConditions;
        }
      }
    }

    const sort: Sort = { [sortBy]: sortOrder === 'desc' ? -1 : 1 };

    // If limit is 0, fetch all records without pagination
    const skip = limit === 0 ? 0 : (page - 1) * limit;
    const queryBuilder = collection.find(query).sort(sort).skip(skip);
    const limitedQuery = limit === 0 ? queryBuilder : queryBuilder.limit(limit);
    
    const [items, total] = await Promise.all([
      limitedQuery.toArray(),
      collection.countDocuments(query),
    ]);

    const serialized = items.map((doc) => ({ ...doc, _id: doc._id?.toString() || '' }));

    return NextResponse.json({
      items: serialized,
      pagination: { 
        page: limit === 0 ? 1 : page, 
        limit: limit === 0 ? total : limit, 
        total, 
        pages: limit === 0 ? 1 : Math.ceil(total / limit) 
      },
    });
  } catch (error) {
    console.error('Error fetching service meta:', error);
    return NextResponse.json({ error: 'Failed to fetch service meta' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Check if user has required role (Admin only)
    const userRole = session.user?.role;
    if (userRole !== 'Admin') {
      return NextResponse.json({ error: 'Insufficient permissions' }, { status: 403 });
    }

    const db = await getDatabase();
    const collection = db.collection<ServiceMeta>('service_meta');
    const body = await request.json();

    const {
      serviceName,
      slug,
      metaTitle,
      metaDescription,
      canonicalUrl,
      ogTitle,
      ogDescription,
      ogImage,
      twitterTitle,
      twitterDescription,
      twitterImage,
      schemaMarkup,
      status,
      indexed,
      isVisible,
    } = body as Partial<ServiceMeta>;

    if (!serviceName || !slug || !metaTitle || !metaDescription) {
      return NextResponse.json(
        { error: 'serviceName, slug, metaTitle, and metaDescription are required' },
        { status: 400 }
      );
    }

    // normalize slug: remove leading slashes
    const normalizedSlug = String(slug).trim().replace(/^\/+/, '');

    // Ensure unique slug
    const existing = await collection.findOne({ slug: normalizedSlug });
    if (existing) {
      return NextResponse.json({ error: 'A service meta with this slug already exists' }, { status: 400 });
    }

    const now = new Date();
    const doc: Omit<ServiceMeta, '_id'> = {
      serviceName,
      slug: normalizedSlug,
      metaTitle,
      metaDescription,
      canonicalUrl: canonicalUrl || `https://makemybrandlabs.com/${normalizedSlug}`,
      // By default, new service pages are indexed and visible on live
      indexed: typeof indexed === 'boolean' ? indexed : true,
      isVisible: typeof isVisible === 'boolean' ? isVisible : true,
      status: (status as ServiceMeta['status']) || 'Draft',
      createdAt: now,
      updatedAt: now,
      ...(ogTitle && { ogTitle }),
      ...(ogDescription && { ogDescription }),
      ...(ogImage && { ogImage }),
      ...(twitterTitle && { twitterTitle }),
      ...(twitterDescription && { twitterDescription }),
      ...(twitterImage && { twitterImage }),
      ...(schemaMarkup && { schemaMarkup }),
    };

    const result = await collection.insertOne(doc as ServiceMeta);
    
    // Revalidate the frontend page to reflect new SEO meta
    revalidatePath(`/${normalizedSlug}`);
    revalidatePath('/');
    
    return NextResponse.json({ message: 'Created', id: result.insertedId.toString() }, { status: 201 });
  } catch (error) {
    console.error('Error creating service meta:', error);
    return NextResponse.json({ error: 'Failed to create service meta' }, { status: 500 });
  }
}


