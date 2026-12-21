import { auditHelpersServer } from '@/lib/audit-server'
import { authOptions } from '@/lib/auth/config'
import clientPromise from '@/lib/db/connection'
import bcrypt from 'bcryptjs'
import { ObjectId } from 'mongodb'
import { getServerSession } from 'next-auth'
import { NextRequest, NextResponse } from 'next/server'

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)

    // Check if user is authenticated and is Admin
    if (!session || session.user.role !== 'Admin') {
      return NextResponse.json(
        { error: 'Unauthorized. Only Admin users can update users.' },
        { status: 403 }
      )
    }

    const { id: userId } = await context.params
    const { name, email, role, password } = await request.json()

    // Validate ObjectId
    if (!ObjectId.isValid(userId)) {
      return NextResponse.json(
        { error: 'Invalid user ID' },
        { status: 400 }
      )
    }

    // Validate role if provided
    if (role && !['Admin', 'Editor', 'Author'].includes(role)) {
      return NextResponse.json(
        { error: 'Invalid role. Must be Admin, Editor, or Author' },
        { status: 400 }
      )
    }

    const client = await clientPromise
    const db = client.db('8f8dd20c645f')

    // Check if user exists
    const existingUser = await db.collection('users').findOne({ _id: new ObjectId(userId) })
    if (!existingUser) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    // Prevent admin from demoting themselves or changing their own role to non-admin
    if (existingUser.email === session.user.email && role && role !== 'Admin') {
      return NextResponse.json(
        { error: 'You cannot change your own role' },
        { status: 403 }
      )
    }

    // Check if email is being changed and if it's already taken
    if (email && email !== existingUser.email) {
      const emailExists = await db.collection('users').findOne({
        email,
        _id: { $ne: new ObjectId(userId) }
      })
      if (emailExists) {
        return NextResponse.json(
          { error: 'Email already taken by another user' },
          { status: 409 }
        )
      }
    }

    // Prepare update data
    const updateData: Record<string, unknown> = {
      updatedAt: new Date()
    }

    if (name) updateData.name = name
    if (email) updateData.email = email
    if (role) updateData.role = role

    // Hash new password if provided
    if (password) {
      updateData.password = await bcrypt.hash(password, 12)
    }

    // Update user
    const result = await db.collection('users').updateOne(
      { _id: new ObjectId(userId) },
      { $set: updateData }
    )

    if (result.modifiedCount === 0) {
      return NextResponse.json(
        { error: 'No changes made' },
        { status: 400 }
      )
    }

    // Get updated user
    const updatedUser = await db.collection('users').findOne(
      { _id: new ObjectId(userId) },
      { projection: { password: 0 } }
    )

    // Create audit log for user update
    const changes = [];
    if (name) changes.push('name');
    if (email) changes.push('email');
    if (role) changes.push('role');
    if (password) changes.push('password');

    await auditHelpersServer.logEdit(
      session.user.id || 'unknown',
      session.user.name || 'Unknown User',
      session.user.email || 'unknown@example.com',
      'USER',
      userId,
      updatedUser!.name,
      `Updated user: ${updatedUser!.name} (${updatedUser!.email})`,
      {
        changes,
        previousRole: existingUser.role,
        newRole: updatedUser!.role
      }
    )

    return NextResponse.json({
      success: true,
      message: 'User updated successfully',
      user: {
        id: updatedUser!._id.toString(),
        name: updatedUser!.name,
        email: updatedUser!.email,
        role: updatedUser!.role,
        avatar: updatedUser!.name.split(' ').map((n: string) => n[0]).join('').toUpperCase()
      }
    })

  } catch (error) {
    console.error('Error updating user:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)

    // Check if user is authenticated and is Admin
    if (!session || session.user.role !== 'Admin') {
      return NextResponse.json(
        { error: 'Unauthorized. Only Admin users can delete users.' },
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

    // Check if user exists
    const user = await db.collection('users').findOne({ _id: new ObjectId(userId) })
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    // Prevent admin from deleting themselves
    if (user.email === session.user.email) {
      return NextResponse.json(
        { error: 'You cannot delete your own account' },
        { status: 403 }
      )
    }

    // Delete user
    const result = await db.collection('users').deleteOne({ _id: new ObjectId(userId) })

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { error: 'Failed to delete user' },
        { status: 500 }
      )
    }

    // Create audit log for user deletion
    await auditHelpersServer.logDelete(
      session.user.id || 'unknown',
      session.user.name || 'Unknown User',
      session.user.email || 'unknown@example.com',
      'USER',
      userId,
      user.name,
      `Deleted user: ${user.name} (${user.email})`,
      {
        deletedUserEmail: user.email,
        deletedUserRole: user.role
      }
    )

    return NextResponse.json({
      success: true,
      message: 'User deleted successfully'
    })

  } catch (error) {
    console.error('Error deleting user:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
