import { authOptions } from '@/lib/auth/config'
import clientPromise from '@/lib/db/connection'
import { ObjectId } from 'mongodb'
import { getServerSession } from 'next-auth'
import { NextRequest, NextResponse } from 'next/server'

// GET all authors with their personal data
export async function GET() {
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

    // Get all authors from users collection
    const authors = await db.collection('users').find({
      role: 'Author'
    }).toArray()

    // Get all author personal data
    const authorPersonalData = await db.collection('authors-offical-data').find({}).toArray()

    // Create a map of userId to personal data
    const personalDataMap = new Map()
    authorPersonalData.forEach((data) => {
      personalDataMap.set(data.authorId.toString(), data)
    })

    // Combine authors with their personal data
    const authorsWithPersonalData = authors.map((author) => {
      const personalData = personalDataMap.get(author._id.toString())
      return {
        id: author._id.toString(),
        name: author.name,
        email: author.email,
        role: author.role,
        status: author.refreshToken ? 'Active' : 'Inactive',
        createdAt: author.createdAt,
        personalData: personalData ? {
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
        } : null
      }
    })

    return NextResponse.json({
      success: true,
      authors: authorsWithPersonalData
    })

  } catch (error) {
    console.error('Error fetching author personal data:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST - Create personal data for an author
export async function POST(request: NextRequest) {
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
        { error: 'Unauthorized. Only Admin users can create author personal data.' },
        { status: 403 }
      )
    }

    const client = await clientPromise
    const db = client.db('8f8dd20c645f')

    const { authorId, avatar, firstName, lastName, designation, officeEmail, description } = await request.json()

    // Validate authorId
    if (!authorId || !ObjectId.isValid(authorId)) {
      return NextResponse.json(
        { error: 'Invalid author ID' },
        { status: 400 }
      )
    }

    // Check if author exists and is actually an Author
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

    // Check if personal data already exists
    const existingData = await db.collection('authors-offical-data').findOne({
      authorId: new ObjectId(authorId)
    })

    if (existingData) {
      return NextResponse.json(
        { error: 'Personal data already exists for this author. Use PUT to update.' },
        { status: 409 }
      )
    }

    // Create new personal data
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

    const createdData = await db.collection('authors-offical-data').findOne({
      _id: result.insertedId
    })

    return NextResponse.json({
      success: true,
      message: 'Author personal data created successfully',
      personalData: {
        id: createdData!._id.toString(),
        authorId: createdData!.authorId.toString(),
        avatar: createdData!.avatar || null,
        firstName: createdData!.firstName || '',
        lastName: createdData!.lastName || '',
        designation: createdData!.designation || '',
        officeEmail: createdData!.officeEmail || '',
        description: createdData!.description || '',
        createdAt: createdData!.createdAt,
        updatedAt: createdData!.updatedAt
      }
    })

  } catch (error) {
    console.error('Error creating author personal data:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}



