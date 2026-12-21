import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import type { BlogPost, PostWorkflowRequest } from '@/lib/db/models';
import { sendDirectWorkflowMessage } from '@/lib/chat/notifications';
import { sendEmail } from '@/lib/email/sendgrid';
import { loadPostPublishFieldsFromDb } from '@/lib/utils/publishSchedule';
import type { Db } from 'mongodb';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';

const DEFAULT_PUBLISH_NOTIFY_EMAILS = [
  'singhsanjay@uiuxden.com',
  'kumaranish@seasiainfotech.com',
] as const;

function getPublishNotifyRecipients(): string[] {
  const raw = process.env.ADMIN_PUBLISH_REQUEST_EMAILS;
  if (raw?.trim()) {
    return raw.split(/[,;\s]+/).map((s) => s.trim()).filter(Boolean);
  }
  return [...DEFAULT_PUBLISH_NOTIFY_EMAILS];
}

function formatDateForEmail(d: unknown): string {
  if (!d) return 'N/A';
  const date = d instanceof Date ? d : new Date(String(d));
  if (Number.isNaN(date.getTime())) return 'N/A';
  return date.toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

async function loadPostSummaryForEmail(
  db: Db,
  postId: string,
  postType: 'blog' | 'news-pr' | 'thought',
): Promise<{
  createdAt?: Date;
  updatedAt?: Date;
  author?: string;
  editor?: string;
  slug?: string;
  title?: string;
} | null> {
  const { ObjectId } = await import('mongodb');
  if (!ObjectId.isValid(postId)) return null;
  const oid = new ObjectId(postId);
  const projection = {
    createdAt: 1,
    updatedAt: 1,
    author: 1,
    editor: 1,
    slug: 1,
    title: 1,
  };
  let doc: Record<string, unknown> | null = null;
  if (postType === 'blog') {
    doc = (await db
      .collection('blogs')
      .findOne({ _id: oid }, { projection })) as Record<string, unknown> | null;
  } else if (postType === 'news-pr') {
    doc = (await db
      .collection('news_articles')
      .findOne({ _id: oid }, { projection })) as Record<string, unknown> | null;
    if (!doc) {
      doc = (await db
        .collection('press_release_articles')
        .findOne({ _id: oid }, { projection })) as Record<string, unknown> | null;
    }
  } else {
    doc = (await db
      .collection('thought_leadership_articles')
      .findOne({ _id: oid }, { projection })) as Record<string, unknown> | null;
  }
  if (!doc) return null;
  return {
    createdAt: doc.createdAt as Date | undefined,
    updatedAt: doc.updatedAt as Date | undefined,
    author: doc.author as string | undefined,
    editor: doc.editor as string | undefined,
    slug: doc.slug as string | undefined,
    title: doc.title as string | undefined,
  };
}

function buildPublishRequestEmailHtml(params: {
  title: string;
  postType: string;
  requesterRole: string;
  requesterName: string;
  authorName: string;
  editorName: string;
  postMeta: Awaited<ReturnType<typeof loadPostSummaryForEmail>>;
  slug?: string;
  publicPath?: string;
  isRework: boolean;
}): { html: string; text: string } {
  const {
    title,
    postType,
    requesterRole,
    requesterName,
    authorName,
    editorName,
    postMeta,
    slug,
    publicPath,
    isRework,
  } = params;
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://www.seasiainfotech.com';
  const link = publicPath ? `${baseUrl}${publicPath}` : slug ? `${baseUrl}/${postType === 'blog' ? 'blog' : postType === 'thought' ? 'thought-leadership' : 'news-pr'}/${slug}` : '';
  const typeLabel =
    postType === 'blog'
      ? 'Blog'
      : postType === 'thought'
        ? 'Thought leadership'
        : 'News / PR';

  const lines = [
    `<p>Hi Admin,</p>`,
    `<p><strong>${requesterRole}</strong> <strong>${requesterName}</strong> has ${isRework ? 'resubmitted a rework' : 'requested review and publish'} for the following content.</p>`,
    `<ul style="line-height:1.6">`,
    `<li><strong>Content type:</strong> ${typeLabel} (${postType})</li>`,
    `<li><strong>Title:</strong> ${title}</li>`,
    postMeta?.title && postMeta.title !== title
      ? `<li><strong>Stored title:</strong> ${postMeta.title}</li>`
      : '',
    `<li><strong>Author:</strong> ${authorName || postMeta?.author || 'N/A'}</li>`,
    `<li><strong>Editor:</strong> ${editorName || postMeta?.editor || 'N/A'}</li>`,
    `<li><strong>Created:</strong> ${formatDateForEmail(postMeta?.createdAt)}</li>`,
    `<li><strong>Last updated:</strong> ${formatDateForEmail(postMeta?.updatedAt)}</li>`,
    link ? `<li><strong>URL (when live):</strong> <a href="${link}">${link}</a></li>` : '',
    `</ul>`,
    `<p>Status: <strong>${isRework ? 'pending_admin_review (rework resubmitted)' : 'pending_admin_review'}</strong>.</p>`,
  ]
    .filter(Boolean)
    .join('\n');

  const text = [
    `Content: ${typeLabel} (${postType})`,
    `Title: ${title}`,
    `Author: ${authorName || postMeta?.author || 'N/A'}`,
    `Editor: ${editorName || postMeta?.editor || 'N/A'}`,
    `Created: ${formatDateForEmail(postMeta?.createdAt)}`,
    `Updated: ${formatDateForEmail(postMeta?.updatedAt)}`,
    link ? `Link: ${link}` : '',
    `Requested by: ${requesterRole} ${requesterName}`,
  ]
    .filter(Boolean)
    .join('\n');

  return { html: lines, text };
}

// POST /api/admin/posts/workflow/publish-request
// Create a publish request for a draft post (Editor/Author only)
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id || !session.user.role) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const {
      postId,
      postType, // 'blog' | 'news-pr' | 'thought'
      title,
      authorName,
      editorName
    } = body as {
      postId?: string;
      postType?: 'blog' | 'news-pr' | 'thought';
      title?: string;
      authorName?: string;
      editorName?: string;
    };

    if (!postId || !postType || !title) {
      return NextResponse.json(
        { error: 'postId, postType and title are required' },
        { status: 400 }
      );
    }

    // Only Editor and Author can raise publish requests
    if (!['Editor', 'Author'].includes(session.user.role)) {
      return NextResponse.json(
        { error: 'Only Editors and Authors can request publishing' },
        { status: 403 }
      );
    }

    const db = await getDatabase();
    const workflowCollection =
      db.collection<PostWorkflowRequest>('post_workflow_requests');

    // Resolve slug & public path from underlying post
    let slug: string | undefined;
    let publicPath: string | undefined;

    if (postType === 'blog') {
      const blogsCollection = db.collection<BlogPost>('blogs');
      const blog = await blogsCollection.findOne(
        { _id: new (await import('mongodb')).ObjectId(postId) } as never,
        { projection: { slug: 1 } }
      );
      slug = (blog as { slug?: string })?.slug;
      if (slug) {
        publicPath = `/blog/${slug}`;
      }
    } else if (postType === 'news-pr') {
      const newsCollection = db.collection<BlogPost>('news_articles');
      const prCollection = db.collection<BlogPost>('press_release_articles');
      const { ObjectId } = await import('mongodb');
      const filter = { _id: new ObjectId(postId) } as never;
      const news = await newsCollection.findOne(filter, { projection: { slug: 1 } });
      const targetDoc = news || (await prCollection.findOne(filter, { projection: { slug: 1 } }));
      slug = (targetDoc as { slug?: string })?.slug;
      if (slug) {
        publicPath = `/news-pr/${slug}`;
      }
    } else if (postType === 'thought') {
      const thoughtCollection = db.collection<BlogPost>('thought_leadership_articles');
      const { ObjectId } = await import('mongodb');
      const thought = await thoughtCollection.findOne(
        { _id: new ObjectId(postId) } as never,
        { projection: { slug: 1 } }
      );
      slug = (thought as { slug?: string })?.slug;
      if (slug) {
        publicPath = `/thought-leadership/${slug}`;
      }
    }

    const now = new Date();
    const requesterRole = session.user.role as 'Editor' | 'Author';

    const recipients = getPublishNotifyRecipients();
    const fromAddr =
      process.env.SENDGRID_FROM_EMAIL ||
      process.env.SENDGRID_ADMIN_EMAIL ||
      recipients[0] ||
      '';

    const postMeta = await loadPostSummaryForEmail(db, postId, postType);
    const postPublishFields = await loadPostPublishFieldsFromDb(db, postId, postType);

    // If there is an existing rework_requested workflow for this post + requester,
    // treat this as a rework_resubmitted instead of creating a new record.
    // Check both: requesterId matches (for direct requests) OR assignedEditorId matches (for editor working on author's post)
    const existing = await workflowCollection.findOne({
      postId,
      status: 'rework_requested',
      $or: [
        { requesterId: session.user.id },
        { assignedEditorId: session.user.id }
      ]
    });

    if (existing) {
      const finalSlug = slug || existing.slug;
      const finalPublicPath = publicPath || existing.publicPath;
      
      await workflowCollection.updateOne(
        { _id: existing._id! },
        {
          $set: {
            status: 'pending_admin_review',
            updatedAt: now,
            title,
            authorName: authorName || existing.authorName,
            editorName: editorName || existing.editorName,
            ...(finalSlug && { slug: finalSlug }),
            ...(finalPublicPath && { publicPath: finalPublicPath }),
            ...(postPublishFields.publishDate && { publishDate: postPublishFields.publishDate }),
            ...(postPublishFields.publishTime && { publishTime: postPublishFields.publishTime }),
          },
          $push: {
            history: {
              type: 'rework_resubmitted',
              message: `${requesterRole} resubmitted after rework`,
              createdAt: now,
              createdById: session.user.id,
              createdByName: session.user.name || session.user.email || ''
            }
          }
        }
      );

      // Notify admins about updated request
      if (recipients.length > 0 && fromAddr) {
        const { html, text } = buildPublishRequestEmailHtml({
          title,
          postType,
          requesterRole,
          requesterName: session.user.name || session.user.email || '',
          authorName: authorName || '',
          editorName: editorName || '',
          postMeta,
          slug: finalSlug,
          publicPath: finalPublicPath,
          isRework: true,
        });
        void sendEmail({
          to: recipients,
          from: fromAddr,
          subject: `Rework resubmitted: "${title}" (${postType})`,
          html,
          text,
        });
      }

      // Fetch featured image from the post (non-blocking)
      let featuredImage = '';
      try {
        const { ObjectId } = await import('mongodb');
        if (postId && ObjectId.isValid(postId) && postType) {
          let postCollection;
          let post: { featuredImage?: string } | null = null;

          if (postType === 'blog') {
            postCollection = db.collection('blogs');
          } else           if (postType === 'news-pr') {
            const newsPost = await db
              .collection('news_articles')
              .findOne({ _id: new ObjectId(postId) });

            if (newsPost) {
              post = newsPost as { featuredImage?: string };
              featuredImage = (newsPost as { featuredImage?: string }).featuredImage || '';
            } else {
              const prPost = await db
                .collection('press_release_articles')
                .findOne({ _id: new ObjectId(postId) });

              if (prPost) {
                post = prPost as { featuredImage?: string };
                featuredImage = (prPost as { featuredImage?: string }).featuredImage || '';
              }
            }
          } else if (postType === 'thought') {
            postCollection = db.collection('thought_leadership_articles');
          }

          if (postCollection && !post) {
            post = await postCollection.findOne({
              _id: new ObjectId(postId)
            }) as { featuredImage?: string } | null;

            if (post) {
              featuredImage = post.featuredImage || '';
            }
          }
        }
      } catch (err) {
        console.warn('Error fetching featured image for rework resubmission:', err);
      }

      // Get requester info
      const requesterName = session.user.name || session.user.email || 'Unknown';
      const requestType = requesterRole === 'Author' ? 'Review & Assign Editor Request' : 'Review & Publish Request';
      const resubmitMessage = `${requesterRole} ${requesterName} has resubmitted the ${postType} "${title}" after completing rework. Please review.`;

      // Send direct chat message from requester to all Admins
      try {
        const targets: string[] = [];
        
        // Find all admins to notify
        const admins = await db.collection('users').find({ role: 'Admin' }).toArray();
        admins.forEach(admin => {
          if (admin._id) {
            targets.push(admin._id.toString());
          }
        });

        if (targets.length > 0) {
          // Send messages to all admin targets
          await Promise.all(
            targets.map(targetUserId =>
              sendDirectWorkflowMessage({
                db,
                fromUserId: session.user.id,
                toUserId: targetUserId,
                content: resubmitMessage,
                metadata: {
                  type: 'rework_resubmitted',
                  actionType: 'Rework resubmitted',
                  postId,
                  postType,
                  taskTitle: title,
                  taskStatus: 'pending_admin_review',
                  taskType: postType,
                  title,
                  authorName: authorName || existing.authorName || '',
                  editorName: editorName || existing.editorName || '',
                  requesterName: requesterName,
                  requesterRole: requesterRole,
                  requestType: requestType,
                  ...(featuredImage && { featuredImage })
                }
              })
            )
          );
        }
      } catch (err) {
        console.warn('Failed to send direct chat message for rework resubmission:', err);
      }

      return NextResponse.json(
        {
          success: true,
          workflowRequestId: existing._id!.toString()
        },
        { status: 200 }
      );
    }

    const workflowRequest: PostWorkflowRequest = {
      postId,
      postType,
      title,
      ...(slug && { slug }),
      ...(publicPath && { publicPath }),
      ...(postPublishFields.publishDate && { publishDate: postPublishFields.publishDate }),
      ...(postPublishFields.publishTime && { publishTime: postPublishFields.publishTime }),
      authorName: authorName || '',
      editorName: editorName || '',
      requesterId: session.user.id,
      requesterName: session.user.name || session.user.email || '',
      requesterRole,
      status: 'pending_admin_review',
      history: [
        {
          type: 'request_created',
          message: `${requesterRole} requested publish`,
          createdAt: now,
          createdById: session.user.id,
          createdByName: session.user.name || session.user.email || ''
        }
      ],
      createdAt: now,
      updatedAt: now
    };

    const result = await workflowCollection.insertOne(workflowRequest);

    const requesterDisplayName = session.user.name || session.user.email || 'User';
    const requestLabel =
      requesterRole === 'Author'
        ? 'Review & Assign Editor Request'
        : 'Review & Publish Request';
    const baseMessage =
      requesterRole === 'Author'
        ? `${requesterRole} ${requesterDisplayName} has requested Admin review and editor assignment for the ${postType} "${title}".`
        : `${requesterRole} ${requesterDisplayName} has requested Admin review and publish for the ${postType} "${title}".`;

    // Notify admins about new review request (email)
    if (recipients.length > 0 && fromAddr) {
      const { html, text } = buildPublishRequestEmailHtml({
        title,
        postType,
        requesterRole,
        requesterName: requesterDisplayName,
        authorName: authorName || '',
        editorName: editorName || '',
        postMeta,
        slug,
        publicPath,
        isRework: false,
      });
      void sendEmail({
        to: recipients,
        from: fromAddr,
        subject: `New ${requestLabel}: "${title}" (${postType})`,
        html,
        text,
      });
    }

    // Fetch featured image and find author user ID (non-blocking; errors are logged but do not fail the request)
    let featuredImage = '';
    let authorUserId: string | null = null;
    try {
      const { ObjectId } = await import('mongodb');

      if (postId && ObjectId.isValid(postId) && postType) {
        let postCollection;
        let post: { featuredImage?: string; createdByRole?: string } | null = null;

        if (postType === 'blog') {
          postCollection = db.collection('blogs');
        } else if (postType === 'news-pr') {
          const newsPost = await db
            .collection('news_articles')
            .findOne({ _id: new ObjectId(postId) });

          if (newsPost) {
            post = newsPost as { featuredImage?: string; createdByRole?: string };
            featuredImage = (newsPost as { featuredImage?: string }).featuredImage || '';
          } else {
            const prPost = await db
              .collection('press_release_articles')
              .findOne({ _id: new ObjectId(postId) });

            if (prPost) {
              post = prPost as { featuredImage?: string; createdByRole?: string };
              featuredImage = (prPost as { featuredImage?: string }).featuredImage || '';
            }
          }
        } else if (postType === 'thought') {
          postCollection = db.collection('thought_leadership_articles');
        }

        if (postCollection && !post) {
          post = await postCollection.findOne({
            _id: new ObjectId(postId)
          }) as { featuredImage?: string; createdByRole?: string } | null;

          if (post) {
            featuredImage = post.featuredImage || '';
          }
        }

        // If Editor is requesting and post was created by Author, find the author's user ID
        if (requesterRole === 'Editor' && authorName && post) {
          // Check if post was created by an Author
          const postCreatedByAuthor = post.createdByRole === 'Author';
          
          if (postCreatedByAuthor) {
            // Try to find author by matching authorName with user name or email
            const author = await db.collection('users').findOne({
              $or: [
                { name: authorName },
                { email: authorName },
                { name: { $regex: new RegExp(`^${authorName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i') } }
              ],
              role: 'Author'
            });

            if (author && author._id) {
              authorUserId = author._id.toString();
            }
          }
        }
      }
    } catch (err) {
      console.warn('Error fetching featured image or author:', err);
    }

    // Get requester info
    const requesterName = session.user.name || session.user.email || 'Unknown';
    const requestType = requesterRole === 'Author' ? 'Review & Assign Editor Request' : 'Review & Publish Request';

    // Send direct chat message from requester to all Admins and Author (if Editor is requesting)
    try {
      const targets: string[] = [];
      
      // Find all admins to notify
      const admins = await db.collection('users').find({ role: 'Admin' }).toArray();
      admins
        .filter(a => a._id?.toString() !== session.user.id)
        .forEach(admin => {
          targets.push(admin._id.toString());
        });

      // If Editor is raising the request, also notify the Author (if different from requester)
      if (requesterRole === 'Editor' && authorUserId && authorUserId !== session.user.id) {
        if (!targets.includes(authorUserId)) {
          targets.push(authorUserId);
        }
      }

      // Send messages to all targets (admins + author if applicable)
      await Promise.all(
        targets.map(targetUserId =>
          sendDirectWorkflowMessage({
            db,
            fromUserId: session.user.id,
            toUserId: targetUserId,
            content: baseMessage,
            metadata: {
              type: 'publish_request',
              actionType: requestType,
              postId,
              postType,
              taskTitle: title,
              taskStatus: 'pending_admin_review',
              taskType: postType,
              title,
              authorName: authorName || '',
              editorName: editorName || '',
              requesterName: requesterName,
              requesterRole: requesterRole,
              requestType: requestType,
              ...(featuredImage && { featuredImage })
            }
          })
        )
      );
    } catch (err) {
      console.warn('Failed to send direct chat message for publish request:', err);
    }

    return NextResponse.json(
      {
        success: true,
        workflowRequestId: result.insertedId.toString()
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating workflow request:', error);
    return NextResponse.json(
      { error: 'Failed to create workflow request' },
      { status: 500 }
    );
  }
}


