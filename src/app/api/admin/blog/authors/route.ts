import { NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db/connection';
import { BlogPost } from '@/lib/db/models';

export async function GET() {
  try {
    const db = await getDatabase();
    const blogsCollection = db.collection<BlogPost>('blogs');

    // Get unique authors from existing blogs
    const authors = await blogsCollection.distinct('author');

    // Add default authors if none exist
    const defaultAuthors = ['John Doe', 'Jane Smith', 'Mike Johnson', 'Sarah Wilson'];
    const allAuthors = [...new Set([...defaultAuthors, ...authors])];

    return NextResponse.json({ authors: allAuthors });
  } catch (error) {
    console.error('Error fetching authors:', error);
    return NextResponse.json(
      { error: 'Failed to fetch authors' },
      { status: 500 }
    );
  }
}




