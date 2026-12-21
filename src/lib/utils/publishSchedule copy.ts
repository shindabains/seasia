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
      (await db
        .collection<PublishFields>('news_articles')
        .findOne({ _id: oid }, { projection })) ||
      (await db
        .collection<PublishFields>('press_release_articles')
        .findOne({ _id: oid }, { projection }));
  } else {
    doc = await db
      .collection<PublishFields>('thought_leadership_articles')
      .findOne({ _id: oid }, { projection });
  }

  const publishDate = doc?.publishDate != null ? String(doc.publishDate).trim() : '';
  const publishTime = doc?.publishTime != null ? String(doc.publishTime).trim() : '';
  return { publishDate, publishTime };
}

/** Prefer values saved on the post; fall back to workflow snapshot for older requests. */
export function mergePublishFieldsForApprove(
  postFields: { publishDate: string; publishTime: string },
  workflowFields: { publishDate?: string; publishTime?: string }
): { publishDate: string; publishTime: string } {
  return {
    publishDate: (postFields.publishDate || (workflowFields.publishDate || '').trim()).trim(),
    publishTime: (postFields.publishTime || (workflowFields.publishTime || '').trim()).trim(),
  };
}

export function parsePublishDateTime(
  publishDate?: unknown,
  publishTime?: unknown
): Date | null {
  if (publishDate instanceof Date && !Number.isNaN(publishDate.getTime())) {
    return publishDate;
  }

  const dateStr = typeof publishDate === 'string' ? publishDate.trim() : '';
  if (!dateStr) return null;

  const timeStr = typeof publishTime === 'string' ? publishTime.trim() : '';

  // ISO-ish input (e.g. 2026-04-02T10:30:00.000Z or with offset)
  const direct = new Date(dateStr);
  if (!Number.isNaN(direct.getTime())) {
    // If user provided only a date (YYYY-MM-DD), JS treats it as UTC midnight.
    // We want local-time interpretation for admin scheduling. Handle that below.
    const isPlainDate = /^\d{4}-\d{2}-\d{2}$/.test(dateStr);
    if (!isPlainDate) {
      return direct;
    }
  }

  // Plain date: YYYY-MM-DD (+ optional HH:mm)
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
  if (!m) return null;
  const year = Number(m[1]);
  const monthIdx = Number(m[2]) - 1;
  const day = Number(m[3]);

  let hours = 0;
  let minutes = 0;
  const tm = /^(\d{1,2}):(\d{2})$/.exec(timeStr);
  if (tm) {
    hours = Math.min(23, Math.max(0, Number(tm[1])));
    minutes = Math.min(59, Math.max(0, Number(tm[2])));
  }

  // const d = new Date(year, monthIdx, day, hours, minutes, 0, 0);

  const d = new Date(Date.UTC(year, monthIdx, day, hours, minutes, 0, 0));
  if (Number.isNaN(d.getTime())) return null;
  return d;
}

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

