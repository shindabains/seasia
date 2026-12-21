import { getDatabase } from '@/lib/db/connection';
import { BlogPost } from '@/lib/db/models';
import fs from 'fs';
import { NextResponse } from 'next/server';
import path from 'path';

export async function GET() {
  try {
    const slugs: string[] = [];

    // 1. Get static page slugs
    const appDir = path.join(process.cwd(), 'src', 'app');
    if (fs.existsSync(appDir)) {
      function getPages(dir: string, parent = ''): string[] {
        let pages: string[] = [];
        const items = fs.readdirSync(dir);

        for (const item of items) {
          const fullPath = path.join(dir, item);
          const stat = fs.statSync(fullPath);

          if (stat.isDirectory()) {
            // Skip dynamic routes (containing [ or ])
            if (!item.includes('[') && !item.includes(']')) {
              pages = pages.concat(getPages(fullPath, path.join(parent, item)));
            }
          } else {
            if (/^page\.(js|ts|tsx|jsx)$/.test(item)) {
              const url = '/' + parent.replace(/\\/g, '/').replace(/\/page\..+$/, '');
              const slug = url === '/' ? '' : url.replace(/^\//, '');
              if (slug && !slug.startsWith('admin/') && !slug.startsWith('api/') && !slug.startsWith('uploads/')) {
                pages.push(slug);
              }
            }
          }
        }
        return pages;
      }

      const staticPages = getPages(appDir);
      slugs.push(...staticPages);
    }

  

    // 3. Get blog slugs
    try {
      const db = await getDatabase();
      const blogsCollection = db.collection<BlogPost>('blogs');
      const blogs = await blogsCollection.find({ status: 'Published' }).project({ slug: 1 }).toArray();
      const blogSlugs = blogs.map(blog => `blogs/${blog.slug}`);
      slugs.push(...blogSlugs);
    } catch (error) {
      console.warn('Could not load blog slugs:', error);
    }

    // Remove duplicates and sort alphabetically
    const uniqueSlugs = [...new Set(slugs)].sort();

    return NextResponse.json({
      slugs: uniqueSlugs,
      count: uniqueSlugs.length
    });
  } catch (error) {
    console.error('Error fetching all slugs:', error);
    return NextResponse.json(
      { error: 'Failed to fetch slugs' },
      { status: 500 }
    );
  }
}
