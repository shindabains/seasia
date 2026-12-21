import { auditHelpersServer } from '@/lib/audit-server'
import { authOptions } from '@/lib/auth/config'
import clientPromise from '@/lib/db/connection'
import bcrypt from 'bcryptjs'
import { getServerSession } from 'next-auth'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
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
        { error: 'Unauthorized. Only Admin users can view user list.' },
        { status: 403 }
      )
    }

    const client = await clientPromise
    const db = client.db('8f8dd20c645f')

    // Get query parameters
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search') || ''
    const role = searchParams.get('role') || ''
    const status = searchParams.get('status') || ''
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '100')

    // Build query filter
    const query: Record<string, unknown> = {}

    // Role filter
    if (role && role !== 'All' && ['Admin', 'Editor', 'Author'].includes(role)) {
      query.role = role
    }

    // Status filter (based on refreshToken)
    if (status && status !== 'All') {
      if (status === 'Active') {
        query.refreshToken = { $exists: true, $ne: null }
      } else if (status === 'Inactive') {
        query.$or = [
          { refreshToken: { $exists: false } },
          { refreshToken: null }
        ]
      }
    }

    // Search filter (name or email)
    if (search) {
      const searchQuery = {
        $or: [
          { name: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } }
        ]
      }

      // If status filter already exists, use $and to combine
      if (status && status !== 'All') {
        const statusQuery = status === 'Active'
          ? { refreshToken: { $exists: true, $ne: null } }
          : {
            $or: [
              { refreshToken: { $exists: false } },
              { refreshToken: null }
            ]
          }
        query.$and = [
          searchQuery,
          statusQuery
        ]
        delete query.$or
      } else {
        // Just add search query
        query.$or = searchQuery.$or
      }
    }

    // Get total count for pagination
    const total = await db.collection('users').countDocuments(query)

    // Get users with pagination
    const users = await db.collection('users')
      .find(query, { projection: { password: 0 } })
      .skip((page - 1) * limit)
      .limit(limit)
      .toArray()

    // Format users for frontend
    const formattedUsers = users.map(user => ({
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
      refreshToken: !!user.refreshToken, // Convert to boolean
      lastLogin: user.lastLogin ? new Date(user.lastLogin).toLocaleString() : null,
      createdAt: user.createdAt ? new Date(user.createdAt).toLocaleString() : null,
      updatedAt: user.updatedAt ? new Date(user.updatedAt).toLocaleString() : null,
      status: user.refreshToken ? 'Active' : 'Inactive', // Determine status based on refresh token
      avatar: user.name.split(' ').map((n: string) => n[0]).join('').toUpperCase()
    }))

    return NextResponse.json({
      success: true,
      users: formattedUsers,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })

  } catch (error) {
    console.error('Error fetching users:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    // Check if user is authenticated and is Admin
    if (!session || session.user.role !== 'Admin') {
      return NextResponse.json(
        { error: 'Unauthorized. Only Admin users can create new users.' },
        { status: 403 }
      )
    }

    const { name, email, password, role } = await request.json()

    // Validate input
    if (!name || !email || !password || !role) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    // Validate role
    if (!['Admin', 'Editor', 'Author'].includes(role)) {
      return NextResponse.json(
        { error: 'Invalid role. Must be Admin, Editor, or Author' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      )
    }

    const client = await clientPromise
    const db = client.db('8f8dd20c645f')

    // Check if user already exists
    const existingUser = await db.collection('users').findOne({ email })
    if (existingUser) {
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 409 }
      )
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12)

    // Create new user
    const newUser = {
      name,
      email,
      password: hashedPassword,
      role,
      refreshToken: null,
      lastLogin: null,
      createdAt: new Date(),
      updatedAt: new Date()
    }

    const result = await db.collection('users').insertOne(newUser)

    // Create audit log for user creation
    await auditHelpersServer.logCreate(
      session.user.id || 'unknown',
      session.user.name || 'Unknown User',
      session.user.email || 'unknown@example.com',
      'USER',
      result.insertedId.toString(),
      name,
      `Created new user: ${name} (${email}) with role ${role}`,
      { role, email }
    )

    // Return user without password
    const { password: _p, ...userWithoutPassword } = newUser
    void _p

    return NextResponse.json({
      success: true,
      message: 'User created successfully',
      user: {
        id: result.insertedId.toString(),
        ...userWithoutPassword,
        avatar: name.split(' ').map((n: string) => n[0]).join('').toUpperCase()
      }
    }, { status: 201 })

  } catch (error) {
    console.error('Error creating user:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
