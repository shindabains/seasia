import { getDatabase } from '@/lib/db/connection';
import type { PostWorkflowRequest } from '@/lib/db/models';
import { ObjectId } from 'mongodb';

/**
 * Check if a post has been approved by admin through workflow
 * @param postId - The post ID to check
 * @param postType - The post type ('blog' | 'news-pr' | 'thought')
 * @returns true if post has been approved (status = 'approved_published'), false otherwise
 */
export async function isPostApproved(
  postId: string,
  postType: 'blog' | 'news-pr' | 'thought'
): Promise<boolean> {
  try {
    if (!ObjectId.isValid(postId)) {
      return false;
    }

    const db = await getDatabase();
    const workflowCollection = db.collection<PostWorkflowRequest>('post_workflow_requests');

    // Check if there's an approved workflow request for this post
    const approvedRequest = await workflowCollection.findOne({
      postId,
      postType,
      status: 'approved_published'
    });

    return !!approvedRequest;
  } catch (error) {
    console.error('Error checking post approval:', error);
    return false;
  }
}


























