import { NextRequest, NextResponse } from 'next/server'
import clientPromise from '@/lib/db/connection'
import { verifyRefreshToken, generateAccessToken } from '@/lib/auth/jwt'
import { ObjectId } from 'mongodb'

export async function POST(request: NextRequest) {
  try {
    const { refreshToken } = await request.json()

    if (!refreshToken) {
      return NextResponse.json(
        { error: 'Refresh token is required' },
        { status: 400 }
      )
    }

    // Verify refresh token
    const decoded = verifyRefreshToken(refreshToken)
    if (!decoded) {
      return NextResponse.json(
        { error: 'Invalid refresh token' },
        { status: 401 }
      )
    }

    // Connect to database
    const client = await clientPromise
    const db = client.db('8f8dd20c645f')

    // Find user and verify refresh token matches
    const user = await db.collection('users').findOne({
      _id: new ObjectId(decoded.userId),
      refreshToken: refreshToken
    })

    if (!user) {
      return NextResponse.json(
        { error: 'Invalid refresh token' },
        { status: 401 }
      )
    }

    // Generate new access token
    const newAccessToken = generateAccessToken(
      user._id.toString(),
      user.email,
      user.role
    )

    return NextResponse.json({
      accessToken: newAccessToken,
      user: {
        id: user._id.toString(),
        email: user.email,
        name: user.name,
        role: user.role,
      }
    })

  } catch (error) {
    console.error('Refresh token error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
