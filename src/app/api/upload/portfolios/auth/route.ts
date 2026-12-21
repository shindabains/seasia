import { NextResponse } from 'next/server';
import { requirePortfolioAdminSession } from '@/lib/auth/portfolioAdminAuth';
import { createHmac, randomBytes } from 'crypto';

/**
 * Returns ImageKit upload auth (token, signature, expire) for client-side direct upload.
 * No file is sent to this route — the browser uploads directly to ImageKit, so no Nginx body limit.
 */
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

// ImageKit: expire must be Unix time (seconds) strictly less than 1 hour in the future.
// Use 5 min to avoid clock skew and ensure we stay under their limit.
const IMAGEKIT_UPLOAD_AUTH_EXPIRE_SECONDS = 5 * 60; // 5 minutes

export async function GET() {
  const auth = await requirePortfolioAdminSession();
  if (auth.response) return auth.response;

  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
  const publicKey = process.env.IMAGEKIT_PUBLIC_KEY;
  const urlEndpoint = process.env.IMAGEKIT_URL_ENDPOINT;

  if (!privateKey || !publicKey || !urlEndpoint) {
    return NextResponse.json(
      { error: 'ImageKit is not configured.' },
      { status: 500 }
    );
  }

  const token = randomBytes(16).toString('hex');
  const expire = Math.floor(Date.now() / 1000) + IMAGEKIT_UPLOAD_AUTH_EXPIRE_SECONDS;
  // Signature = HMAC-SHA1(token + expire, privateKey). ImageKit expects same string concat.
  const toSign = String(token) + String(expire);
  const signature = createHmac('sha1', privateKey)
    .update(toSign)
    .digest('hex')
    .toLowerCase();

  return NextResponse.json(
    {
      token,
      signature,
      expire,
      publicKey,
      urlEndpoint,
    },
    {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
      },
    }
  );
}
