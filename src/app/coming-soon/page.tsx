import type { Metadata } from 'next';
import ComingSoonClient from './ComingSoonClient';

export const metadata: Metadata = {
  title: 'Coming Soon | Make My Brand',
  description: 'We are working on something amazing. Stay tuned for updates from Make My Brand.',
  robots: 'noindex,nofollow',
};

export default function ComingSoon() {
  return <ComingSoonClient />;
}


