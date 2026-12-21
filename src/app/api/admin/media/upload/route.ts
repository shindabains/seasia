import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import { MediaFile } from '@/lib/db/models';
import { generateSEOFilename, generateUniqueSEOFilename, getCategoryFromType } from '@/lib/utils/seo-filename';
import { createActionDetails, logWorkRecord } from '@/lib/utils/workRecordLogger';
import { mkdir, readdir, writeFile } from 'fs/promises';
import sizeOf from 'image-size';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';
import { join } from 'path';
import { getUploadsDir } from '@/lib/uploads';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const role = (session.user as { role?: string } | undefined)?.role;
    if (!role || !['Admin', 'Editor', 'Author'].includes(role)) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const data = await request.formData();
    const file: File | null = data.get('file') as unknown as File;

    // Get SEO context from form data (optional)
    const title = data.get('title') as string | null;
    const slug = data.get('slug') as string | null;
    const category = data.get('category') as string | null;
    const blogType = data.get('blogType') as string | null;
    const postType = data.get('postType') as string | null;
    const useSEOFilename = data.get('useSEOFilename') === 'true';

    if (!file) {
      return NextResponse.json(
        { error: 'No file received' },
        { status: 400 }
      );
    }

    // Validate file type
    const allowedTypes = [
      // Images
      'image/jpeg',
      'image/jpg',
      'image/png',
      'image/gif',
      'image/webp',
      'image/svg+xml',
      // Video
      'video/mp4',
      'video/webm',
      'video/ogg',
      'video/quicktime',
      'video/x-msvideo',
      // Audio (for voice messages and clips)
      'audio/webm',
      'audio/ogg',
      'audio/mpeg',
      'audio/mp3',
      'audio/wav',
      'audio/x-wav',
      'audio/aac',
      'audio/m4a',
      // Documents
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-powerpoint',
      'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      'text/plain'
    ];

    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: 'Invalid file type. Only images, videos, audio files, and common documents (PDF, Word, Excel, PPT, TXT) are allowed.' },
        { status: 400 }
      );
    }

    // Validate file size (max 50MB)
    const maxSize = 50 * 1024 * 1024; // 50MB
    if (file.size > maxSize) {
      return NextResponse.json(
        { error: 'File too large. Maximum size is 50MB.' },
        { status: 400 }
      );
    }

    // Sanitize and preserve original filename
    const sanitizeFilename = (filename: string): string => {
      // Remove path separators and dangerous characters
      let sanitized = filename
        .replace(/[\/\\?%*:|"<>]/g, '_') // Replace dangerous characters with underscore
        .replace(/\s+/g, '_') // Replace spaces with underscore
        .replace(/_{2,}/g, '_') // Replace multiple underscores with single
        .replace(/^_+|_+$/g, ''); // Remove leading/trailing underscores

      // Ensure filename is not empty
      if (!sanitized || sanitized.length === 0) {
        sanitized = 'uploaded_file';
      }

      return sanitized;
    };

    // Create uploads/blogs directory if it doesn't exist
    const uploadDir = getUploadsDir('blogs');
    try {
      await mkdir(uploadDir, { recursive: true });
    } catch {
      // Directory might already exist, ignore error
    }

    // Get existing filenames for uniqueness check
    const existingFiles: string[] = await readdir(uploadDir).catch(() => []);

    // Generate filename: SEO-friendly if context provided, otherwise sanitized original
    let fileName: string;
    if (useSEOFilename && (title || slug)) {
      // Determine category
      const determinedCategory = category || getCategoryFromType(blogType || undefined, postType || undefined);

      // Generate SEO filename - only include properties that have values
      const seoOptions: Parameters<typeof generateSEOFilename>[0] = {
        originalFilename: file.name,
      };
      if (title) seoOptions.title = title;
      if (slug) seoOptions.slug = slug;
      if (determinedCategory) seoOptions.category = determinedCategory;

      const seoFilename = generateSEOFilename(seoOptions);

      // Ensure uniqueness
      fileName = generateUniqueSEOFilename(seoFilename, existingFiles);
    } else {
      // Fallback to sanitized original filename
      const originalFileName = sanitizeFilename(file.name);
      const fileExtension = originalFileName.split('.').pop() || '';
      const baseName = originalFileName.substring(0, originalFileName.lastIndexOf('.')) || originalFileName;

      // Check if file exists and generate unique name if needed
      fileName = originalFileName;
      let counter = 1;
      while (existingFiles.includes(fileName)) {
        fileName = `${baseName}_${counter}.${fileExtension}`;
        counter++;
      }
    }

    // Convert file to buffer and save
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const filePath = join(uploadDir, fileName);

    await writeFile(filePath, buffer);

    // Return the file URL
    const fileUrl = `/uploads/blogs/${fileName}`;

    // Determine file type
    const getFileType = (mimeType: string): 'image' | 'video' | 'document' => {
      if (mimeType.startsWith('image/')) return 'image';
      if (mimeType.startsWith('video/')) return 'video';
      return 'document';
    };

    const fileType = getFileType(file.type);

    // Get image dimensions if it's an image
    let dimensions: { width: number; height: number } | undefined;
    if (fileType === 'image') {
      try {
        const imageDimensions = sizeOf(buffer);
        if (imageDimensions.width && imageDimensions.height) {
          dimensions = {
            width: imageDimensions.width,
            height: imageDimensions.height
          };
        }
      } catch (error) {
        console.error('Error getting image dimensions:', error);
      }
    }

    // Get MIME type helper
    const getMimeType = (filename: string): string => {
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
      return mimeTypes[ext] || file.type || 'application/octet-stream';
    };

    // Save metadata to database
    const db = await getDatabase();
    const mediaCollection = db.collection<MediaFile>('media');

    const now = new Date();
    const mediaFile: MediaFile = {
      filename: fileName,
      originalName: file.name,
      path: filePath,
      url: fileUrl,
      type: fileType,
      mimeType: getMimeType(fileName),
      size: file.size,
      ...(dimensions && { dimensions }),
      uploadedBy: session.user.email,
      usedIn: [],
      createdAt: now,
      updatedAt: now
    };

    await mediaCollection.insertOne(mediaFile);

    // Log work record
    if (session.user?.id && session.user?.name && session.user?.email) {
      const actionDetails = createActionDetails(
        'create',
        fileName,
        'media',
        undefined,
        undefined
      );
      await logWorkRecord({
        userId: session.user.id,
        userName: session.user.name,
        userEmail: session.user.email,
        moduleType: 'media',
        actionType: 'create',
        objectId: mediaFile._id?.toString() || '',
        objectTitle: fileName,
        objectSlug: fileName,
        actionDetails,
        metadata: {
          fileType: fileType,
          fileSize: file.size,
        } as Record<string, unknown>,
        request,
      });
    }

    return NextResponse.json({
      message: 'File uploaded successfully',
      fileUrl,
      fileName,
      size: file.size,
      type: file.type,
      mediaFile
    });
  } catch (error) {
    console.error('Error uploading file:', error);
    return NextResponse.json(
      { error: 'Failed to upload file' },
      { status: 500 }
    );
  }
}

