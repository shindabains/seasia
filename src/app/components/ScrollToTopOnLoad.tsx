'use client';

import { useLayoutEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Ensures every navigation (and full load) starts at the top before paint.
 * Prevents browser scroll restoration + global smooth scrolling from
 * briefly showing the bottom of the page (footer) before the hero.
 */
export default function ScrollToTopOnLoad() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    // Disable automatic scroll restoration on hard reload.
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const html = document.documentElement;
    const body = document.body;

    // Temporarily disable smooth scrolling for the corrective jump.
    const prevScrollBehavior = html.style.scrollBehavior;
    html.style.scrollBehavior = 'auto';

    const jumpTop = () => {
      // Cover different scrolling elements across browsers.
      html.scrollTop = 0;
      body.scrollTop = 0;
      window.scrollTo(0, 0);
    };

    // Run immediately on hydration / route change, then again next frame to defeat late restorations.
    jumpTop();
    const raf = window.requestAnimationFrame(() => {
      jumpTop();
      html.style.scrollBehavior = prevScrollBehavior;
    });

    return () => {
      window.cancelAnimationFrame(raf);
      html.style.scrollBehavior = prevScrollBehavior;
    };
  }, [pathname]);

  return null;
}

