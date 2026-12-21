import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import { BlogPost, MediaFile } from '@/lib/db/models';
import { createActionDetails, logWorkRecord } from '@/lib/utils/workRecordLogger';
import { readdir, stat } from 'fs/promises';
import sizeOf from 'image-size';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';
import { join } from 'path';
import { getUploadsDir } from '@/lib/uploads';

interface MediaItem {
  filename: string;
  originalName: string;
  path: string;
  url: string;
  type: 'image' | 'video' | 'document';
  mimeType: string;
  size: number;
  dimensions?: {
    width: number;
    height: number;
  };
  title?: string;
  caption?: string;
  description?: string;
  altText?: string;
  tags?: string[];
  pageUrl?: string;
  usedIn: {
    type: 'blog' | 'service' | 'page';
    id: string;
    title: string;
    field?: string;
  }[];
  uploadedAt: Date | string;
}

function getFileType(filename: string): 'image' | 'video' | 'document' {
  const ext = filename.toLowerCase().split('.').pop() || '';

  const imageExts = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'];
  const videoExts = ['mp4', 'webm', 'ogg', 'mov', 'avi'];

  if (imageExts.includes(ext)) return 'image';
  if (videoExts.includes(ext)) return 'video';
  return 'document';
}

function getMimeType(filename: string): string {
  const ext = filename.toLowerCase().split('.').pop() || '';

  const mimeTypes: Record<string, string> = {
    'jpg': 'image/jpeg',
    'jpeg': 'image/jpeg',
    'png': 'image/png',
    'gif': 'image/gif',
    'webp': 'image/webp',
    'svg': 'image/svg+xml',
    'mp4': 'video/mp4',
    'webm': 'video/webm',
    'ogg': 'video/ogg',
    'mov': 'video/quicktime',
    'avi': 'video/x-msvideo',
  };

  return mimeTypes[ext] || 'application/octet-stream';
}

async function getImageDimensions(filePath: string): Promise<{ width: number; height: number } | undefined> {
  try {
    const { readFile } = await import('fs/promises');
    const buffer = await readFile(filePath);
    const dimensions = sizeOf(buffer);
    if (dimensions.width && dimensions.height) {
      return {
        width: dimensions.width,
        height: dimensions.height
      };
    }
  } catch (error) {
    console.error('Error getting image dimensions:', error);
  }
  return undefined;
}

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const role = (session.user as { role?: string } | undefined)?.role;
    if (!role || !['Admin', 'Editor', 'Author'].includes(role)) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const searchTerm = searchParams.get('search') || '';
    const typeFilter = searchParams.get('type') || 'All';
    const dateFilter = searchParams.get('dateRange') || 'All Time';

    const db = await getDatabase();
    const blogsCollection = db.collection<BlogPost>('blogs');
    const mediaCollection = db.collection<MediaFile>('media');

    // Get all blogs to track media usage
    const blogs = await blogsCollection.find({}).toArray();

    // Get all media files from database
    const dbMediaFiles = await mediaCollection.find({}).toArray();
    const dbMediaMap = new Map(dbMediaFiles.map(m => [m.filename, m]));

    // Scan the uploads/blogs directory
    const uploadsDir = getUploadsDir('blogs');
    let files: string[] = [];

    try {
      files = await readdir(uploadsDir);
    } catch (error) {
      console.error('Error reading uploads directory:', error);
      return NextResponse.json({ media: [], total: 0 });
    }

    // Build media items with usage information
    const mediaItems: MediaItem[] = [];

    for (const file of files) {
      const filePath = join(uploadsDir, file);
      let fileStat;

      try {
        fileStat = await stat(filePath);
      } catch {
        // File doesn't exist, skip
        continue;
      }

      if (!fileStat.isFile()) continue;

      const fileUrl = `/uploads/blogs/${file}`;
      const fileType = getFileType(file);

      // Get metadata from database if available
      const dbMedia = dbMediaMap.get(file);

      // Track where this file is used
      const usedIn: MediaItem['usedIn'] = [];

      for (const blog of blogs) {
        const blogId = blog._id?.toString() || '';

        // Check featured image
        if (blog.featuredImage?.includes(file)) {
          usedIn.push({
            type: 'blog',
            id: blogId,
            title: blog.title || 'Untitled',
            field: 'featuredImage'
          });
        }

        // Check OG image
        if (blog.ogImage?.includes(file)) {
          usedIn.push({
            type: 'blog',
            id: blogId,
            title: blog.title || 'Untitled',
            field: 'ogImage'
          });
        }

        // Check Twitter image
        if (blog.twitterImage?.includes(file)) {
          usedIn.push({
            type: 'blog',
            id: blogId,
            title: blog.title || 'Untitled',
            field: 'twitterImage'
          });
        }

        // Check content
        if (blog.content?.includes(fileUrl)) {
          usedIn.push({
            type: 'blog',
            id: blogId,
            title: blog.title || 'Untitled',
            field: 'content'
          });
        }
      }

      // Get dimensions for images (use from DB if available, otherwise calculate)
      let dimensions = dbMedia?.dimensions;
      if (!dimensions && fileType === 'image') {
        dimensions = await getImageDimensions(filePath);
      }

      const mediaItem: MediaItem = {
        filename: file,
        originalName: dbMedia?.originalName || file,
        path: filePath,
        url: fileUrl,
        type: fileType,
        mimeType: dbMedia?.mimeType || getMimeType(file),
        size: fileStat.size,
        usedIn,
        uploadedAt: dbMedia?.createdAt || fileStat.birthtime,
        ...(dimensions && { dimensions }),
        // Include metadata from database only when present
        ...(dbMedia?.title && { title: dbMedia.title }),
        ...(dbMedia?.caption && { caption: dbMedia.caption }),
        ...(dbMedia?.description && { description: dbMedia.description }),
        ...(dbMedia?.altText && { altText: dbMedia.altText }),
        ...(dbMedia?.tags && { tags: dbMedia.tags }),
        ...(dbMedia?.pageUrl && { pageUrl: dbMedia.pageUrl })
      };

      mediaItems.push(mediaItem);
    }

    // Apply filters
    let filteredMedia = mediaItems;

    // Search filter
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filteredMedia = filteredMedia.filter(item =>
        item.filename.toLowerCase().includes(searchLower) ||
        item.originalName.toLowerCase().includes(searchLower) ||
        item.title?.toLowerCase().includes(searchLower) ||
        item.caption?.toLowerCase().includes(searchLower) ||
        item.description?.toLowerCase().includes(searchLower) ||
        item.altText?.toLowerCase().includes(searchLower) ||
        item.tags?.some(tag => tag.toLowerCase().includes(searchLower)) ||
        item.usedIn.some(usage => usage.title.toLowerCase().includes(searchLower))
      );
    }

    // Type filter
    if (typeFilter !== 'All') {
      const typeMap: Record<string, MediaItem['type']> = {
        'Images': 'image',
        'Videos': 'video',
        'Documents': 'document'
      };
      const targetType = typeMap[typeFilter];
      if (targetType) {
        filteredMedia = filteredMedia.filter(item => item.type === targetType);
      }
    }

    // Date filter
    if (dateFilter !== 'All Time') {
      const now = new Date();
      const filterDate = new Date();

      switch (dateFilter) {
        case 'Today':
          filterDate.setHours(0, 0, 0, 0);
          break;
        case 'This Week':
          filterDate.setDate(now.getDate() - 7);
          break;
        case 'This Month':
          filterDate.setMonth(now.getMonth() - 1);
          break;
        case 'Last 3 Months':
          filterDate.setMonth(now.getMonth() - 3);
          break;
      }

      filteredMedia = filteredMedia.filter(item =>
        new Date(item.uploadedAt) >= filterDate
      );
    }

    // Sort by upload date (newest first)
    filteredMedia.sort((a, b) =>
      new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()
    );

    return NextResponse.json({
      media: filteredMedia,
      total: filteredMedia.length
    });
  } catch (error) {
    console.error('Error fetching media:', error);
    return NextResponse.json(
      { error: 'Failed to fetch media' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const role = (session.user as { role?: string } | undefined)?.role;
    if (!role || !['Admin', 'Editor', 'Author'].includes(role)) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const { filename } = await request.json();

    if (!filename) {
      return NextResponse.json({ error: 'Filename is required' }, { status: 400 });
    }

    const db = await getDatabase();
    const mediaCollection = db.collection<MediaFile>('media');

    // Delete the file from filesystem
    const { unlink } = await import('fs/promises');
    const filePath = getUploadsDir('blogs', filename);

    try {
      await unlink(filePath);
    } catch (error) {
      console.error('Error deleting file from filesystem:', error);
      // Continue with database deletion even if file deletion fails
    }

    // Get media file before deletion for logging
    const mediaFile = await mediaCollection.findOne({ filename });

    // Delete from database
    await mediaCollection.deleteOne({ filename });

    // Log work record
    if (session.user?.id && session.user?.name && session.user?.email && mediaFile) {
      const actionDetails = createActionDetails(
        'delete',
        mediaFile.filename,
        'media',
        undefined,
        undefined
      );
      await logWorkRecord({
        userId: session.user.id,
        userName: session.user.name,
        userEmail: session.user.email,
        moduleType: 'media',
        actionType: 'delete',
        objectId: mediaFile._id?.toString() || '',
        objectTitle: mediaFile.filename,
        objectSlug: mediaFile.filename,
        actionDetails,
        request,
      });
    }

    return NextResponse.json({ message: 'File deleted successfully' });
  } catch (error) {
    console.error('Error deleting file:', error);
    return NextResponse.json(
      { error: 'Failed to delete file' },
      { status: 500 }
    );
  }
}

