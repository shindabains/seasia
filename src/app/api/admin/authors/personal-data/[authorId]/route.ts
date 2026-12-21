import { authOptions } from '@/lib/auth/config'
import clientPromise from '@/lib/db/connection'
import { ObjectId } from 'mongodb'
import { getServerSession } from 'next-auth'
import { NextRequest, NextResponse } from 'next/server'

// GET personal data for a specific author
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ authorId: string }> }
) {
  try {
    const session = await getServerSession(authOptions)

    // Check if user is authenticated
    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized. Please log in.' },
        { status: 401 }
      )
    }

    // Allow both Admin and Editor to view author personal data (Editors need to select authors in blog editor)
    if (session.user.role !== 'Admin' && session.user.role !== 'Editor') {
      return NextResponse.json(
        { error: 'Unauthorized. Only Admin and Editor users can view author personal data.' },
        { status: 403 }
      )
    }

    const client = await clientPromise
    const db = client.db('8f8dd20c645f')

    const resolvedParams = await params
    const { authorId } = resolvedParams

    // Validate ObjectId
    if (!ObjectId.isValid(authorId)) {
      return NextResponse.json(
        { error: 'Invalid author ID' },
        { status: 400 }
      )
    }

    // Check if author exists
    const author = await db.collection('users').findOne({
      _id: new ObjectId(authorId),
      role: 'Author'
    })

    if (!author) {
      return NextResponse.json(
        { error: 'Author not found' },
        { status: 404 }
      )
    }

    // Get personal data
    const personalData = await db.collection('authors-offical-data').findOne({
      authorId: new ObjectId(authorId)
    })

    if (!personalData) {
      return NextResponse.json({
        success: true,
        author: {
          id: author._id.toString(),
          name: author.name,
          email: author.email,
          role: author.role
        },
        personalData: null
      })
    }

    return NextResponse.json({
      success: true,
      author: {
        id: author._id.toString(),
        name: author.name,
        email: author.email,
        role: author.role
      },
      personalData: {
        id: personalData._id.toString(),
        authorId: personalData.authorId.toString(),
        avatar: personalData.avatar || null,
        firstName: personalData.firstName || '',
        lastName: personalData.lastName || '',
        designation: personalData.designation || '',
        officeEmail: personalData.officeEmail || '',
        description: personalData.description || '',
        createdAt: personalData.createdAt,
        updatedAt: personalData.updatedAt
      }
    })

  } catch (error) {
    console.error('Error fetching author personal data:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// PUT - Update personal data for an author
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ authorId: string }> }
) {
  try {
    const session = await getServerSession(authOptions)

    // Check if user is authenticated and is Admin
    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized. Please log in.' },
        { status: 401 }
      )
    }

    if (session.user.role !== 'Admin') {
      return NextResponse.json(
        { error: 'Unauthorized. Only Admin users can update author personal data.' },
        { status: 403 }
      )
    }

    const client = await clientPromise
    const db = client.db('8f8dd20c645f')

    const resolvedParams = await params
    const { authorId } = resolvedParams

    // Validate ObjectId
    if (!ObjectId.isValid(authorId)) {
      return NextResponse.json(
        { error: 'Invalid author ID' },
        { status: 400 }
      )
    }

    // Check if author exists
    const author = await db.collection('users').findOne({
      _id: new ObjectId(authorId),
      role: 'Author'
    })

    if (!author) {
      return NextResponse.json(
        { error: 'Author not found' },
        { status: 404 }
      )
    }

    // Get update data from request body
    const { avatar, firstName, lastName, designation, officeEmail, description } = await request.json()

    // Check if personal data exists
    let personalData = await db.collection('authors-offical-data').findOne({
      authorId: new ObjectId(authorId)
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

    if (!personalData) {
      // Create new personal data record
      const newPersonalData = {
        authorId: new ObjectId(authorId),
        avatar: avatar || null,
        firstName: firstName || '',
        lastName: lastName || '',
        designation: designation || '',
        officeEmail: officeEmail || '',
        description: description || '',
        createdAt: new Date(),
        updatedAt: new Date()
      }

      const result = await db.collection('authors-offical-data').insertOne(newPersonalData)
      personalData = {
        ...newPersonalData,
        _id: result.insertedId
      }
    } else {
      // Update existing personal data
      await db.collection('authors-offical-data').updateOne(
        { authorId: new ObjectId(authorId) },
        { $set: updateData }
      )

      // Fetch updated document
      personalData = await db.collection('authors-offical-data').findOne({
        authorId: new ObjectId(authorId)
      })
    }

    return NextResponse.json({
      success: true,
      message: 'Author personal data updated successfully',
      personalData: {
        id: personalData!._id.toString(),
        authorId: personalData!.authorId.toString(),
        avatar: personalData!.avatar || null,
        firstName: personalData!.firstName || '',
        lastName: personalData!.lastName || '',
        designation: personalData!.designation || '',
        officeEmail: personalData!.officeEmail || '',
        description: personalData!.description || '',
        createdAt: personalData!.createdAt,
        updatedAt: personalData!.updatedAt
      }
    })

  } catch (error) {
    console.error('Error updating author personal data:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// DELETE - Delete personal data for an author
export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ authorId: string }> }
) {
  try {
    const session = await getServerSession(authOptions)

    // Check if user is authenticated and is Admin
    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized. Please log in.' },
        { status: 401 }
      )
    }

    if (session.user.role !== 'Admin') {
      return NextResponse.json(
        { error: 'Unauthorized. Only Admin users can delete author personal data.' },
        { status: 403 }
      )
    }

    const client = await clientPromise
    const db = client.db('8f8dd20c645f')

    const resolvedParams = await params
    const { authorId } = resolvedParams

    // Validate ObjectId
    if (!ObjectId.isValid(authorId)) {
      return NextResponse.json(
        { error: 'Invalid author ID' },
        { status: 400 }
      )
    }

    // Check if personal data exists
    const personalData = await db.collection('authors-offical-data').findOne({
      authorId: new ObjectId(authorId)
    })

    if (!personalData) {
      return NextResponse.json(
        { error: 'Personal data not found for this author' },
        { status: 404 }
      )
    }

    // Delete personal data
    await db.collection('authors-offical-data').deleteOne({
      authorId: new ObjectId(authorId)
    })

    return NextResponse.json({
      success: true,
      message: 'Author personal data deleted successfully'
    })

  } catch (error) {
    console.error('Error deleting author personal data:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

