"use client"
import NewsPrDashboard from '@/app/components/admin/NewsPrDashboard';
import NewsletterSender from '@/app/components/admin/NewsletterSender';
import PostTypeSelectionModal from '@/app/components/admin/PostTypeSelectionModal';
import { AuthorAndAbove } from '@/app/components/admin/RBACGuard';

import { useState } from 'react';

export default function AdminNewsPr() {
  const [refreshKey] = useState(0);
  const [showPostTypeModal, setShowPostTypeModal] = useState(false);

  return (
    <AuthorAndAbove>
      <NewsletterSender />
      <div className="space-y-6">
        

        <NewsPrDashboard refreshKey={refreshKey} />

        {/* Post Type Selection Modal */}
        <PostTypeSelectionModal
          isOpen={showPostTypeModal}
          onClose={() => setShowPostTypeModal(false)}
        />
      </div>
    </AuthorAndAbove>
  )
}

