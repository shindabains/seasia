import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import { ObjectId } from 'mongodb';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';

// Configure for large restores
export const maxDuration = 300; // 5 minutes for large restores
export const dynamic = 'force-dynamic';

// Max file size for restore (100MB)
const MAX_RESTORE_FILE_SIZE = 100 * 1024 * 1024;

export interface RestoreHistory {
  _id?: ObjectId;
  filename: string;
  restoredCollections: string[];
  restoredDocuments: number;
  restoredAt: Date;
  restoredBy: string;
  status: 'in-progress' | 'completed' | 'failed';
  error?: string;
}

interface BackupMetadata {
  timestamp: string;
  type: string;
  collections: string[];
  createdBy: string;
}

interface BackupFileStructure {
  metadata: BackupMetadata;
  data: Record<string, unknown[]>;
}

// POST - Restore database from backup file
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user?.role !== 'Admin') {
      return NextResponse.json(
        { error: 'Unauthorized. Only Admin users can restore backups.' },
        { status: 403 }
      );
    }

    const formData = await request.formData();
    const file = formData.get('file') as File;
    const restoreMode = formData.get('mode') as string || 'merge'; // 'merge' or 'overwrite'

    if (!file) {
      return NextResponse.json(
        { error: 'Backup file is required' },
        { status: 400 }
      );
    }

    // Validate file size
    if (file.size > MAX_RESTORE_FILE_SIZE) {
      return NextResponse.json(
        { error: `File too large. Maximum size is ${MAX_RESTORE_FILE_SIZE / 1024 / 1024}MB` },
        { status: 413 }
      );
    }

    // Validate file type
    if (!file.name.endsWith('.json')) {
      return NextResponse.json(
        { error: 'Invalid file type. Only JSON backup files are supported' },
        { status: 400 }
      );
    }

    // Validate restore mode
    if (!['merge', 'overwrite'].includes(restoreMode)) {
      return NextResponse.json(
        { error: 'Invalid restore mode. Must be merge or overwrite' },
        { status: 400 }
      );
    }

    // Read and parse backup file
    const fileContent = await file.text();
    let backupData: BackupFileStructure;

    try {
      backupData = JSON.parse(fileContent);
    } catch {
      return NextResponse.json(
        { error: 'Invalid backup file format' },
        { status: 400 }
      );
    }

    // Validate backup file structure
    if (!backupData.metadata || !backupData.data) {
      return NextResponse.json(
        { error: 'Invalid backup file structure' },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    const restoreHistoryCollection = db.collection<RestoreHistory>('restore_history');

    // Create restore history record
    const restoreRecord: Omit<RestoreHistory, '_id'> = {
      filename: file.name,
      restoredCollections: [],
      restoredDocuments: 0,
      restoredAt: new Date(),
      restoredBy: session.user?.email || 'Unknown',
      status: 'in-progress'
    };

    const restoreResult = await restoreHistoryCollection.insertOne(restoreRecord);
    const restoreId = restoreResult.insertedId;

    try {
      let totalDocuments = 0;
      const restoredCollections: string[] = [];
      const errors: string[] = [];

      // Restore each collection with error handling and batching
      for (const [collectionName, documents] of Object.entries(backupData.data)) {
        try {
          // Skip system collections
          if (typeof collectionName === 'string' && collectionName.startsWith('system.')) continue;

          if (!Array.isArray(documents)) {
            console.warn(`Skipping ${collectionName}: not an array`);
            continue;
          }

          if (documents.length === 0) {
            console.warn(`Skipping ${collectionName}: empty collection`);
            continue;
          }

          const collection = db.collection(collectionName);

          if (restoreMode === 'overwrite') {
            // Delete existing data before restore
            await collection.deleteMany({});
            console.warn(`Cleared ${collectionName} for overwrite`);
          }

          // Process in batches for large collections
          const BATCH_SIZE = 1000;
          const batches = Math.ceil(documents.length / BATCH_SIZE);

          for (let i = 0; i < batches; i++) {
            const start = i * BATCH_SIZE;
            const end = Math.min(start + BATCH_SIZE, documents.length);
            const batch = documents.slice(start, end) as Record<string, unknown>[];

            // Remove _id field to let MongoDB generate new ones if in merge mode
            const documentsToInsert = batch.map((doc) => {
              if (restoreMode === 'merge') {
                const { _id: _, ...rest } = doc;
                return rest;
              }
              return doc;
            });

            try {
              await collection.insertMany(documentsToInsert, { ordered: false });
              totalDocuments += documentsToInsert.length;

              if (batches > 1) {
                console.warn(`Restored batch ${i + 1}/${batches} for ${collectionName}`);
              }
            } catch (insertError) {
              console.error(`Error inserting batch ${i + 1} for ${collectionName}:`, insertError);
              // Continue with next batch even if this one fails
            }
          }

          restoredCollections.push(collectionName);
          console.warn(`Restored ${collectionName}: ${documents.length} documents`);
        } catch (collectionError) {
          const errorMsg = `Failed to restore collection ${collectionName}: ${collectionError instanceof Error ? collectionError.message : 'Unknown error'}`;
          console.error(errorMsg);
          errors.push(errorMsg);
          // Continue with next collection
        }
      }

      // Update restore history with success
      await restoreHistoryCollection.updateOne(
        { _id: restoreId },
        {
          $set: {
            status: 'completed',
            restoredCollections,
            restoredDocuments: totalDocuments
          }
        }
      );

      return NextResponse.json({
        success: true,
        message: 'Database restored successfully',
        details: {
          collections: restoredCollections.length,
          documents: totalDocuments
        }
      });
    } catch (error) {
      // Update restore history with failure
      await restoreHistoryCollection.updateOne(
        { _id: restoreId },
        {
          $set: {
            status: 'failed',
            error: error instanceof Error ? error.message : 'Unknown error'
          }
        }
      );

      throw error;
    }
  } catch (error) {
    console.error('Error restoring backup:', error);
    return NextResponse.json(
      {
        error: 'Failed to restore backup',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

// GET - Fetch restore history
export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await getDatabase();
    const restoreHistoryCollection = db.collection<RestoreHistory>('restore_history');

    const history = await restoreHistoryCollection
      .find({})
      .sort({ restoredAt: -1 })
      .limit(50)
      .toArray();

    // Format history for frontend
    const formattedHistory = history.map(item => ({
      id: item._id?.toString() || '',
      filename: item.filename,
      restoredCollections: item.restoredCollections?.length || 0,
      restoredDocuments: item.restoredDocuments || 0,
      restoredAt: item.restoredAt.toISOString(),
      restoredBy: item.restoredBy,
      status: item.status,
      error: item.error
    }));

    return NextResponse.json({
      success: true,
      history: formattedHistory
    });
  } catch (error) {
    console.error('Error fetching restore history:', error);
    return NextResponse.json(
      { error: 'Failed to fetch restore history' },
      { status: 500 }
    );
  }
}

