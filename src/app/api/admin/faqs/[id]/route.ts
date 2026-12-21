import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import { BlogPost, FAQ } from '@/lib/db/models';
import { createActionDetails, extractChangedFields, logWorkRecord } from '@/lib/utils/workRecordLogger';
import { ObjectId } from 'mongodb';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await getDatabase();
    const faqsCollection = db.collection<FAQ>('faqs');

    const resolvedParams = await params;
    const id = resolvedParams.id;

    const getFilter: Record<string, unknown> = { _id: new ObjectId(id) };
    const faq = await faqsCollection.findOne(getFilter);

    if (!faq) {
      return NextResponse.json(
        { error: 'FAQ not found' },
        { status: 404 }
      );
    }

    // Convert ObjectId to string for JSON serialization
    const faqWithStringId = {
      ...faq,
      id: faq._id?.toString() || '',
      _id: undefined,
      createdAt: faq.createdAt.toISOString(),
      updatedAt: faq.updatedAt.toISOString()
    };

    return NextResponse.json({
      success: true,
      faq: faqWithStringId
    });
  } catch (error) {
    console.error('Error fetching FAQ:', error);
    return NextResponse.json(
      { error: 'Failed to fetch FAQ' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await getDatabase();
    const faqsCollection = db.collection<FAQ>('faqs');
    const blogsCollection = db.collection<BlogPost>('blogs');
    const newsArticlesCollection = db.collection<BlogPost>('news_articles');
    const thoughtLeadershipArticlesCollection = db.collection<BlogPost>('thought_leadership_articles');

    const resolvedParams = await params;
    const id = resolvedParams.id;

    const body = await request.json();
    const { questions, mappedTo, mappedToBlogId, status, schemaEnabled, schemaMarkup, author } = body;

    // Validate required fields
    if (!questions || !Array.isArray(questions) || questions.length === 0) {
      return NextResponse.json(
        { error: 'Questions array is required' },
        { status: 400 }
      );
    }

    // Validate that at least one question-answer pair is complete
    const hasValidQA = questions.some(q => q.question?.trim() && q.answer?.trim());
    if (!hasValidQA) {
      return NextResponse.json(
        { error: 'At least one complete question and answer pair is required' },
        { status: 400 }
      );
    }

    // Get blog post info if mapped to determine author/editor
    let postAuthor: string | undefined = undefined;
    let postEditor: string | undefined = undefined;
    let mappedPost: BlogPost | null = null;

    // Validate blog existence if mappedToBlogId is provided
    if (mappedToBlogId) {
      if (!ObjectId.isValid(mappedToBlogId)) {
        return NextResponse.json(
          { error: 'Invalid blog ID format' },
          { status: 400 }
        );
      }
      const contentFilter: Record<string, unknown> = { _id: new ObjectId(mappedToBlogId) };
      // Check all three collections
      const [blog, newsPr, thoughtLeadership] = await Promise.all([
        blogsCollection.findOne(contentFilter),
        newsArticlesCollection.findOne(contentFilter),
        thoughtLeadershipArticlesCollection.findOne(contentFilter)
      ]);

      mappedPost = blog || newsPr || thoughtLeadership || null;

      if (!mappedPost) {
        return NextResponse.json(
          { error: 'The specified content does not exist. Please select valid content.' },
          { status: 400 }
        );
      }

      // Auto-update author and editor from the mapped post (always override)
      postAuthor = mappedPost.author || undefined;
      postEditor = mappedPost.editor || undefined;
    }

    // Validate blog existence if mappedTo (slug) is provided
    if (mappedTo && !mappedPost) {
      // Check all three collections by slug
      const [blog, newsPr, thoughtLeadership] = await Promise.all([
        blogsCollection.findOne({ slug: mappedTo }),
        newsArticlesCollection.findOne({ slug: mappedTo }),
        thoughtLeadershipArticlesCollection.findOne({ slug: mappedTo })
      ]);

      mappedPost = blog || newsPr || thoughtLeadership || null;

      if (!mappedPost) {
        return NextResponse.json(
          { error: 'The specified content slug does not exist. Please select valid content.' },
          { status: 400 }
        );
      }

      // Auto-update author and editor from the mapped post (always override)
      postAuthor = mappedPost.author || undefined;
      postEditor = mappedPost.editor || undefined;
    }

    const currentUserIdentity = session.user?.name || session.user?.email || 'Unknown';

    const updateData: Partial<FAQ> = {
      questions,
      mappedTo,
      mappedToBlogId,
      status,
      schemaEnabled,
      schemaMarkup,
      // Always use post author/editor if mapped to a post, otherwise use provided author or keep existing
      ...(postAuthor ? { author: postAuthor } : (author ? { author } : {})),
      // Always use post editor if mapped to a post, otherwise use current user
      editor: postEditor || currentUserIdentity,
      updatedAt: new Date()
    };

    // Get existing FAQ for comparison
    const existingFAQ = await faqsCollection.findOne({ _id: new ObjectId(id) } as Record<string, unknown>);
    if (!existingFAQ) {
      return NextResponse.json(
        { error: 'FAQ not found' },
        { status: 404 }
      );
    }

    const updateFilter: Record<string, unknown> = { _id: new ObjectId(id) };
    const result = await faqsCollection.updateOne(updateFilter, { $set: updateData });

    if (result.matchedCount === 0) {
      return NextResponse.json(
        { error: 'FAQ not found' },
        { status: 404 }
      );
    }

    // Log work record
    if (session.user?.id && session.user?.name && session.user?.email) {
      const previousStatus = existingFAQ.status;
      const newStatus = status || existingFAQ.status;
      const statusChange = previousStatus !== newStatus ? `${previousStatus} → ${newStatus}` : undefined;
      
      let actionType: 'update' | 'publish' | 'draft' = 'update';
      if (statusChange) {
        if (newStatus === 'Active') actionType = 'publish';
        else if (newStatus === 'Draft' || newStatus === 'Inactive') actionType = 'draft';
      }

      const fieldsChanged = extractChangedFields(
        existingFAQ as unknown as Record<string, unknown>,
        updateData as Record<string, unknown>
      );

      const firstQuestion = questions.find(q => q.question?.trim())?.question || existingFAQ.questions?.[0]?.question || 'FAQ';
      const actionDetails = createActionDetails(
        actionType,
        firstQuestion,
        'faq',
        fieldsChanged.length > 0 ? fieldsChanged : undefined,
        statusChange
      );

      await logWorkRecord({
        userId: session.user.id,
        userName: session.user.name,
        userEmail: session.user.email,
        moduleType: 'faq',
        actionType,
        objectId: id,
        objectTitle: firstQuestion,
        objectSlug: existingFAQ.slug,
        actionDetails,
        metadata: {
          ...(fieldsChanged.length > 0 && { fieldsChanged }),
          ...(statusChange && { status: statusChange }),
        },
        request,
      });
    }

    return NextResponse.json({
      success: true,
      message: 'FAQ updated successfully'
    });
  } catch (error) {
    console.error('Error updating FAQ:', error);
    return NextResponse.json(
      { error: 'Failed to update FAQ' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await getDatabase();
    const faqsCollection = db.collection<FAQ>('faqs');

    const resolvedParams = await params;
    const id = resolvedParams.id;

    // Get FAQ before deletion for logging
    const faq = await faqsCollection.findOne({ _id: new ObjectId(id) } as Record<string, unknown>);
    if (!faq) {
      return NextResponse.json(
        { error: 'FAQ not found' },
        { status: 404 }
      );
    }

    const deleteFilter: Record<string, unknown> = { _id: new ObjectId(id) };
    const result = await faqsCollection.deleteOne(deleteFilter);

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { error: 'FAQ not found' },
        { status: 404 }
      );
    }

    // Log work record
    if (session.user?.id && session.user?.name && session.user?.email) {
      const firstQuestion = faq.questions?.[0]?.question || 'FAQ';
      const actionDetails = createActionDetails(
        'delete',
        firstQuestion,
        'faq',
        undefined,
        undefined
      );
      await logWorkRecord({
        userId: session.user.id,
        userName: session.user.name,
        userEmail: session.user.email,
        moduleType: 'faq',
        actionType: 'delete',
        objectId: id,
        objectTitle: firstQuestion,
        objectSlug: faq.slug,
        actionDetails,
        request: _request,
      });
    }

    return NextResponse.json({
      success: true,
      message: 'FAQ deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting FAQ:', error);
    return NextResponse.json(
      { error: 'Failed to delete FAQ' },
      { status: 500 }
    );
  }
}
