import { authOptions } from '@/lib/auth/config'
import clientPromise from '@/lib/db/connection'
import { getServerSession } from 'next-auth'
import {  NextResponse } from 'next/server'

export async function GET() {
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
        { error: 'Unauthorized. Only Admin users can view author personal data stats.' },
        { status: 403 }
      )
    }

    const client = await clientPromise
    const db = client.db('8f8dd20c645f')

    // Get all authors
    const totalAuthors = await db.collection('users').countDocuments({
      role: 'Author'
    })

    // Get authors with personal data
    const authorsWithPersonalData = await db.collection('authors-offical-data').countDocuments({})

    // Get authors without personal data
    const authorsWithoutPersonalData = totalAuthors - authorsWithPersonalData

    // Get active authors (those with refreshToken)
    const activeAuthors = await db.collection('users').countDocuments({
      role: 'Author',
      refreshToken: { $exists: true, $ne: null }
    })

    // Get inactive authors
    const inactiveAuthors = totalAuthors - activeAuthors

    return NextResponse.json({
      success: true,
      stats: {
        totalAuthors: { value: totalAuthors },
        authorsWithPersonalData: { value: authorsWithPersonalData },
        authorsWithoutPersonalData: { value: authorsWithoutPersonalData },
        activeAuthors: { value: activeAuthors },
        inactiveAuthors: { value: inactiveAuthors }
      }
    })

  } catch (error) {
    console.error('Error fetching author personal data stats:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}



