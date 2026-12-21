"use client"
import * as Dialog from '@radix-ui/react-dialog';
import { Loader2, X } from 'lucide-react';
import Image from 'next/image';
import Button from '@/app/components/ui/Button';

interface UserInfo {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface PersonalDetails {
  id: string;
  userId: string;
  avatar: string | null;
  firstName: string;
  lastName: string;
  designation: string;
  officeEmail: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

interface UserProfileCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  userInfo: UserInfo | null;
  personalDetails: PersonalDetails | null;
  loading?: boolean;
}

export default function UserProfileCardModal({
  isOpen,
  onClose,
  userInfo,
  personalDetails,
  loading = false
}: UserProfileCardModalProps) {
  // Get full name for display
  const getFullName = () => {
    if (personalDetails) {
      const firstName = personalDetails.firstName?.trim() || '';
      const lastName = personalDetails.lastName?.trim() || '';
      if (firstName || lastName) {
        return `${firstName} ${lastName}`.trim();
      }
    }
    return userInfo?.name || 'N/A';
  };

  // Get display email
  const getDisplayEmail = () => {
    if (personalDetails?.officeEmail?.trim()) {
      return personalDetails.officeEmail.trim();
    }
    return userInfo?.email || 'N/A';
  };

  // Get avatar display
  const getAvatarDisplay = () => {
    if (personalDetails?.avatar) {
      return personalDetails.avatar;
    }
    if (userInfo?.name) {
      // Generate initials
      const initials = userInfo.name
        .split(' ')
        .map(n => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
      return initials;
    }
    return null;
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={onClose}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] animate-in fade-in" />
        <Dialog.Content className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white rounded-2xl shadow-2xl z-[101] overflow-hidden border border-gray-200/50">
          {/* Header */}
          <div className="px-6 py-5 bg-gradient-to-r from-blue-50 to-white border-b border-gray-200/80 flex items-center justify-between flex-shrink-0">
            <div className="flex-1 min-w-0">
              <Dialog.Title className="text-xl font-semibold text-gray-900">
                Profile Preview
              </Dialog.Title>
              <p className="text-sm text-gray-600 mt-1">
                {userInfo ? `Viewing profile for ${userInfo.name}` : 'User profile information'}
              </p>
            </div>
            <Dialog.Close asChild>
              <button
                className="flex-shrink-0 text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-all p-2 rounded-xl"
              >
                <X className="h-5 w-5" />
              </button>
            </Dialog.Close>
          </div>

          {/* Loading State */}
          {loading ? (
            <div className="p-12 flex items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
            </div>
          ) : (
            /* ID Card Content */
            <div className="p-6">
              <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50 rounded-xl border-2 border-gray-200 shadow-lg overflow-hidden">
                {/* Card Header with Pattern */}
                <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 h-24 overflow-hidden">
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute inset-0" style={{
                      backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)`
                    }} />
                  </div>
                </div>

                {/* Card Body */}
                <div className="px-6 pb-6 -mt-12 relative">
                  {/* Avatar */}
                  <div className="flex justify-center mb-4">
                    {personalDetails?.avatar ? (
                      <div className="relative">
                        <Image
                          src={personalDetails.avatar}
                          alt="Profile"
                          width={120}
                          height={120}
                          className="rounded-full object-cover border-4 border-white shadow-lg"
                        />
                      </div>
                    ) : (
                      <div className="h-[120px] w-[120px] rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-3xl font-semibold border-4 border-white shadow-lg">
                        {getAvatarDisplay()}
                      </div>
                    )}
                  </div>

                  {/* Name and Role */}
                  <div className="text-center mb-4">
                    <h3 className="text-2xl font-bold text-gray-900 mb-1">
                      {getFullName()}
                    </h3>
                    {userInfo?.role && (
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                        <span className="h-2 w-2 rounded-full bg-blue-500"></span>
                        {userInfo.role}
                      </div>
                    )}
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-4"></div>

                  {/* Details */}
                  <div className="space-y-3">
                    {personalDetails?.designation && (
                      <div>
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                          Designation
                        </p>
                        <p className="text-base text-gray-900 font-medium">
                          {personalDetails.designation}
                        </p>
                      </div>
                    )}

                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                        Email
                      </p>
                      <p className="text-sm text-gray-700 break-all">
                        {getDisplayEmail()}
                      </p>
                    </div>

                    {personalDetails?.description && (
                      <div>
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                          About
                        </p>
                        <p className="text-sm text-gray-700 leading-relaxed">
                          {personalDetails.description}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Footer */}
                <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>Employee ID Card</span>
                    <span>{new Date().getFullYear()}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Footer */}
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-end">
            <Dialog.Close asChild>
              <Button variant="primary">
                Close
              </Button>
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

