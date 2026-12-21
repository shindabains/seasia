import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import clientPromise from '@/lib/db/connection'
import { authOptions } from '@/lib/auth/config'

export async function POST() {
  try {
    const session = await getServerSession(authOptions)

    // Check if user is authenticated and is Admin
    if (!session || session.user.role !== 'Admin') {
      return NextResponse.json(
        { error: 'Unauthorized. Only Admin users can run migrations.' },
        { status: 403 }
      )
    }

    const client = await clientPromise
    const db = client.db('8f8dd20c645f')

    // Get all FAQs that need migration (those without mappedToBlogId but with mappedTo)
    const faqsToMigrate = await db.collection('faqs')
      .find({
        mappedToBlogId: { $in: [null, ""] },
        mappedTo: { $exists: true, $nin: [null, ""] }
      })
      .toArray()


    const migrationResults = []

    for (const faq of faqsToMigrate) {
      try {
        // Try to find matching blog by title
        const blog = await db.collection('blogs').findOne({
          title: { $regex: faq.mappedTo, $options: 'i' }
        })

        if (blog) {
          // Update FAQ with proper blog mapping
          await db.collection('faqs').updateOne(
            { _id: faq._id },
            { 
              $set: { 
                mappedToBlogId: blog._id.toString(),
                updatedAt: new Date()
              } 
            }
          )

          migrationResults.push({
            faqId: faq._id.toString(),
            question: faq.question,
            mappedTo: faq.mappedTo,
            blogId: blog._id.toString(),
            blogTitle: blog.title,
            success: true
          })

        } else {
          migrationResults.push({
            faqId: faq._id.toString(),
            question: faq.question,
            mappedTo: faq.mappedTo,
            success: false,
            error: 'No matching blog found'
          })

        }
      } catch (error) {
        migrationResults.push({
          faqId: faq._id.toString(),
          question: faq.question,
          mappedTo: faq.mappedTo,
          success: false,
          error: error instanceof Error ? error.message : 'Unknown error'
        })
      }
    }

    const successCount = migrationResults.filter(r => r.success).length
    const failCount = migrationResults.filter(r => !r.success).length

    return NextResponse.json({
      success: true,
      message: `Migration completed. ${successCount} FAQs migrated successfully, ${failCount} failed.`,
      results: migrationResults,
      summary: {
        total: faqsToMigrate.length,
        successful: successCount,
        failed: failCount
      }
    })

  } catch (error) {
    console.error('Migration error:', error)
    return NextResponse.json(
      { error: 'Migration failed' },
      { status: 500 }
    )
  }
}