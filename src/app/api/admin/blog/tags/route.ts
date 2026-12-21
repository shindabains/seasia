import { NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db/connection';
import { BlogPost } from '@/lib/db/models';

export async function GET() {
  try {
    const db = await getDatabase();
    const blogsCollection = db.collection<BlogPost>('blogs');

    // Get all unique tags from existing blogs
    const allTags = await blogsCollection.distinct('tags');

    // Flatten the array of arrays and remove duplicates
    const uniqueTags = [...new Set(allTags.flat().filter(tag => tag && tag.trim()))];

    // Sort tags alphabetically
    uniqueTags.sort();

    return NextResponse.json({
      success: true,
      tags: uniqueTags
    });
  } catch (error) {
    console.error('Error fetching tags:', error);
    return NextResponse.json(
      { error: 'Failed to fetch tags', success: false },
      { status: 500 }
    );
  }
}

















