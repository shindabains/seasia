import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import { ObjectId } from 'mongodb';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';

// Configure for large backups
export const maxDuration = 300; // 5 minutes for large backups
export const dynamic = 'force-dynamic';

export interface DatabaseBackup {
  _id?: ObjectId;
  filename: string;
  size: number;
  collections: string[];
  createdAt: Date;
  createdBy: string;
  status: 'in-progress' | 'completed' | 'failed';
  type: 'manual' | 'scheduled';
  error?: string;
}

interface BackupMetadata {
  timestamp: string;
  type: string;
  collections: string[];
  createdBy: string;
}

interface BackupDataStructure {
  metadata: BackupMetadata;
  data: Record<string, unknown[]>;
}

// POST - Create a manual database backup
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user?.role !== 'Admin') {
      return NextResponse.json(
        { error: 'Unauthorized. Only Admin users can create backups.' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { type = 'full' } = body;

    if (type !== 'full') {
      return NextResponse.json(
        { error: 'Only full backup is currently supported' },
        { status: 400 }
      );
    }

    const db = await getDatabase();

    // Get all collections
    const collections = await db.listCollections().toArray();
    const collectionNames = collections.map(c => c.name).filter(name => !name.startsWith('system.'));

    // Create backup metadata
    const timestamp = new Date();
    const filename = `backup_${timestamp.toISOString().replace(/[:.]/g, '-')}.json`;

    const backupData: BackupDataStructure = {
      metadata: {
        timestamp: timestamp.toISOString(),
        type,
        collections: collectionNames,
        createdBy: session.user?.email || 'Unknown'
      },
      data: {}
    };

    // Backup each collection with error handling
    let totalSize = 0;
    let totalDocuments = 0;
    const errors: string[] = [];

    for (const collectionName of collectionNames) {
      try {
        const collection = db.collection(collectionName);
        const documents = await collection.find({}).toArray();
        backupData.data[collectionName] = documents;
        totalSize += JSON.stringify(documents).length;
        totalDocuments += documents.length;

        // Log progress for large collections
        if (documents.length > 1000) {
          console.warn(`Backed up ${collectionName}: ${documents.length} documents`);
        }
      } catch (collectionError) {
        const errorMsg = `Failed to backup collection ${collectionName}: ${collectionError instanceof Error ? collectionError.message : 'Unknown error'}`;
        console.error(errorMsg);
        errors.push(errorMsg);
      }
    }

    // Check if backup is too large
    const MAX_BACKUP_SIZE = 100 * 1024 * 1024; // 100MB
    if (totalSize > MAX_BACKUP_SIZE) {
      console.warn(`Backup size (${(totalSize / 1024 / 1024).toFixed(2)}MB) is very large`);
    }

    console.warn(`Backup complete: ${totalDocuments} documents from ${collectionNames.length} collections, ${(totalSize / 1024 / 1024).toFixed(2)}MB`);

    // Store backup metadata in database
    const backupsCollection = db.collection<DatabaseBackup>('database_backups');
    const backupRecord: Omit<DatabaseBackup, '_id'> = {
      filename,
      size: totalSize,
      collections: collectionNames,
      createdAt: timestamp,
      createdBy: session.user?.email || 'Unknown',
      status: 'completed',
      type: 'manual'
    };

    await backupsCollection.insertOne(backupRecord);

    // In a production environment, you would store this in S3, Azure Blob Storage, etc.
    // For now, we'll return it as a downloadable JSON file
    const backupJson = JSON.stringify(backupData, null, 2);

    return new NextResponse(backupJson, {
      headers: {
        'Content-Type': 'application/json',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Content-Length': Buffer.byteLength(backupJson, 'utf8').toString(),
      },
    });
  } catch (error) {
    console.error('Error creating backup:', error);

    // Log failed backup attempt
    try {
      const db = await getDatabase();
      const backupsCollection = db.collection<DatabaseBackup>('database_backups');
      await backupsCollection.insertOne({
        filename: `backup_failed_${new Date().toISOString()}.json`,
        size: 0,
        collections: [],
        createdAt: new Date(),
        createdBy: 'System',
        status: 'failed',
        type: 'manual',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    } catch (logError) {
      console.error('Error logging failed backup:', logError);
    }

    return NextResponse.json(
      { error: 'Failed to create backup' },
      { status: 500 }
    );
  }
}

// GET - Fetch backup history
export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await getDatabase();
    const backupsCollection = db.collection<DatabaseBackup>('database_backups');

    const backups = await backupsCollection
      .find({})
      .sort({ createdAt: -1 })
      .limit(50)
      .toArray();

    // Format backups for frontend
    const formattedBackups = backups.map(backup => ({
      id: backup._id?.toString() || '',
      filename: backup.filename,
      size: backup.size ? `${(backup.size / (1024 * 1024)).toFixed(2)} MB` : 'Unknown',
      collections: backup.collections?.length || 0,
      createdAt: backup.createdAt.toISOString(),
      createdBy: backup.createdBy,
      status: backup.status,
      type: backup.type,
      error: backup.error
    }));

    return NextResponse.json({
      success: true,
      backups: formattedBackups
    });
  } catch (error) {
    console.error('Error fetching backup history:', error);
    return NextResponse.json(
      { error: 'Failed to fetch backup history' },
      { status: 500 }
    );
  }
}

