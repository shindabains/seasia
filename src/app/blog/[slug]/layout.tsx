'use client';

import { useEffect } from 'react';

export default function BlogDetailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    // Add blog-detail-page class to body to exclude global heading styles
    document.body.classList.add('blog-detail-page');
    return () => {
      document.body.classList.remove('blog-detail-page');
    };
  }, []);

  return <>{children}</>;
}
