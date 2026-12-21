import { authOptions } from '@/lib/auth/config'
import clientPromise from '@/lib/db/connection'
import { ObjectId } from 'mongodb'
import { getServerSession } from 'next-auth'
import { NextRequest, NextResponse } from 'next/server'

export async function GET() {
  try {
    const session = await getServerSession(authOptions)

    // Check if user is authenticated
    if (!session || !session.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized. Please log in.' },
        { status: 401 }
      )
    }

    const client = await clientPromise
    const db = client.db('8f8dd20c645f')

    // Get user ID from session
    const userId = session.user.id

    // Validate ObjectId
    if (!ObjectId.isValid(userId)) {
      return NextResponse.json(
        { error: 'Invalid user ID' },
        { status: 400 }
      )
    }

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

    // Try to get personal details
    let personalDetails = await db.collection(collectionName).findOne({
      [userIdField]: new ObjectId(userId)
    })

    // If no personal details exist, create an empty record
    if (!personalDetails) {
      const newPersonalDetails = {
        [userIdField]: new ObjectId(userId),
        avatar: null,
        firstName: '',
        lastName: '',
        designation: '',
        officeEmail: '',
        description: '',
        createdAt: new Date(),
        updatedAt: new Date()
      }

      const result = await db.collection(collectionName).insertOne(newPersonalDetails)
      personalDetails = {
        ...newPersonalDetails,
        _id: result.insertedId
      }
    }

    // Return user info (read-only) and personal details
    const personalDetailsObj = personalDetails as { _id: ObjectId; [key: string]: unknown }
    return NextResponse.json({
      success: true,
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role
      },
      personalDetails: {
        id: personalDetailsObj._id.toString(),
        userId: (personalDetailsObj[userIdField] as ObjectId)?.toString() || userId,
        avatar: personalDetailsObj.avatar || null,
        firstName: personalDetailsObj.firstName || '',
        lastName: personalDetailsObj.lastName || '',
        designation: personalDetailsObj.designation || '',
        officeEmail: personalDetailsObj.officeEmail || '',
        description: personalDetailsObj.description || '',
        createdAt: personalDetailsObj.createdAt,
        updatedAt: personalDetailsObj.updatedAt
      }
    })

  } catch (error) {
    console.error('Error fetching personal details:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    // Check if user is authenticated
    if (!session || !session.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized. Please log in.' },
        { status: 401 }
      )
    }

    const client = await clientPromise
    const db = client.db('8f8dd20c645f')

    // Get user ID from session
    const userId = session.user.id

    // Validate ObjectId
    if (!ObjectId.isValid(userId)) {
      return NextResponse.json(
        { error: 'Invalid user ID' },
        { status: 400 }
      )
    }

    // Get update data from request body
    const { avatar, firstName, lastName, designation, officeEmail, description } = await request.json()

    // Validate that user exists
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

    // Check if personal details exist, if not create them
    let personalDetails = await db.collection(collectionName).findOne({
      [userIdField]: new ObjectId(userId)
    })

    const updateData: Record<string, unknown> = {
      updatedAt: new Date()
    }

    // Only update fields that are provided
    if (avatar !== undefined) updateData.avatar = avatar
    if (firstName !== undefined) updateData.firstName = firstName
    if (lastName !== undefined) updateData.lastName = lastName
    if (designation !== undefined) updateData.designation = designation
    if (officeEmail !== undefined) updateData.officeEmail = officeEmail
    if (description !== undefined) updateData.description = description

    if (!personalDetails) {
      // Create new personal details record
      const newPersonalDetails = {
        [userIdField]: new ObjectId(userId),
        avatar: avatar || null,
        firstName: firstName || '',
        lastName: lastName || '',
        designation: designation || '',
        officeEmail: officeEmail || '',
        description: description || '',
        createdAt: new Date(),
        updatedAt: new Date()
      }

      const result = await db.collection(collectionName).insertOne(newPersonalDetails)
      personalDetails = {
        ...newPersonalDetails,
        _id: result.insertedId
      }
    } else {
      // Update existing personal details
      await db.collection(collectionName).updateOne(
        { [userIdField]: new ObjectId(userId) },
        { $set: updateData }
      )

      // Fetch updated document
      personalDetails = await db.collection(collectionName).findOne({
        [userIdField]: new ObjectId(userId)
      })
    }

    return NextResponse.json({
      success: true,
      message: 'Personal details updated successfully',
      personalDetails: {
        id: personalDetails!._id.toString(),
        userId: ((personalDetails as { [key: string]: unknown })[userIdField] as ObjectId)?.toString() || userId,
        avatar: personalDetails!.avatar || null,
        firstName: personalDetails!.firstName || '',
        lastName: personalDetails!.lastName || '',
        designation: personalDetails!.designation || '',
        officeEmail: personalDetails!.officeEmail || '',
        description: personalDetails!.description || '',
        createdAt: personalDetails!.createdAt,
        updatedAt: personalDetails!.updatedAt
      }
    })

  } catch (error) {
    console.error('Error updating personal details:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

