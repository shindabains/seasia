'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

/**
 * Shows a sleek horizontal loading bar at the top of the page
 * when the user clicks an internal link, and hides it when
 * the new page has loaded (pathname changed).
 */
export default function NavigationLoader() {
  const pathname = usePathname();
  const [isNavigating, setIsNavigating] = useState(false);
  const prevPathname = useRef(pathname);
  const showDelayRef = useRef<number | null>(null);

  useEffect(() => {
    if (pathname !== prevPathname.current) {
      prevPathname.current = pathname;
      setIsNavigating(false);

      // Scroll-to-top is handled in ScrollToTopOnLoad (useLayoutEffect, before paint).

      // Clear any pending show timer when navigation finishes
      if (showDelayRef.current !== null) {
        window.clearTimeout(showDelayRef.current);
        showDelayRef.current = null;
      }
    }
  }, [pathname]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');
      if (!anchor?.href) return;
      try {
        const url = new URL(anchor.href);
        const isSameOrigin = url.origin === window.location.origin;
        const isInternal = url.pathname.startsWith('/') && isSameOrigin;
        const isNewTab = anchor.target === '_blank' || e.ctrlKey || e.metaKey;
        if (isInternal && !isNewTab) {
          const linkPath = url.pathname + url.search;
          if (linkPath !== pathname) {
            // Only show loader if navigation takes longer than a short threshold
            if (showDelayRef.current !== null) {
              window.clearTimeout(showDelayRef.current);
            }
            showDelayRef.current = window.setTimeout(() => {
              setIsNavigating(true);
            }, 300);
          }
        }
      } catch {
        // ignore invalid URLs
      }
    };

    document.addEventListener('click', handleClick, true);
    return () => document.removeEventListener('click', handleClick, true);
  }, [pathname]);

  // Safety: hide loader after 30s if navigation never completes
  useEffect(() => {
    if (!isNavigating) return;
    const t = setTimeout(() => setIsNavigating(false), 30_000);
    return () => clearTimeout(t);
  }, [isNavigating]);

  if (!isNavigating) return null;

  return (
    <div
      className="page-top-bar-container"
      role="status"
      aria-live="polite"
      aria-label="Loading page"
    >
      <div className="page-top-bar-track">
        <div className="page-top-bar-inner" />
      </div>
    </div>
  );
}
