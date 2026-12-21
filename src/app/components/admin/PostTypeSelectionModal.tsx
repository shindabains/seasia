"use client"
import * as Dialog from '@radix-ui/react-dialog';
import { FileText, Newspaper, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

interface PostTypeSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PostTypeSelectionModal({ isOpen, onClose }: PostTypeSelectionModalProps) {
  const router = useRouter();
  const [isNavigating, setIsNavigating] = useState(false);

  const handleSelect = (postType: 'News' | 'Press Release') => {
    setIsNavigating(true);
    router.push(`/admin/news-pr/new?postType=${encodeURIComponent(postType)}`);
    onClose();
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={onClose}>
      <Dialog.Portal>
        {/* Overlay */}
        <Dialog.Overlay className="fixed inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/70 backdrop-blur-md z-[100] transition-opacity animate-in fade-in" />

        {/* Content */}
        <Dialog.Content
          className={`fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 
      w-full max-w-lg rounded-2xl border border-white/20 
      bg-white/90 backdrop-blur-xl shadow-2xl shadow-blue-500/10 
      z-[101] overflow-hidden transition-all duration-300 
      ${isNavigating ? 'opacity-70 pointer-events-none scale-95' : 'scale-100'}
    `}
        >
          <div className="p-6 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-gray-200/60 pb-4">
              <div>
                <Dialog.Title className="text-xl font-semibold text-gray-900 tracking-tight">
                  Create New Content
                </Dialog.Title>
                <p className="text-sm text-gray-500 mt-1">
                  Select the type of content you’d like to create.
                </p>
              </div>
              <Dialog.Close asChild>
                <button className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-all">
                  <X className="h-5 w-5" />
                </button>
              </Dialog.Close>
            </div>

            {/* Options */}
            <div className="space-y-4">
              {/* Option Card */}
              {[
                {
                  title: 'News Article',
                  desc: 'Publish news updates, company announcements, and editorial content.',
                  icon: Newspaper,
                  color: 'blue',
                  onClick: () => handleSelect('News'),
                },
                {
                  title: 'Press Release',
                  desc: 'Create official press statements and media announcements.',
                  icon: FileText,
                  color: 'purple',
                  onClick: () => handleSelect('Press Release'),
                },
              ].map(({ title, desc, icon: Icon, color, onClick }, idx) => (
                <button
                  key={idx}
                  onClick={onClick}
                  className={`
              group w-full p-5 text-left rounded-xl border border-gray-200/70 
              hover:border-${color}-500/70 hover:bg-gradient-to-r hover:from-${color}-50/80 hover:to-${color}-100/30 
              transition-all duration-300 relative overflow-hidden
              backdrop-blur-sm hover:shadow-lg hover:shadow-${color}-200/50
            `}
                >
                  {/* Animated Gradient Border (Subtle) */}
                  <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-${color}-100/30 via-transparent to-${color}-200/10`} />

                  <div className="relative flex items-center gap-4">
                    <div
                      className={`flex-shrink-0 p-3 rounded-xl bg-${color}-100 group-hover:bg-${color}-500 transition-all duration-300 group-hover:scale-110`}
                    >
                      <Icon className={`h-5 w-5 text-${color}-600 group-hover:text-white transition-colors duration-300`} />
                    </div>
                    <div className="flex-1">
                      <h3 className={`text-base font-semibold text-gray-900 group-hover:text-${color}-700`}>
                        {title}
                      </h3>
                      <p className="text-sm text-gray-500 mt-1 leading-relaxed">{desc}</p>
                    </div>
                    <div className={`flex-shrink-0 w-2 h-2 rounded-full bg-${color}-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>

    </Dialog.Root>
  );
}
