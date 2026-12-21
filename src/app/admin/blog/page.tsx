"use client"
import BlogDashboard from '@/app/components/admin/BlogDashboard';
import { AuthorAndAbove } from '@/app/components/admin/RBACGuard';
import NewsletterSender from '@/app/components/admin/NewsletterSender';

import { useState } from 'react';

export default function AdminBlogs() {
  const [refreshKey] = useState(0);

  return (
    <AuthorAndAbove>
      <NewsletterSender />
        <BlogDashboard refreshKey={refreshKey} />
     
    </AuthorAndAbove>
  );
}
