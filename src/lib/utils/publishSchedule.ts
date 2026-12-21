import type { Db } from 'mongodb';
import { ObjectId } from 'mongodb';

export type PublishableStatus = 'Draft' | 'Published' | 'Scheduled';

/** Load scheduled publish date/time from the post document (source of truth for editors). */
export async function loadPostPublishFieldsFromDb(
  db: Db,
  postId: string,
  postType: 'blog' | 'news-pr' | 'thought'
): Promise<{ publishDate: string; publishTime: string }> {
  if (!ObjectId.isValid(postId)) {
    return { publishDate: '', publishTime: '' };
  }

  const oid = new ObjectId(postId);
  const projection = { publishDate: 1, publishTime: 1 };
  type PublishFields = { publishDate?: unknown; publishTime?: unknown };

  let doc: PublishFields | null = null;

  if (postType === 'blog') {
    doc = await db.collection<PublishFields>('blogs').findOne({ _id: oid }, { projection });
  } else if (postType === 'news-pr') {
    doc =
      (await db.collection<PublishFields>('news_articles').findOne({ _id: oid }, { projection })) ||
      (await db.collection<PublishFields>('press_release_articles').findOne({ _id: oid }, { projection }));
  } else {
    doc = await db
      .collection<PublishFields>('thought_leadership_articles')
      .findOne({ _id: oid }, { projection });
  }

  return {
    publishDate: doc?.publishDate ? String(doc.publishDate).trim() : '',
    publishTime: doc?.publishTime ? String(doc.publishTime).trim() : '',
  };
}

/** Prefer values saved on the post; fall back to workflow snapshot for older requests. */
export function mergePublishFieldsForApprove(
  postFields: { publishDate: string; publishTime: string },
  workflowFields: { publishDate?: string; publishTime?: string }
): { publishDate: string; publishTime: string } {
  return {
    publishDate: (postFields.publishDate || workflowFields.publishDate || '').trim(),
    publishTime: (postFields.publishTime || workflowFields.publishTime || '').trim(),
  };
}

/**
 * ✅ TIMEZONE-SAFE PARSER (FINAL FIX)
 * - No implicit JS Date parsing
 * - No local timezone shifts
 * - Consistent UTC scheduling
 */
export function parsePublishDateTime(
  publishDate?: unknown,
  publishTime?: unknown
): Date | null {
  const dateStr = typeof publishDate === 'string' ? publishDate.trim() : '';
  if (!dateStr) return null;

  const timeStr = typeof publishTime === 'string' ? publishTime.trim() : '';

  // Expect YYYY-MM-DD
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
  if (!m) return null;

  const year = Number(m[1]);
  const monthIdx = Number(m[2]) - 1;
  const day = Number(m[3]);

  let hours = 0;
  let minutes = 0;

  // Parse HH:mm safely
  if (timeStr) {
    const tm = /^(\d{1,2}):(\d{2})$/.exec(timeStr);
    if (tm) {
      hours = Math.min(23, Math.max(0, Number(tm[1])));
      minutes = Math.min(59, Math.max(0, Number(tm[2])));
    }
  }

  // 🔥 FIX: Always store as UTC to avoid IST shift (05:30 bug)
  return new Date(Date.UTC(year, monthIdx, day, hours, minutes, 0, 0));
}

/**
 * Decide final status based on schedule
 */
export function normalizeRequestedStatus(params: {
  requestedStatus?: unknown;
  publishDate?: unknown;
  publishTime?: unknown;
  now?: Date;
}): { finalStatus: PublishableStatus; publishAt: Date | null } {
  const now = params.now ?? new Date();
  const requested = (params.requestedStatus || 'Draft') as PublishableStatus;
  const publishAt = parsePublishDateTime(params.publishDate, params.publishTime);

  if (requested === 'Published') {
    if (publishAt && publishAt.getTime() > now.getTime()) {
      return { finalStatus: 'Scheduled', publishAt };
    }
    return { finalStatus: 'Published', publishAt };
  }

  if (requested === 'Scheduled') {
    if (publishAt && publishAt.getTime() <= now.getTime()) {
      return { finalStatus: 'Published', publishAt };
    }
    return { finalStatus: 'Scheduled', publishAt };
  }

  return { finalStatus: 'Draft', publishAt };
}