'use client';

import { useEffect } from 'react';

export default function ThoughtLeadershipDetailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    // Reuse the same class as the blog detail page to exclude global heading
    // sizing rules from `globals.css`.
    document.body.classList.add('blog-detail-page');
    return () => {
      document.body.classList.remove('blog-detail-page');
    };
  }, []);

  return <>{children}</>;
}

