'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * SourcePageTracker
 * 
 * Tracks the user's navigation path and stores the last non-contact page visited.
 * This data is used for attribution in the contact form, allowing us to understand
 * which pages drive users to make contact.
 * 
 * The source page is stored in sessionStorage and is cleared after form submission.
 */
const SourcePageTracker = () => {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Contact-related pages: keep last full URL (where the user was before /contact)
    const contactPages = ['/testing'];
    const isContactPage = contactPages.some(
      (page) =>
        pathname.toLowerCase() === page.toLowerCase() ||
        pathname.toLowerCase().startsWith(page.toLowerCase() + '/'),
    );

    const isAdminRoute = pathname.includes('/admin');
    const isTestingRoute = pathname === '/testing' || pathname.startsWith('/testing/');

    if (!isContactPage && !isAdminRoute && !isTestingRoute) {
      // Full URL for spreadsheet / attribution (must match contact form behavior)
      sessionStorage.setItem('contact_source_page', window.location.href);
    }
  }, [pathname]);

  // This component doesn't render anything
  return null;
};

export default SourcePageTracker;

