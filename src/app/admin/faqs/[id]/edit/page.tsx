import FAQEditor from '@/app/components/admin/FAQEditor';
import React, { use } from 'react';

export default function EditFAQ({ params }: { params: Promise<{ id: string }> }) {
  // Unwrap params with React.use()
  const resolvedParams = use(params);
  const faqId = resolvedParams.id;

  return (
      <FAQEditor faqId={faqId} />
  );
}
