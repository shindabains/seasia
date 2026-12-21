import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import { BlogPost, ServiceMeta } from '@/lib/db/models';
import { readdir, stat } from 'fs/promises';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';
import { join } from 'path';
import { getUploadsDir } from '@/lib/uploads';

export async function GET(_request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await getDatabase();
    const blogsCollection = db.collection<BlogPost>('blogs');
    const newsArticlesCollection = db.collection<BlogPost>('news_articles');
    const pressReleaseArticlesCollection = db.collection<BlogPost>('press_release_articles');
    const thoughtLeadershipArticlesCollection = db.collection<BlogPost>('thought_leadership_articles');
    const servicesCollection = db.collection<ServiceMeta>('service_meta');

    // Get all content
    const [blogs, newsArticles, pressReleaseArticles, thoughtLeadershipArticles, services] = await Promise.all([
      blogsCollection.find({}).toArray(),
      newsArticlesCollection.find({}).toArray(),
      pressReleaseArticlesCollection.find({}).toArray(),
      thoughtLeadershipArticlesCollection.find({}).toArray(),
      servicesCollection.find({}).toArray()
    ]);

    // Get blog media files
    const blogsUploadsDir = getUploadsDir('blogs');
    const blogFiles: string[] = [];
    try {
      const files = await readdir(blogsUploadsDir);
      blogFiles.push(...files);
    } catch {
      // Directory might not exist
    }

    // Get service meta media files (separate directory)
    const serviceMetaUploadsDir = getUploadsDir('service-meta');
    const serviceMetaFiles: string[] = [];
    try {
      const files = await readdir(serviceMetaUploadsDir);
      serviceMetaFiles.push(...files);
    } catch {
      // Directory might not exist
    }

    // Count content items that actually have media files
    const blogsWithMedia = new Set<string>();
    const newsWithMedia = new Set<string>();
    const pressReleaseArticlesWithMedia = new Set<string>();
    const thoughtLeadershipArticlesWithMedia = new Set<string>();
    const internalPagesWithMedia = new Set<string>();

    // Check blog files
    for (const file of blogFiles) {
      const fileUrl = `/uploads/blogs/${file}`;

      // Check blogs
      for (const blog of blogs) {
        const blogId = blog._id?.toString() || '';
        const hasMedia =
          blog.featuredImage?.includes(file) ||
          blog.ogImage?.includes(file) ||
          blog.twitterImage?.includes(file) ||
          blog.content?.includes(fileUrl);

        if (hasMedia) {
          if (blog.blogType === 'News') {
            newsWithMedia.add(blogId);
          } else if (blog.blogType === 'Thought & Leadership') {
            thoughtLeadershipArticlesWithMedia.add(blogId);
          } else {
            blogsWithMedia.add(blogId);
          }
        }
      }

      // Check news_articles collection (News posts)
      for (const newsItem of newsArticles) {
        const newsId = newsItem._id?.toString() || '';
        const hasMedia =
          newsItem.featuredImage?.includes(file) ||
          newsItem.ogImage?.includes(file) ||
          newsItem.twitterImage?.includes(file) ||
          newsItem.content?.includes(fileUrl);

        if (hasMedia) {
          newsWithMedia.add(newsId);
        }
      }

      // Check press_release_articles collection (Press Release posts)
      for (const pressRelease of pressReleaseArticles) {
        const prId = pressRelease._id?.toString() || '';
        const hasMedia =
          pressRelease.featuredImage?.includes(file) ||
          pressRelease.ogImage?.includes(file) ||
          pressRelease.twitterImage?.includes(file) ||
          pressRelease.content?.includes(fileUrl);

        if (hasMedia) {
          pressReleaseArticlesWithMedia.add(prId);
        }
      }

      // Check thought_leadership_articles collection (Thought Leadership posts)
      for (const thoughtItem of thoughtLeadershipArticles) {
        const thoughtId = thoughtItem._id?.toString() || '';
        const hasMedia =
          thoughtItem.featuredImage?.includes(file) ||
          thoughtItem.ogImage?.includes(file) ||
          thoughtItem.twitterImage?.includes(file) ||
          thoughtItem.content?.includes(fileUrl);

        if (hasMedia) {
          thoughtLeadershipArticlesWithMedia.add(thoughtId);
        }
      }
    }

    // Check service meta files separately (from service-meta directory)
    for (const file of serviceMetaFiles) {
      for (const service of services) {
        const serviceId = service._id?.toString() || '';
        const serviceImageUrl = `/uploads/service-meta/${file}`;
        const hasMedia =
          service.ogImage?.includes(file) ||
          service.ogImage?.includes(serviceImageUrl) ||
          service.twitterImage?.includes(file) ||
          service.twitterImage?.includes(serviceImageUrl);

        if (hasMedia) {
          internalPagesWithMedia.add(serviceId);
        }
      }
    }

    // Also check blog files for service meta images (internal images might be in blogs directory)
    for (const file of blogFiles) {
      const blogFileUrl = `/uploads/blogs/${file}`;
      for (const service of services) {
        const serviceId = service._id?.toString() || '';
        const hasMedia =
          service.ogImage?.includes(file) ||
          service.ogImage?.includes(blogFileUrl) ||
          service.twitterImage?.includes(file) ||
          service.twitterImage?.includes(blogFileUrl);

        if (hasMedia) {
          internalPagesWithMedia.add(serviceId);
        }
      }
    }

    const blogsCount = blogsWithMedia.size;
    const newsCount = newsWithMedia.size;
    const pressReleaseArticlesCount = pressReleaseArticlesWithMedia.size;
    const thoughtLeadershipArticlesCount = thoughtLeadershipArticlesWithMedia.size;
    const internalPagesCount = internalPagesWithMedia.size;

    // Count total media files (both directories)
    let totalMediaFiles = 0;
    let totalMediaSize = 0;

    // Count blog files
    for (const file of blogFiles) {
      try {
        const filePath = join(blogsUploadsDir, file);
        const fileStat = await stat(filePath);
        if (fileStat.isFile()) {
          totalMediaFiles++;
          totalMediaSize += fileStat.size;
        }
      } catch {
        // Skip files that can't be accessed
      }
    }

    // Count service meta files
    for (const file of serviceMetaFiles) {
      try {
        const filePath = join(serviceMetaUploadsDir, file);
        const fileStat = await stat(filePath);
        if (fileStat.isFile()) {
          totalMediaFiles++;
          totalMediaSize += fileStat.size;
        }
      } catch {
        // Skip files that can't be accessed
      }
    }

    // Count unique media files per category
    const mediaInBlogs = new Set<string>();
    const mediaInNews = new Set<string>();
    const mediaInPressReleases = new Set<string>();
    const mediaInThoughtLeadership = new Set<string>();
    const mediaInInternalPages = new Set<string>();

    // Count blog media files
    for (const file of blogFiles) {
      const fileUrl = `/uploads/blogs/${file}`;

      // Check blogs
      for (const blog of blogs) {
        const hasMedia =
          blog.featuredImage?.includes(file) ||
          blog.ogImage?.includes(file) ||
          blog.twitterImage?.includes(file) ||
          blog.content?.includes(fileUrl);

        if (hasMedia) {
          if (blog.blogType === 'News') {
            mediaInNews.add(file);
          } else if (blog.blogType === 'Thought & Leadership') {
            mediaInThoughtLeadership.add(file);
          } else {
            mediaInBlogs.add(file);
          }
        }
      }

      // Check news_articles collection (News posts)
      for (const newsItem of newsArticles) {
        const hasMedia =
          newsItem.featuredImage?.includes(file) ||
          newsItem.ogImage?.includes(file) ||
          newsItem.twitterImage?.includes(file) ||
          newsItem.content?.includes(fileUrl);

        if (hasMedia) {
          mediaInNews.add(file);
        }
      }

      // Check press_release_articles collection (Press Release posts)
      for (const pressRelease of pressReleaseArticles) {
        const hasMedia =
          pressRelease.featuredImage?.includes(file) ||
          pressRelease.ogImage?.includes(file) ||
          pressRelease.twitterImage?.includes(file) ||
          pressRelease.content?.includes(fileUrl);

        if (hasMedia) {
          mediaInPressReleases.add(file);
        }
      }

      // Check thought_leadership_articles collection (Thought Leadership posts)
      for (const thoughtItem of thoughtLeadershipArticles) {
        const hasMedia =
          thoughtItem.featuredImage?.includes(file) ||
          thoughtItem.ogImage?.includes(file) ||
          thoughtItem.twitterImage?.includes(file) ||
          thoughtItem.content?.includes(fileUrl);

        if (hasMedia) {
          mediaInThoughtLeadership.add(file);
        }
      }
    }

    // Count service meta media files separately (from service-meta directory)
    for (const file of serviceMetaFiles) {
      const serviceImageUrl = `/uploads/service-meta/${file}`;

      for (const service of services) {
        const hasMedia =
          service.ogImage?.includes(file) ||
          service.ogImage?.includes(serviceImageUrl) ||
          service.twitterImage?.includes(file) ||
          service.twitterImage?.includes(serviceImageUrl);

        if (hasMedia) {
          mediaInInternalPages.add(file);
        }
      }
    }

    // Also check blog files for service meta images (internal images might be in blogs directory)
    for (const file of blogFiles) {
      const blogFileUrl = `/uploads/blogs/${file}`;

      for (const service of services) {
        const hasMedia =
          service.ogImage?.includes(file) ||
          service.ogImage?.includes(blogFileUrl) ||
          service.twitterImage?.includes(file) ||
          service.twitterImage?.includes(blogFileUrl);

        if (hasMedia) {
          mediaInInternalPages.add(file);
        }
      }
    }

    const formatSize = (bytes: number): string => {
      if (bytes === 0) return '0 Bytes';
      const k = 1024;
      const sizes = ['Bytes', 'KB', 'MB', 'GB'];
      const i = Math.floor(Math.log(bytes) / Math.log(k));
      return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    const stats = {
      totalMediaFiles: {
        value: totalMediaFiles.toString(),
        change: '0',
        changeType: 'positive' as const
      },
      totalMediaSize: {
        value: formatSize(totalMediaSize),
        change: '0',
        changeType: 'positive' as const
      },
      blogsWithMedia: {
        value: blogsCount.toString(),
        change: '0',
        changeType: 'positive' as const
      },
      newsWithMedia: {
        value: newsCount.toString(),
        change: '0',
        changeType: 'positive' as const
      },
      pressReleasesWithMedia: {
        value: pressReleaseArticlesCount.toString(),
        change: '0',
        changeType: 'positive' as const
      },
      thoughtLeadershipArticlesWithMedia: {
        value: thoughtLeadershipArticlesCount.toString(),
        change: '0',
        changeType: 'positive' as const
      },
      internalPagesWithMedia: {
        value: internalPagesCount.toString(),
        change: '0',
        changeType: 'positive' as const
      },
      mediaInBlogs: {
        value: mediaInBlogs.size.toString(),
        change: '0',
        changeType: 'positive' as const
      },
      mediaInNews: {
        value: mediaInNews.size.toString(),
        change: '0',
        changeType: 'positive' as const
      },
      mediaInPressReleases: {
        value: mediaInPressReleases.size.toString(),
        change: '0',
        changeType: 'positive' as const
      },
      mediaInThoughtLeadership: {
        value: mediaInThoughtLeadership.size.toString(),
        change: '0',
        changeType: 'positive' as const
      },
      mediaInInternalPages: {
        value: mediaInInternalPages.size.toString(),
        change: '0',
        changeType: 'positive' as const
      }
    };

    return NextResponse.json({
      success: true,
      stats
    });
  } catch (error) {
    console.error('Error fetching media stats:', error);
    return NextResponse.json(
      { error: 'Failed to fetch media statistics' },
      { status: 500 }
    );
  }
}

