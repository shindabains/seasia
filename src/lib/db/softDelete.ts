/**
 * Soft Delete Utility Functions
 * Enterprise-grade soft delete implementation for MongoDB collections
 * 
 * This module provides centralized, consistent soft delete functionality
 * to prevent data leakage and ensure maintainability across the codebase.
 */

import type { Collection, Document, Filter, ObjectId } from 'mongodb';

/**
 * Query modifier to exclude soft-deleted items
 * @param query - Base MongoDB query object
 * @param includeDeleted - If true, includes deleted items (default: false)
 * @returns Query object with soft delete filter applied
 */
export function excludeDeleted<T extends Record<string, unknown>>(
  query: T,
  includeDeleted = false
): T & { isDeleted?: { $ne: boolean } } {
  if (includeDeleted) {
    // Return query as-is when including deleted items
    return query as T & { isDeleted?: { $ne: boolean } };
  }

  // Exclude soft-deleted items (handles false, null, and undefined)
  return {
    ...query,
    isDeleted: { $ne: true },
  } as T & { isDeleted?: { $ne: boolean } };
}

/**
 * Soft delete a document (marks as deleted without removing from database)
 * @param collection - MongoDB collection
 * @param id - Document ObjectId
 * @param deletedBy - Optional user ID who performed the deletion
 * @returns Update result
 */
export async function softDelete<T extends Document = Document>(
  collection: Collection<T>,
  id: ObjectId,
  deletedBy?: string
) {
  return collection.updateOne(
    { _id: id } as Filter<T>,
    {
      $set: {
        isDeleted: true,
        deletedAt: new Date(),
        ...(deletedBy && { deletedBy }),
      } as unknown as Partial<T>,
    }
  );
}

/**
 * Restore a soft-deleted document
 * @param collection - MongoDB collection
 * @param id - Document ObjectId
 * @returns Update result
 */
export async function restoreSoftDeleted<T extends Document = Document>(
  collection: Collection<T>,
  id: ObjectId
) {
  return collection.updateOne(
    { _id: id } as Filter<T>,
    {
      $set: {
        isDeleted: false,
        deletedAt: null,
        deletedBy: null,
      } as unknown as Partial<T>,
    }
  );
}

/**
 * Permanently delete a soft-deleted document
 * Use with caution - this is a hard delete operation
 * @param collection - MongoDB collection
 * @param id - Document ObjectId
 * @returns Delete result
 */
export async function permanentDelete<T extends Document = Document>(
  collection: Collection<T>,
  id: ObjectId
) {
  // First verify it's soft-deleted
  const doc = await collection.findOne({ _id: id } as Filter<T>);
  if (!doc) {
    throw new Error('Document not found');
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  if (!(doc as any).isDeleted) {
    throw new Error('Document is not soft-deleted. Use soft delete first.');
  }

  return collection.deleteOne({ _id: id } as Filter<T>);
}

/**
 * Query builder for fetching only soft-deleted items
 * @param query - Base MongoDB query object
 * @returns Query object filtered for deleted items only
 */
export function onlyDeleted<T extends Record<string, unknown>>(
  query: T = {} as T
): T & { isDeleted: boolean } {
  return {
    ...query,
    isDeleted: true,
  } as T & { isDeleted: boolean };
}



