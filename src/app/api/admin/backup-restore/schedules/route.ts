import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import { ObjectId } from 'mongodb';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';

export interface BackupSchedule {
  _id?: ObjectId;
  name: string;
  frequency: 'daily' | 'weekly' | 'monthly';
  time: string;
  isActive: boolean;
  lastRun?: Date;
  nextRun?: Date;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
}

// Calculate next run time based on frequency and time
function calculateNextRun(frequency: string, time: string, lastRun?: Date): Date {
  const now = lastRun || new Date();
  const [hours, minutes] = time.split(':').map(Number);

  const nextRun = new Date(now);
  nextRun.setHours(hours, minutes, 0, 0);

  switch (frequency) {
    case 'daily':
      // If the time has already passed today, schedule for tomorrow
      if (nextRun <= now) {
        nextRun.setDate(nextRun.getDate() + 1);
      }
      break;
    case 'weekly':
      // Schedule for next week if time has passed
      if (nextRun <= now) {
        nextRun.setDate(nextRun.getDate() + 7);
      }
      break;
    case 'monthly':
      // Schedule for next month if time has passed
      if (nextRun <= now) {
        nextRun.setMonth(nextRun.getMonth() + 1);
      }
      break;
  }

  return nextRun;
}

// GET - Fetch all backup schedules
export async function GET(_request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await getDatabase();
    const schedulesCollection = db.collection<BackupSchedule>('backup_schedules');

    const schedules = await schedulesCollection
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    // Format schedules for frontend
    const formattedSchedules = schedules.map(schedule => ({
      id: schedule._id?.toString() || '',
      name: schedule.name,
      frequency: schedule.frequency,
      time: schedule.time,
      isActive: schedule.isActive,
      lastRun: schedule.lastRun?.toISOString() || undefined,
      nextRun: schedule.nextRun?.toISOString() || undefined,
      createdAt: schedule.createdAt.toISOString(),
      updatedAt: schedule.updatedAt.toISOString()
    }));

    return NextResponse.json({
      success: true,
      schedules: formattedSchedules
    });
  } catch (error) {
    console.error('Error fetching backup schedules:', error);
    return NextResponse.json(
      { error: 'Failed to fetch backup schedules' },
      { status: 500 }
    );
  }
}

// POST - Create a new backup schedule
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user?.role !== 'Admin') {
      return NextResponse.json(
        { error: 'Unauthorized. Only Admin users can create backup schedules.' },
        { status: 403 }
      );
    }

    const { name, frequency, time, isActive } = await request.json();

    if (!name || !frequency || !time) {
      return NextResponse.json(
        { error: 'Name, frequency, and time are required' },
        { status: 400 }
      );
    }

    if (!['daily', 'weekly', 'monthly'].includes(frequency)) {
      return NextResponse.json(
        { error: 'Invalid frequency. Must be daily, weekly, or monthly' },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    const schedulesCollection = db.collection<BackupSchedule>('backup_schedules');

    const now = new Date();
    const nextRun = calculateNextRun(frequency, time);

    const newSchedule: Omit<BackupSchedule, '_id'> = {
      name,
      frequency,
      time,
      isActive: isActive ?? true,
      nextRun,
      createdAt: now,
      updatedAt: now,
      createdBy: session.user?.email || 'Unknown'
    };

    const result = await schedulesCollection.insertOne(newSchedule);

    return NextResponse.json({
      success: true,
      message: 'Backup schedule created successfully',
      schedule: {
        id: result.insertedId.toString(),
        ...newSchedule,
        nextRun: nextRun.toISOString(),
        createdAt: now.toISOString(),
        updatedAt: now.toISOString()
      }
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating backup schedule:', error);
    return NextResponse.json(
      { error: 'Failed to create backup schedule' },
      { status: 500 }
    );
  }
}

// PUT - Update a backup schedule
export async function PUT(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user?.role !== 'Admin') {
      return NextResponse.json(
        { error: 'Unauthorized. Only Admin users can update backup schedules.' },
        { status: 403 }
      );
    }

    const { id, name, frequency, time, isActive } = await request.json();

    if (!id) {
      return NextResponse.json(
        { error: 'Schedule ID is required' },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    const schedulesCollection = db.collection<BackupSchedule>('backup_schedules');

    const updateData: Partial<BackupSchedule> = {
      updatedAt: new Date()
    };

    if (name !== undefined) updateData.name = name;
    if (frequency !== undefined) updateData.frequency = frequency;
    if (time !== undefined) updateData.time = time;
    if (isActive !== undefined) updateData.isActive = isActive;

    // Recalculate next run if frequency or time changed
    if (frequency !== undefined || time !== undefined) {
      const schedule = await schedulesCollection.findOne({ _id: new ObjectId(id) });
      if (schedule) {
        const newFrequency = frequency || schedule.frequency;
        const newTime = time || schedule.time;
        updateData.nextRun = calculateNextRun(newFrequency, newTime, schedule.lastRun);
      }
    }

    const result = await schedulesCollection.updateOne(
      { _id: new ObjectId(id) },
      { $set: updateData }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json(
        { error: 'Schedule not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Backup schedule updated successfully'
    });
  } catch (error) {
    console.error('Error updating backup schedule:', error);
    return NextResponse.json(
      { error: 'Failed to update backup schedule' },
      { status: 500 }
    );
  }
}

// DELETE - Delete a backup schedule
export async function DELETE(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user?.role !== 'Admin') {
      return NextResponse.json(
        { error: 'Unauthorized. Only Admin users can delete backup schedules.' },
        { status: 403 }
      );
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'Schedule ID is required' },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    const schedulesCollection = db.collection<BackupSchedule>('backup_schedules');

    const result = await schedulesCollection.deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { error: 'Schedule not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Backup schedule deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting backup schedule:', error);
    return NextResponse.json(
      { error: 'Failed to delete backup schedule' },
      { status: 500 }
    );
  }
}

