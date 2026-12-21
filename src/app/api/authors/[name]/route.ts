import { getDatabase } from '@/lib/db/connection';
import { ObjectId } from 'mongodb';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ name: string }> }
) {
  try {
    const { name } = await context.params;

    if (!name) {
      return NextResponse.json(
        { error: 'Author name is required' },
        { status: 400 }
      );
    }

    const db = await getDatabase();

    // Decode the author name from URL
    const decodedName = decodeURIComponent(name).trim();
    const searchName = decodedName.toLowerCase().replace(/\s+/g, ' '); // Normalize whitespace

    // First, search in authors-offical-data table (for thought leadership authors)
    const allAuthorPersonalData = await db.collection('authors-offical-data').find({}).toArray();

    // Priority 1: Exact full name match (most precise) - normalize both sides
    let authorPersonalData = allAuthorPersonalData.find((data) => {
      const fullName = `${data.firstName || ''} ${data.lastName || ''}`.trim().replace(/\s+/g, ' ');
      return fullName.toLowerCase() === searchName;
    });

    // Priority 2: If no exact match, try matching against user's name from users collection
    if (!authorPersonalData) {
      for (const data of allAuthorPersonalData) {
        const user = await db.collection('users').findOne({
          _id: data.authorId
        });
        if (user) {
          const userName = (user.name || '').toLowerCase().replace(/\s+/g, ' ');
          const userEmail = (user.email || '').toLowerCase();
          if (userName === searchName || userEmail === searchName) {
            authorPersonalData = data;
            break;
          }
        }
      }
    }

    if (authorPersonalData) {
      // Get user information from users collection
      const user = await db.collection('users').findOne({
        _id: authorPersonalData.authorId
      });

      const fullName = `${authorPersonalData.firstName || ''} ${authorPersonalData.lastName || ''}`.trim();
      const fullNameNormalized = fullName.replace(/\s+/g, ' ').toLowerCase();
      const userNameNormalized = (user?.name || '').replace(/\s+/g, ' ').toLowerCase();

      // Verify the match is correct - must be exact match
      if (fullNameNormalized === searchName || userNameNormalized === searchName) {
        return NextResponse.json({
          success: true,
          author: {
            id: authorPersonalData._id?.toString() || '',
            userId: authorPersonalData.authorId?.toString() || '',
            avatar: authorPersonalData.avatar || null,
            firstName: authorPersonalData.firstName || '',
            lastName: authorPersonalData.lastName || '',
            fullName: fullName || user?.name || decodedName,
            designation: authorPersonalData.designation || '',
            officeEmail: authorPersonalData.officeEmail || '',
            description: authorPersonalData.description || '',
            userEmail: user?.email || '',
            userName: user?.name || ''
          }
        });
      }
    }

    // Fallback: Search in admin-offical-info, editors-offical-data, and authors-offical-data
    const allAdminPersonalData = await db.collection('admin-offical-info').find({}).toArray();
    const allEditorPersonalData = await db.collection('editors-offical-data').find({}).toArray();
    const allPersonalDetails = [...allAdminPersonalData, ...allEditorPersonalData];

    // Find matching author by checking various fields
    const personalDetails = allPersonalDetails.find((details) => {
      const detailsObj = details as { firstName?: string; lastName?: string; officeEmail?: string };
      const fullName = `${detailsObj.firstName || ''} ${detailsObj.lastName || ''}`.trim();
      const firstName = (detailsObj.firstName || '').toLowerCase();
      const lastName = (detailsObj.lastName || '').toLowerCase();
      const officeEmail = (detailsObj.officeEmail || '').toLowerCase();
      const searchName = decodedName.toLowerCase();

      return (
        fullName.toLowerCase().includes(searchName) ||
        firstName.includes(searchName) ||
        lastName.includes(searchName) ||
        officeEmail.includes(searchName) ||
        searchName.includes(firstName) ||
        searchName.includes(lastName)
      );
    });

    if (!personalDetails) {
      return NextResponse.json(
        { error: 'Author not found' },
        { status: 404 }
      );
    }

    // Get user information - determine userId field based on which collection it came from
    const detailsWithId = personalDetails as { adminId?: ObjectId; editorId?: ObjectId; authorId?: ObjectId; [key: string]: unknown };
    const userIdField = detailsWithId.adminId ? 'adminId' : 
                       detailsWithId.editorId ? 'editorId' : 
                       detailsWithId.authorId ? 'authorId' : 'userId';
    const userId = detailsWithId[userIdField] as ObjectId | undefined;
    const user = userId ? await db.collection('users').findOne({
      _id: userId
    }) : null;

    const detailsObj = detailsWithId;
    return NextResponse.json({
      success: true,
      author: {
        id: detailsObj._id?.toString() || '',
        userId: userId?.toString() || '',
        avatar: detailsObj.avatar || null,
        firstName: detailsObj.firstName || '',
        lastName: detailsObj.lastName || '',
        fullName: `${detailsObj.firstName || ''} ${detailsObj.lastName || ''}`.trim(),
        designation: detailsObj.designation || '',
        officeEmail: detailsObj.officeEmail || '',
        description: detailsObj.description || '',
        userEmail: user?.email || '',
        userName: user?.name || ''
      }
    });

  } catch (error) {
    console.error('Error fetching author details:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

