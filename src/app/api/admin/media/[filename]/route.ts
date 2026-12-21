import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import { BlogPost, MediaFile } from '@/lib/db/models';
import { createActionDetails, extractChangedFields, logWorkRecord } from '@/lib/utils/workRecordLogger';
import { rename, stat, unlink } from 'fs/promises';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';
import { join } from 'path';
import { getUploadsDir } from '@/lib/uploads';

// GET - Fetch single media file metadata
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ filename: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const role = (session.user as { role?: string } | undefined)?.role;
    if (!role || !['Admin', 'Editor', 'Author'].includes(role)) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const { filename } = await params;
    const decodedFilename = decodeURIComponent(filename);

    const db = await getDatabase();
    const mediaCollection = db.collection<MediaFile>('media');

    const mediaFile = await mediaCollection.findOne({ filename: decodedFilename });

    if (!mediaFile) {
      return NextResponse.json({ error: 'Media file not found' }, { status: 404 });
    }

    return NextResponse.json(mediaFile);
  } catch (error) {
    console.error('Error fetching media file:', error);
    return NextResponse.json(
      { error: 'Failed to fetch media file' },
      { status: 500 }
    );
  }
}

// PUT - Update media file metadata
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ filename: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const role = (session.user as { role?: string } | undefined)?.role;
    if (!role || !['Admin', 'Editor', 'Author'].includes(role)) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const { filename } = await params;
    const decodedFilename = decodeURIComponent(filename);
    const body = await request.json();

    const { title, caption, description, altText, tags, newFilename } = body;

    const db = await getDatabase();
    const mediaCollection = db.collection<MediaFile>('media');

    // Find the media file in database
    let mediaFile = await mediaCollection.findOne({ filename: decodedFilename });

    // If not found in database, check if file exists on disk and create DB entry
    if (!mediaFile) {
      // Check multiple possible directories
      const possibleDirs = [
        getUploadsDir('blogs'),
        getUploadsDir('testimonials'),
        getUploadsDir('service-meta')
      ];

      let filePath = getUploadsDir('blogs', decodedFilename); // Default
      let uploadsDir = getUploadsDir('blogs'); // Default
      let urlPrefix = '/uploads/blogs';

      // Find which directory contains the file
      for (const dir of possibleDirs) {
        const testPath = join(dir, decodedFilename);
        try {
          const fileStat = await stat(testPath);
          if (fileStat.isFile()) {
            filePath = testPath;
            uploadsDir = dir;
            if (dir.includes('testimonials')) {
              urlPrefix = '/uploads/testimonials';
            } else if (dir.includes('service-meta')) {
              urlPrefix = '/uploads/service-meta';
            } else {
              urlPrefix = '/uploads/blogs';
            }
            break;
          }
        } catch {
          // File not in this directory, continue
        }
      }

      try {
        // Check if file exists on disk
        const fileStat = await stat(filePath);

        if (!fileStat.isFile()) {
          return NextResponse.json({ error: 'Media file not found' }, { status: 404 });
        }

        // File exists on disk but not in DB - create DB entry
        const fileExtension = decodedFilename.split('.').pop()?.toLowerCase() || '';
        const getMimeType = (ext: string): string => {
          const mimeTypes: Record<string, string> = {
            'jpg': 'image/jpeg', 'jpeg': 'image/jpeg', 'png': 'image/png',
            'gif': 'image/gif', 'webp': 'image/webp', 'svg': 'image/svg+xml',
            'mp4': 'video/mp4', 'webm': 'video/webm', 'ogg': 'video/ogg',
            'mov': 'video/quicktime', 'avi': 'video/x-msvideo',
          };
          return mimeTypes[ext] || 'application/octet-stream';
        };

        const getFileType = (ext: string): 'image' | 'video' | 'document' => {
          const imageExts = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'];
          const videoExts = ['mp4', 'webm', 'ogg', 'mov', 'avi'];
          if (imageExts.includes(ext)) return 'image';
          if (videoExts.includes(ext)) return 'video';
          return 'document';
        };

        // Create new media file entry
        const newMediaFile: MediaFile = {
          filename: decodedFilename,
          originalName: decodedFilename,
          path: filePath,
          url: `${urlPrefix}/${decodedFilename}`,
          type: getFileType(fileExtension),
          mimeType: getMimeType(fileExtension),
          size: fileStat.size,
          uploadedBy: session.user.email || 'system',
          usedIn: [],
          createdAt: fileStat.birthtime,
          updatedAt: new Date()
        };

        // Insert into database
        const insertResult = await mediaCollection.insertOne(newMediaFile);
        // Fetch the inserted document to get the _id
        mediaFile = await mediaCollection.findOne({ _id: insertResult.insertedId });

        if (!mediaFile) {
          return NextResponse.json({ error: 'Failed to create media file entry' }, { status: 500 });
        }
      } catch (error) {
        // File doesn't exist on disk either
        console.error('File not found on disk:', error);
        return NextResponse.json({ error: 'Media file not found' }, { status: 404 });
      }
    }

    // Prepare update object
    const updateData: Partial<MediaFile> = {
      updatedAt: new Date(),
    };

    if (title !== undefined) updateData.title = title;
    if (caption !== undefined) updateData.caption = caption;
    if (description !== undefined) updateData.description = description;
    if (altText !== undefined) updateData.altText = altText;
    if (tags !== undefined) updateData.tags = tags;

    // Handle filename rename if provided
    if (newFilename && newFilename !== decodedFilename) {
      // Determine the correct directory based on current file location
      const possibleDirs = [
        getUploadsDir('blogs'),
        getUploadsDir('testimonials'),
        getUploadsDir('service-meta')
      ];

      let uploadsDir = getUploadsDir('blogs'); // Default
      let urlPrefix = '/uploads/blogs';

      // Find which directory contains the file
      for (const dir of possibleDirs) {
        const testPath = join(dir, decodedFilename);
        try {
          const fileStat = await stat(testPath);
          if (fileStat.isFile()) {
            uploadsDir = dir;
            if (dir.includes('testimonials')) {
              urlPrefix = '/uploads/testimonials';
            } else if (dir.includes('service-meta')) {
              urlPrefix = '/uploads/service-meta';
            } else {
              urlPrefix = '/uploads/blogs';
            }
            break;
          }
        } catch {
          // File not in this directory, continue
        }
      }

      const oldPath = join(uploadsDir, decodedFilename);
      const newPath = join(uploadsDir, newFilename);

      try {
        // Rename the file
        await rename(oldPath, newPath);

        // Update filename and URL in database
        updateData.filename = newFilename;
        updateData.url = `${urlPrefix}/${newFilename}`;
        updateData.path = newPath;

        // Also update originalName if it matches the old filename
        if (mediaFile.originalName === decodedFilename) {
          updateData.originalName = newFilename;
        }

        // Update all content that references the old filename
        const blogsCollection = db.collection('blogs');
        const testimonialsCollection = db.collection('testimonial_entries');
        const oldUrl = `${urlPrefix}/${decodedFilename}`;
        const newUrl = `${urlPrefix}/${newFilename}`;
        const escapedOldUrl = oldUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

        // Find all blogs that reference this image
        const blogsToUpdate = await blogsCollection.find({
          $or: [
            { featuredImage: oldUrl },
            { ogImage: oldUrl },
            { twitterImage: oldUrl },
            { content: { $regex: escapedOldUrl, $options: 'i' } }
          ]
        }).toArray();

        // Update each blog individually
        for (const blog of blogsToUpdate) {
          const updates: Partial<Pick<BlogPost, 'featuredImage' | 'ogImage' | 'twitterImage' | 'content'>> = {};

          if (blog.featuredImage === oldUrl) {
            updates.featuredImage = newUrl;
          }
          if (blog.ogImage === oldUrl) {
            updates.ogImage = newUrl;
          }
          if (blog.twitterImage === oldUrl) {
            updates.twitterImage = newUrl;
          }
          if (blog.content && blog.content.includes(oldUrl)) {
            updates.content = blog.content.replace(new RegExp(escapedOldUrl, 'gi'), newUrl);
          }

          if (Object.keys(updates).length > 0) {
            await blogsCollection.updateOne(
              { _id: blog._id },
              { $set: updates }
            );
          }
        }

        // Update testimonials if this is a testimonial file
        if (urlPrefix === '/uploads/testimonials') {
          const testimonialsToUpdate = await testimonialsCollection.find({
            $or: [
              { clientCompanyLogo: oldUrl },
              { avatar: oldUrl }
            ]
          }).toArray();

          for (const testimonial of testimonialsToUpdate) {
            const updates: Record<string, string> = {};

            if (testimonial.clientCompanyLogo === oldUrl) {
              updates.clientCompanyLogo = newUrl;
            }
            if (testimonial.avatar === oldUrl) {
              updates.avatar = newUrl;
            }

            if (Object.keys(updates).length > 0) {
              await testimonialsCollection.updateOne(
                { _id: testimonial._id },
                { $set: updates }
              );
            }
          }
        }
      } catch (error) {
        console.error('Error renaming file:', error);
        return NextResponse.json(
          { error: 'Failed to rename file' },
          { status: 500 }
        );
      }
    }

    // Store original media file for comparison
    const originalMediaFile = { ...mediaFile };

    // Update the database - use old filename to find the record
    await mediaCollection.updateOne(
      { filename: decodedFilename },
      { $set: updateData }
    );

    // Fetch updated document using the final filename
    const finalFilename = newFilename && newFilename !== decodedFilename ? newFilename : decodedFilename;
    const updatedFile = await mediaCollection.findOne({
      filename: finalFilename
    });

    // Update blog content if alt text, title, or caption changed
    if (updatedFile && (altText !== undefined || title !== undefined || caption !== undefined)) {
      try {
        const blogsCollection = db.collection('blogs');
        const imageUrl = updatedFile.url || `/uploads/blogs/${finalFilename}`;

        // Find all blogs that contain this image
        const blogsWithImage = await blogsCollection.find({
          content: { $regex: imageUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' }
        }).toArray();

        // Update each blog's content with new alt text
        for (const blog of blogsWithImage) {
          if (blog.content) {
            const imageUrlRegex = new RegExp(`<img([^>]+)src=["']${imageUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^"']*)["']([^>]*)>`, 'gi');
            let updatedContent = blog.content;
            let hasChanges = false;

            updatedContent = updatedContent.replace(imageUrlRegex, (match: string, beforeSrc: string, afterSrc: string, afterQuote: string) => {
              hasChanges = true;
              const escapedAltText = (updatedFile.altText || updatedFile.title || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

              // Check if alt already exists
              if (/alt=["'][^"']*["']/i.test(match)) {
                // Replace existing alt
                return match.replace(/alt=["'][^"']*["']/i, `alt="${escapedAltText}"`);
              } else {
                // Add alt attribute
                return `<img${beforeSrc}src="${imageUrl}${afterSrc}"${afterQuote} alt="${escapedAltText}">`;
              }
            });

            if (hasChanges) {
              await blogsCollection.updateOne(
                { _id: blog._id },
                { $set: { content: updatedContent } }
              );
            }
          }
        }
      } catch (error) {
        console.error('Error updating blog content with new alt text:', error);
        // Don't fail the request if blog update fails
      }
    }

    // Log work record
    if (session.user?.id && session.user?.name && session.user?.email && updatedFile) {
      const fieldsChanged = extractChangedFields(
        originalMediaFile as unknown as Record<string, unknown>,
        updateData as Record<string, unknown>
      );

      const actionDetails = createActionDetails(
        'update',
        updatedFile.filename,
        'media',
        fieldsChanged.length > 0 ? fieldsChanged : undefined,
        undefined
      );

      await logWorkRecord({
        userId: session.user.id,
        userName: session.user.name,
        userEmail: session.user.email,
        moduleType: 'media',
        actionType: 'update',
        objectId: updatedFile._id?.toString() || '',
        objectTitle: updatedFile.filename,
        objectSlug: updatedFile.filename,
        actionDetails,
        metadata: {
          ...(fieldsChanged.length > 0 && { fieldsChanged }),
        },
        request,
      });
    }

    return NextResponse.json({
      message: 'Media file updated successfully',
      mediaFile: updatedFile
    });
  } catch (error) {
    console.error('Error updating media file:', error);
    return NextResponse.json(
      { error: 'Failed to update media file' },
      { status: 500 }
    );
  }
}

// DELETE - Delete media file
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ filename: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const role = (session.user as { role?: string } | undefined)?.role;
    if (!role || !['Admin', 'Editor', 'Author'].includes(role)) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const { filename } = await params;
    const decodedFilename = decodeURIComponent(filename);

    const db = await getDatabase();
    const mediaCollection = db.collection<MediaFile>('media');

    // Find the media file
    const mediaFile = await mediaCollection.findOne({ filename: decodedFilename });

    if (!mediaFile) {
      return NextResponse.json({ error: 'Media file not found' }, { status: 404 });
    }

    // Delete the file from filesystem
    const filePath = getUploadsDir('blogs', decodedFilename);
    try {
      await unlink(filePath);
    } catch (error) {
      console.error('Error deleting file from filesystem:', error);
      // Continue with database deletion even if file deletion fails
    }

    // Delete from database
    await mediaCollection.deleteOne({ filename: decodedFilename });

    // Log work record
    if (session.user?.id && session.user?.name && session.user?.email && mediaFile) {
      const actionDetails = createActionDetails(
        'delete',
        mediaFile.filename,
        'media',
        undefined,
        undefined
      );
      await logWorkRecord({
        userId: session.user.id,
        userName: session.user.name,
        userEmail: session.user.email,
        moduleType: 'media',
        actionType: 'delete',
        objectId: mediaFile._id?.toString() || '',
        objectTitle: mediaFile.filename,
        objectSlug: mediaFile.filename,
        actionDetails,
        request,
      });
    }

    return NextResponse.json({ message: 'Media file deleted successfully' });
  } catch (error) {
    console.error('Error deleting media file:', error);
    return NextResponse.json(
      { error: 'Failed to delete media file' },
      { status: 500 }
    );
  }
}

