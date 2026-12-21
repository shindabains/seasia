import { getDatabase } from '@/lib/db/connection';
import { TestimonialPlatform } from '@/lib/db/models';
import { excludeDeleted } from '@/lib/db/softDelete';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const db = await getDatabase();
    const collection = db.collection<TestimonialPlatform>('testimonial_platforms');

    const { searchParams } = new URL(request.url);
    const isActive = searchParams.get('isActive');

    const baseQuery: Record<string, unknown> = {};
    if (isActive !== null && isActive !== undefined) {
      baseQuery.isActive = isActive === 'true';
    }

    // Exclude soft-deleted items
    const query = excludeDeleted(baseQuery);

    const platforms = await collection
      .find(query)
      .sort({ createdAt: -1 })
      .toArray();

    const mapped = platforms.map(platform => ({
      ...platform,
      _id: platform._id?.toString() || ''
    }));

    return NextResponse.json({
      success: true,
      platforms: mapped
    });
  } catch (error) {
    console.error('Error fetching platforms:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch platforms' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const db = await getDatabase();
    const collection = db.collection<TestimonialPlatform>('testimonial_platforms');

    const body = await request.json();
    const { name, logo, description, isActive = true } = body as Partial<TestimonialPlatform>;

    if (!name || !logo) {
      return NextResponse.json(
        {
          success: false,
          error: 'Platform name and logo are required'
        },
        { status: 400 }
      );
    }

    // Check if platform with same name already exists (excluding soft-deleted)
    const baseQuery = excludeDeleted({ name: { $regex: new RegExp(`^${name}$`, 'i') } });
    const existing = await collection.findOne(baseQuery);
    if (existing) {
      return NextResponse.json(
        {
          success: false,
          error: 'Platform with this name already exists'
        },
        { status: 409 }
      );
    }

    const now = new Date();
    const doc: TestimonialPlatform = {
      name,
      logo,
      description: description || '',
      isActive: Boolean(isActive),
      createdAt: now,
      updatedAt: now
    };

    const result = await collection.insertOne(doc);

    return NextResponse.json({
      success: true,
      message: 'Platform created successfully',
      platform: {
        ...doc,
        _id: result.insertedId.toString()
      }
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating platform:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create platform' },
      { status: 500 }
    );
  }
}

