import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import { BlogPost, MediaFile, ServiceMeta, TestimonialEntry } from '@/lib/db/models';
import { readdir, stat } from 'fs/promises';
import sizeOf from 'image-size';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';
import { join } from 'path';
import { getUploadsDir } from '@/lib/uploads';

interface MediaItem {
  filename: string;
  originalName: string;
  path: string;
  url: string;
  type: 'image' | 'video' | 'document';
  mimeType: string;
  size: number;
  dimensions?: {
    width: number;
    height: number;
  };
  title?: string;
  caption?: string;
  description?: string;
  altText?: string;
  tags?: string[];
  pageUrl?: string;
  field?: string; // Which field uses this media (featuredImage, ogImage, content, etc.)
  uploadedAt: Date | string;
}

interface ContentItem {
  id: string;
  title: string;
  slug?: string;
  type: 'blog' | 'news' | 'press-release' | 'thought-leadership' | 'testimonial' | 'service' | 'uncategorized';
  media: MediaItem[];
  author?: string;
  publishDate?: string;
  status?: string;
  editor?: string;
}

interface GroupedMedia {
  blogs: ContentItem[];
  news: ContentItem[];
  'press-releases': ContentItem[];
  'thought-leadership': ContentItem[];
  'testimonials': ContentItem[];
  'internal-pages': ContentItem[];
  'untracked-media': MediaItem[];
}

function getFileType(filename: string): 'image' | 'video' | 'document' {
  const ext = filename.toLowerCase().split('.').pop() || '';
  const imageExts = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'];
  const videoExts = ['mp4', 'webm', 'ogg', 'mov', 'avi'];
  if (imageExts.includes(ext)) return 'image';
  if (videoExts.includes(ext)) return 'video';
  return 'document';
}

function getMimeType(filename: string): string {
  const ext = filename.toLowerCase().split('.').pop() || '';
  const mimeTypes: Record<string, string> = {
    'jpg': 'image/jpeg', 'jpeg': 'image/jpeg', 'png': 'image/png', 'gif': 'image/gif',
    'webp': 'image/webp', 'svg': 'image/svg+xml', 'mp4': 'video/mp4', 'webm': 'video/webm',
    'ogg': 'video/ogg', 'mov': 'video/quicktime', 'avi': 'video/x-msvideo',
  };
  return mimeTypes[ext] || 'application/octet-stream';
}

async function getImageDimensions(filePath: string): Promise<{ width: number; height: number } | undefined> {
  try {
    const { readFile } = await import('fs/promises');
    const buffer = await readFile(filePath);
    const dimensions = sizeOf(buffer);
    if (dimensions.width && dimensions.height) {
      return { width: dimensions.width, height: dimensions.height };
    }
  } catch (error) {
    console.error('Error getting image dimensions:', error);
  }
  return undefined;
}

export async function GET(_request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const role = (session.user as { role?: string } | undefined)?.role;
    if (!role || !['Admin', 'Editor', 'Author'].includes(role)) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const db = await getDatabase();
    const blogsCollection = db.collection<BlogPost>('blogs');
    const newsArticlesCollection = db.collection<BlogPost>('news_articles');
    const pressReleaseArticlesCollection = db.collection<BlogPost>('press_release_articles');
    const thoughtLeadershipArticlesCollection = db.collection<BlogPost>('thought_leadership_articles');
    const servicesCollection = db.collection<ServiceMeta>('service_meta');
    const testimonialsCollection = db.collection<TestimonialEntry>('testimonial_entries');
    const mediaCollection = db.collection<MediaFile>('media');

    // Get all content
    const [blogs, newsArticles, pressReleaseArticles, thoughtLeadershipArticles, services, testimonials, dbMediaFiles] = await Promise.all([
      blogsCollection.find({}).toArray(),
      newsArticlesCollection.find({}).toArray(),
      pressReleaseArticlesCollection.find({}).toArray(),
      thoughtLeadershipArticlesCollection.find({}).toArray(),
      servicesCollection.find({}).toArray(),
      testimonialsCollection.find({}).toArray(),
      mediaCollection.find({}).toArray()
    ]);

    const dbMediaMap = new Map(dbMediaFiles.map(m => [m.filename, m]));

    // Scan blog filesystem
    const blogsUploadsDir = getUploadsDir('blogs');
    let blogFiles: string[] = [];
    try {
      blogFiles = await readdir(blogsUploadsDir);
    } catch (error) {
      console.error('Error reading blog uploads directory:', error);
    }

    // Scan service meta filesystem (separate directory)
    const serviceMetaUploadsDir = getUploadsDir('service-meta');
    let serviceMetaFiles: string[] = [];
    try {
      serviceMetaFiles = await readdir(serviceMetaUploadsDir);
    } catch (error) {
      console.error('Error reading service-meta uploads directory:', error);
    }

    // Scan testimonials filesystem
    const testimonialsUploadsDir = getUploadsDir('testimonials');
    let testimonialFiles: string[] = [];
    try {
      testimonialFiles = await readdir(testimonialsUploadsDir);
    } catch (error) {
      console.error('Error reading testimonials uploads directory:', error);
    }

    const allFiles = [...blogFiles, ...serviceMetaFiles, ...testimonialFiles];

    // Initialize grouped structure
    const grouped: GroupedMedia = {
      blogs: [],
      news: [],
      'press-releases': [],
      'thought-leadership': [],
      'testimonials': [],
      'internal-pages': [],
      'untracked-media': []
    };

    // Map to track content items
    const contentMap = new Map<string, ContentItem>();

    // Process each file
    for (const file of allFiles) {
      // Determine which directory this file is in
      const isServiceMetaFile = serviceMetaFiles.includes(file);
      const isTestimonialFile = testimonialFiles.includes(file);
      const uploadsDir = isServiceMetaFile
        ? serviceMetaUploadsDir
        : isTestimonialFile
          ? testimonialsUploadsDir
          : blogsUploadsDir;
      const filePath = join(uploadsDir, file);

      let fileStat;
      try {
        fileStat = await stat(filePath);
      } catch {
        continue;
      }
      if (!fileStat.isFile()) continue;

      const fileUrl = isServiceMetaFile
        ? `/uploads/service-meta/${file}`
        : isTestimonialFile
          ? `/uploads/testimonials/${file}`
          : `/uploads/blogs/${file}`;
      const fileType = getFileType(file);
      const dbMedia = dbMediaMap.get(file);

      // Get dimensions
      let dimensions = dbMedia?.dimensions;
      if (!dimensions && fileType === 'image') {
        dimensions = await getImageDimensions(filePath);
      }

      const mediaItem: MediaItem = {
        filename: file,
        originalName: dbMedia?.originalName || file,
        path: filePath,
        url: fileUrl,
        type: fileType,
        mimeType: dbMedia?.mimeType || getMimeType(file),
        size: fileStat.size,
        ...(dimensions && { dimensions }),
        ...(dbMedia?.title && { title: dbMedia.title }),
        ...(dbMedia?.caption && { caption: dbMedia.caption }),
        ...(dbMedia?.description && { description: dbMedia.description }),
        ...(dbMedia?.altText && { altText: dbMedia.altText }),
        ...(dbMedia?.tags && { tags: dbMedia.tags }),
        ...(dbMedia?.pageUrl && { pageUrl: dbMedia.pageUrl }),
        uploadedAt: dbMedia?.createdAt || fileStat.birthtime
      };

      let foundInContent = false;

      // Check blogs
      for (const blog of blogs) {
        const blogId = blog._id?.toString() || '';
        let mediaField: string | undefined;

        if (blog.featuredImage?.includes(file)) mediaField = 'featuredImage';
        else if (blog.ogImage?.includes(file)) mediaField = 'ogImage';
        else if (blog.twitterImage?.includes(file)) mediaField = 'twitterImage';
        else if (blog.content?.includes(fileUrl)) mediaField = 'content';

        if (mediaField) {
          foundInContent = true;
          const contentType: ContentItem['type'] = blog.blogType === 'News' ? 'news' :
            blog.blogType === 'Thought & Leadership' ? 'thought-leadership' :
              blog.blogType === 'Post' ? 'blog' : 'blog'; // Default to blog

          const key = `${contentType}-${blogId}`;
          if (!contentMap.has(key)) {
            contentMap.set(key, {
              id: blogId,
              title: blog.title || 'Untitled',
              type: contentType,
              media: [],
              ...(blog.slug && { slug: blog.slug }),
              ...(blog.author && { author: blog.author }),
              ...(blog.publishDate && { publishDate: blog.publishDate }),
              ...(blog.status && { status: blog.status }),
              ...(blog.editor && { editor: blog.editor })
            });
          }

          const contentItem = contentMap.get(key)!;
          contentItem.media.push({ ...mediaItem, field: mediaField });
        }
      }

      // Check news_articles collection (News posts)
      for (const newsItem of newsArticles) {
        const newsId = newsItem._id?.toString() || '';
        let mediaField: string | undefined;

        if (newsItem.featuredImage?.includes(file)) mediaField = 'featuredImage';
        else if (newsItem.ogImage?.includes(file)) mediaField = 'ogImage';
        else if (newsItem.twitterImage?.includes(file)) mediaField = 'twitterImage';
        else if (newsItem.content?.includes(fileUrl)) mediaField = 'content';

        if (mediaField) {
          foundInContent = true;
          const key = `news-${newsId}`;
          if (!contentMap.has(key)) {
            contentMap.set(key, {
              id: newsId,
              title: newsItem.title || 'Untitled',
              type: 'news',
              media: [],
              ...(newsItem.slug && { slug: newsItem.slug }),
              ...(newsItem.author && { author: newsItem.author }),
              ...(newsItem.publishDate && { publishDate: newsItem.publishDate }),
              ...(newsItem.status && { status: newsItem.status }),
              ...(newsItem.editor && { editor: newsItem.editor })
            });
          }

          const contentItem = contentMap.get(key)!;
          contentItem.media.push({ ...mediaItem, field: mediaField });
        }
      }

      // Check press_release_articles collection (Press Release posts)
      for (const pressRelease of pressReleaseArticles) {
        const prId = pressRelease._id?.toString() || '';
        let mediaField: string | undefined;

        if (pressRelease.featuredImage?.includes(file)) mediaField = 'featuredImage';
        else if (pressRelease.ogImage?.includes(file)) mediaField = 'ogImage';
        else if (pressRelease.twitterImage?.includes(file)) mediaField = 'twitterImage';
        else if (pressRelease.content?.includes(fileUrl)) mediaField = 'content';

        if (mediaField) {
          foundInContent = true;
          const key = `press-release-${prId}`;
          if (!contentMap.has(key)) {
            contentMap.set(key, {
              id: prId,
              title: pressRelease.title || 'Untitled',
              type: 'press-release',
              media: [],
              ...(pressRelease.slug && { slug: pressRelease.slug }),
              ...(pressRelease.author && { author: pressRelease.author }),
              ...(pressRelease.publishDate && { publishDate: pressRelease.publishDate }),
              ...(pressRelease.status && { status: pressRelease.status }),
              ...(pressRelease.editor && { editor: pressRelease.editor })
            });
          }

          const contentItem = contentMap.get(key)!;
          contentItem.media.push({ ...mediaItem, field: mediaField });
        }
      }

      // Check thought_leadership_articles collection (Thought Leadership posts)
      for (const thoughtItem of thoughtLeadershipArticles) {
        const thoughtId = thoughtItem._id?.toString() || '';
        let mediaField: string | undefined;

        if (thoughtItem.featuredImage?.includes(file)) mediaField = 'featuredImage';
        else if (thoughtItem.ogImage?.includes(file)) mediaField = 'ogImage';
        else if (thoughtItem.twitterImage?.includes(file)) mediaField = 'twitterImage';
        else if (thoughtItem.content?.includes(fileUrl)) mediaField = 'content';

        if (mediaField) {
          foundInContent = true;
          const key = `thought-leadership-${thoughtId}`;
          if (!contentMap.has(key)) {
            contentMap.set(key, {
              id: thoughtId,
              title: thoughtItem.title || 'Untitled',
              type: 'thought-leadership',
              media: [],
              ...(thoughtItem.slug && { slug: thoughtItem.slug }),
              ...(thoughtItem.author && { author: thoughtItem.author }),
              ...(thoughtItem.publishDate && { publishDate: thoughtItem.publishDate }),
              ...(thoughtItem.status && { status: thoughtItem.status }),
              ...(thoughtItem.editor && { editor: thoughtItem.editor })
            });
          }

          const contentItem = contentMap.get(key)!;
          contentItem.media.push({ ...mediaItem, field: mediaField });
        }
      }

      // Check testimonials - only track client images (avatars) and company logos
      if (isTestimonialFile) {
        for (const testimonial of testimonials) {
          const testimonialId = testimonial._id?.toString() || '';
          let mediaField: string | undefined;

          // Check if this file is used as company logo or client avatar
          if (testimonial.clientCompanyLogo?.includes(file) ||
            testimonial.clientCompanyLogo?.includes(fileUrl) ||
            testimonial.clientCompanyLogo?.includes(`/uploads/testimonials/${file}`)) {
            mediaField = 'clientCompanyLogo';
          } else if (testimonial.avatar?.includes(file) ||
            testimonial.avatar?.includes(fileUrl) ||
            testimonial.avatar?.includes(`/uploads/testimonials/${file}`)) {
            mediaField = 'avatar';
          }

          if (mediaField) {
            foundInContent = true;
            const key = `testimonial-${testimonialId}`;
            if (!contentMap.has(key)) {
              contentMap.set(key, {
                id: testimonialId,
                title: `${testimonial.clientName} - ${testimonial.clientCompany}`,
                type: 'testimonial',
                media: [],
                status: testimonial.isActive ? 'Active' : 'Inactive'
              });
            }

            const contentItem = contentMap.get(key)!;
            contentItem.media.push({ ...mediaItem, field: mediaField });
          }
        }
      }

      // Check service meta (internal pages) - check both blog files and service-meta files
      // Service meta images can be in either directory
      if (!isTestimonialFile) {
        for (const service of services) {
          const serviceId = service._id?.toString() || '';
          let mediaField: string | undefined;

          // Check if this file matches service meta images
          // Service meta images might be stored in blogs directory or service-meta directory
          const serviceImageUrl = isServiceMetaFile
            ? `/uploads/service-meta/${file}`
            : `/uploads/blogs/${file}`;

          if (service.ogImage?.includes(file) ||
            service.ogImage?.includes(serviceImageUrl) ||
            service.ogImage?.includes(`/uploads/service-meta/${file}`) ||
            service.ogImage?.includes(`/uploads/blogs/${file}`)) {
            mediaField = 'ogImage';
          } else if (service.twitterImage?.includes(file) ||
            service.twitterImage?.includes(serviceImageUrl) ||
            service.twitterImage?.includes(`/uploads/service-meta/${file}`) ||
            service.twitterImage?.includes(`/uploads/blogs/${file}`)) {
            mediaField = 'twitterImage';
          }

          if (mediaField) {
            foundInContent = true;
            const key = `internal-pages-${serviceId}`;
            if (!contentMap.has(key)) {
              contentMap.set(key, {
                id: serviceId,
                title: service.serviceName,
                type: 'service',
                media: [],
                ...(service.slug && { slug: service.slug })
              });
            }

            const contentItem = contentMap.get(key)!;
            contentItem.media.push({ ...mediaItem, field: mediaField });
          }
        }
      }

      // If not found in any content and not a testimonial file, add to untracked media
      // Testimonial files that aren't used should still be tracked separately
      if (!foundInContent && !isTestimonialFile) {
        grouped['untracked-media'].push(mediaItem);
      } else if (!foundInContent && isTestimonialFile) {
        // Unused testimonial files - could add to untracked or a separate category
        grouped['untracked-media'].push(mediaItem);
      }
    }

    // Organize content items into groups
    for (const [, contentItem] of contentMap) {
      if (contentItem.type === 'blog') {
        grouped.blogs.push(contentItem);
      } else if (contentItem.type === 'news') {
        grouped.news.push(contentItem);
      } else if (contentItem.type === 'press-release') {
        grouped['press-releases'].push(contentItem);
      } else if (contentItem.type === 'thought-leadership') {
        grouped['thought-leadership'].push(contentItem);
      } else if (contentItem.type === 'testimonial') {
        grouped['testimonials'].push(contentItem);
      } else if (contentItem.type === 'service') {
        grouped['internal-pages'].push(contentItem);
      }
    }

    // Sort content items by title
    grouped.blogs.sort((a, b) => a.title.localeCompare(b.title));
    grouped.news.sort((a, b) => a.title.localeCompare(b.title));
    grouped['press-releases'].sort((a, b) => a.title.localeCompare(b.title));
    grouped['thought-leadership'].sort((a, b) => a.title.localeCompare(b.title));
    grouped['testimonials'].sort((a, b) => a.title.localeCompare(b.title));
    grouped['internal-pages'].sort((a, b) => a.title.localeCompare(b.title));

    return NextResponse.json({ grouped });
  } catch (error) {
    console.error('Error fetching grouped media:', error);
    return NextResponse.json(
      { error: 'Failed to fetch grouped media' },
      { status: 500 }
    );
  }
}

