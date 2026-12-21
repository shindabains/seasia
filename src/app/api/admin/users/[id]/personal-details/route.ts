import { authOptions } from '@/lib/auth/config'
import clientPromise from '@/lib/db/connection'
import { ObjectId } from 'mongodb'
import { getServerSession } from 'next-auth'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)

    // Check if user is authenticated and is Admin
    if (!session || session.user.role !== 'Admin') {
      return NextResponse.json(
        { error: 'Unauthorized. Only Admin users can view personal details.' },
        { status: 403 }
      )
    }

    const { id: userId } = await context.params

    // Validate ObjectId
    if (!ObjectId.isValid(userId)) {
      return NextResponse.json(
        { error: 'Invalid user ID' },
        { status: 400 }
      )
    }

    const client = await clientPromise
    const db = client.db('8f8dd20c645f')

    // Check if user exists in users table
    const user = await db.collection('users').findOne({ _id: new ObjectId(userId) })
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    // Determine which collection to use based on user role
    let collectionName: string
    let userIdField: string
    if (user.role === 'Admin') {
      collectionName = 'admin-offical-info'
      userIdField = 'adminId'
    } else if (user.role === 'Editor') {
      collectionName = 'editors-offical-data'
      userIdField = 'editorId'
    } else if (user.role === 'Author') {
      collectionName = 'authors-offical-data'
      userIdField = 'authorId'
    } else {
      return NextResponse.json(
        { error: 'Invalid user role' },
        { status: 400 }
      )
    }

    // Get personal details
    const personalDetails = await db.collection(collectionName).findOne({
      [userIdField]: new ObjectId(userId)
    })

    // Return user info and personal details (even if personal details don't exist)
    const personalDetailsObj = personalDetails as { _id: ObjectId; [key: string]: unknown } | null
    return NextResponse.json({
      success: true,
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role
      },
      personalDetails: personalDetailsObj ? {
        id: personalDetailsObj._id.toString(),
        userId: personalDetailsObj[userIdField]?.toString() || userId,
        avatar: personalDetailsObj.avatar || null,
        firstName: personalDetailsObj.firstName || '',
        lastName: personalDetailsObj.lastName || '',
        designation: personalDetailsObj.designation || '',
        officeEmail: personalDetailsObj.officeEmail || '',
        description: personalDetailsObj.description || '',
        createdAt: personalDetailsObj.createdAt,
        updatedAt: personalDetailsObj.updatedAt
      } : null
    })

  } catch (error) {
    console.error('Error fetching user personal details:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

