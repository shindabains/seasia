'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

/**
 * Client-side redirect handler.
 * This component checks for redirect rules on the current path and performs
 * client-side redirects. It serves as a fallback for client-side navigation
 * where middleware might not intercept.
 */
export default function RedirectHandler() {
  const pathname = usePathname();
  const router = useRouter();
  const checkedPaths = useRef<Set<string>>(new Set());
  const [isChecking, setIsChecking] = useState(false);

  useEffect(() => {
    // Skip if already checked this path or currently checking
    if (checkedPaths.current.has(pathname) || isChecking) {
      return;
    }

    // Skip admin routes and API routes
    if (pathname.startsWith('/admin') || pathname.startsWith('/api/')) {
      return;
    }

    const checkRedirect = async () => {
      setIsChecking(true);
      try {
        const response = await fetch(
          `/api/redirects/lookup?path=${encodeURIComponent(pathname)}`,
          {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
            },
            // Allow HTTP caching (see API Cache-Control); avoids no-store which hurts bfcache-related patterns
            cache: 'default',
          }
        );

        if (!response.ok) {
          checkedPaths.current.add(pathname);
          setIsChecking(false);
          return;
        }

        const data = await response.json();

        if (data.found && data.destination) {
          // Don't redirect to the same path (prevent loops)
          if (data.destination === pathname || data.destination === pathname + '/') {
            checkedPaths.current.add(pathname);
            setIsChecking(false);
            return;
          }

          // Mark as checked before redirecting
          checkedPaths.current.add(pathname);

          // Perform client-side redirect with replace to avoid adding to history
          router.replace(data.destination);
        } else {
          // Mark as checked (no redirect needed)
          checkedPaths.current.add(pathname);
        }
      } catch (error) {
        console.error('[RedirectHandler] Error checking redirect:', error);
        // Mark as checked even on error to prevent repeated checks
        checkedPaths.current.add(pathname);
      } finally {
        setIsChecking(false);
      }
    };

    // Execute immediately - no delay needed as middleware handles server-side
    // This only runs for client-side navigation
    checkRedirect();
  }, [pathname, router, isChecking]);

  // This component doesn't render anything
  return null;
}
