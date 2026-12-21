import { NextRequest, NextResponse } from 'next/server';
import { requirePortfolioAdminSession } from '@/lib/auth/portfolioAdminAuth';
import ImageKit from '@imagekit/nodejs';

// Allow portfolio image uploads only (images → ImageKit)
// If production returns 413 Request Entity Too Large, increase Nginx client_max_body_size (see docs/SERVER-UPLOAD-SETUP.md).
export const maxDuration = 120; // 2 minutes for large uploads
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const IMAGE_MIME_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/gif',
  'image/webp',
  'image/svg+xml',
];

// ImageKit plan limit (25MB). Images larger than this must use local upload or be compressed first.
const IMAGEKIT_MAX_IMAGE_BYTES = 25 * 1024 * 1024;

function sanitizeFilename(filename: string): string {
  let sanitized = filename
    .replace(/[\/\\?%*:|"<>]/g, '_')
    .replace(/\s+/g, '_')
    .replace(/_{2,}/g, '_')
    .replace(/^_+|_+$/g, '');
  if (!sanitized || sanitized.length === 0) {
    sanitized = 'uploaded_file';
  }
  return sanitized;
}

export async function POST(request: NextRequest) {
  try {
    const auth = await requirePortfolioAdminSession();
    if (auth.response) return auth.response;

    const data = await request.formData();
    const file: File | null = data.get('file') as unknown as File;

    if (!file) {
      return NextResponse.json(
        { error: 'No file received' },
        { status: 400 }
      );
    }

    if (!IMAGE_MIME_TYPES.includes(file.type)) {
      return NextResponse.json(
        { error: 'Invalid file type. Only JPEG, PNG, GIF, WebP, and SVG images are allowed.' },
        { status: 400 }
      );
    }

    const maxSize = 100 * 1024 * 1024; // 100MB
    if (file.size > maxSize) {
      return NextResponse.json(
        { error: 'File too large. Maximum size is 100MB.' },
        { status: 400 }
      );
    }

    const originalFileName = sanitizeFilename(file.name);
    const fileExtension = originalFileName.split('.').pop() || '';
    const baseName = originalFileName.substring(0, originalFileName.lastIndexOf('.')) || originalFileName;

    // All portfolio uploads are images → ImageKit
    if (file.size > IMAGEKIT_MAX_IMAGE_BYTES) {
      return NextResponse.json(
        {
          error: `Image is too large for ImageKit. Maximum size is ${IMAGEKIT_MAX_IMAGE_BYTES / (1024 * 1024)}MB. Compress the image or use a smaller file.`,
        },
        { status: 400 }
      );
    }

    const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
    if (!privateKey) {
      return NextResponse.json(
        { error: 'ImageKit is not configured (IMAGEKIT_PRIVATE_KEY missing).' },
        { status: 500 }
      );
    }

    const imagekit = new ImageKit({ privateKey });

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const uploadable = await ImageKit.toFile(buffer, originalFileName, { type: file.type });

    const fileName = `${baseName}-${Date.now()}.${fileExtension}`.replace(/\s/g, '_');
    const result = await imagekit.files.upload({
      file: uploadable,
      fileName,
      folder: '/portfolios',
      useUniqueFileName: true,
    });

    const fileUrl = result.url;
    if (!fileUrl) {
      return NextResponse.json(
        { error: 'ImageKit upload did not return a URL.' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      message: 'File uploaded successfully',
      fileUrl,
      fileName: result.filePath ?? fileName,
    });
  } catch (error: unknown) {
    console.error('Error uploading file:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    const isBodyLimit = /body|size|limit|1mb|413|26214400/i.test(message);
    const isPermission = /EACCES|EPERM|permission|read-only/i.test(message);
    const safeMessage =
      isBodyLimit || isPermission
        ? message
        : process.env.NODE_ENV === 'development'
          ? message
          : 'Failed to upload file';
    const status =
      typeof error === 'object' && error !== null && 'status' in error && typeof (error as { status: number }).status === 'number'
        ? (error as { status: number }).status
        : isBodyLimit
          ? 400
          : 500;
    return NextResponse.json(
      { error: safeMessage },
      { status }
    );
  }
}

