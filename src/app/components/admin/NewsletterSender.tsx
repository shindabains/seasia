"use client";

import { useEffect } from 'react';

/**
 * Component that checks for pending newsletter sends after redirect
 * and sends them after a 30-second delay
 */
export default function NewsletterSender() {
  useEffect(() => {
    const checkAndSendNewsletter = async () => {
      try {
        // Check if there's a pending newsletter in localStorage
        const pendingNewsletterStr = localStorage.getItem('pendingNewsletter');
        if (!pendingNewsletterStr) {
          return; // No pending newsletter
        }

        const pendingNewsletter = JSON.parse(pendingNewsletterStr);
        const { contentId, contentType, timestamp } = pendingNewsletter;

        // Verify it's recent (within last 5 minutes) to avoid stale entries
        const fiveMinutesAgo = Date.now() - 5 * 60 * 1000;
        if (timestamp < fiveMinutesAgo) {
          localStorage.removeItem('pendingNewsletter');
          return;
        }

        if (!contentId || !contentType) {
          console.error('Invalid pending newsletter data:', pendingNewsletter);
          localStorage.removeItem('pendingNewsletter');
          return;
        }

        // Wait 30 seconds before sending
        setTimeout(async () => {
          try {
            const response = await fetch('/api/admin/newsletter/send', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                contentId,
                contentType,
              }),
            });

            const result = await response.json();

            if (response.ok && result.success) {
              // Show a subtle notification (optional)
              // You can add a toast notification here if needed
            } else {
              console.error('Failed to send newsletter:', result.error || 'Unknown error');
            }

            // Remove from localStorage after sending (success or failure)
            localStorage.removeItem('pendingNewsletter');
          } catch (error) {
            console.error('Error sending newsletter:', error);
            // Remove from localStorage even on error to prevent retry loops
            localStorage.removeItem('pendingNewsletter');
          }
        }, 30000); // 30 seconds delay
      } catch (error) {
        console.error('Error checking pending newsletter:', error);
        // Clean up on error
        localStorage.removeItem('pendingNewsletter');
      }
    };

    // Run check when component mounts (after redirect)
    checkAndSendNewsletter();
  }, []);

  // This component doesn't render anything
  return null;
}






































