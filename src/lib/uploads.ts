import path from 'path';

/**
 * Returns the uploads directory path, optionally joined with sub-paths.
 * Prefers UPLOADS_DIR env var (for production / external storage),
 * falls back to <cwd>/uploads for local development.
 *
 * MUST only be called inside request handlers — never at module scope —
 * so Turbopack cannot statically resolve the path at build time.
 */
export function getUploadsDir(...subPaths: string[]): string {
  const baseDir = process.env.UPLOADS_DIR ?? path.join(process.cwd(), 'uploads');
  if (subPaths.length === 0) return baseDir;
  return path.join(baseDir, ...subPaths);
}
