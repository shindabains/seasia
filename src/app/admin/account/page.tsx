"use client"
import { Box, Text } from '@radix-ui/themes';
import { AlertCircle, Eye, Loader2, Upload, UserCircle, X } from 'lucide-react';
import { useSession } from 'next-auth/react';
import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/app/components/ui/Button';
import UserProfileCardModal from '@/app/components/admin/UserProfileCardModal';
import { ToastContainer, useToast } from '@/app/components/ui/ToastContainer';
import { compressImageIfNeeded } from '@/lib/utils/imageCompression';
import { FetchError, fetchJson } from '@/lib/utils/fetchJson';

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

type AccountPersonalDetailsResponse =
  | { success: true; user: UserInfo; personalDetails: PersonalDetails }
  | { success: false; error?: string; message?: string };

function getErrorMessageFromUnknown(value: unknown): string | undefined {
  if (!value || typeof value !== 'object') return undefined;
  const record = value as Record<string, unknown>;
  const error = record.error;
  const message = record.message;
  if (typeof error === 'string' && error) return error;
  if (typeof message === 'string' && message) return message;
  return undefined;
}

export default function AccountManagement() {
  const { data: session } = useSession();
  const router = useRouter();
  const { showToast, removeToast, toasts } = useToast();
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
  const [personalDetails, setPersonalDetails] = useState<PersonalDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [redirectAfterPreview, setRedirectAfterPreview] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    avatar: '',
    firstName: '',
    lastName: '',
    designation: '',
    officeEmail: '',
    description: ''
  });

  // Fetch user data and personal details
  const fetchData = useCallback(async () => {
    if (!session?.user?.id) return;

    setLoading(true);
    setError(null);
    try {
      const data = await fetchJson<AccountPersonalDetailsResponse>('/api/account/personal-details', { cache: 'no-store', timeoutMs: 10000 });
      if (data.success) {
        setUserInfo(data.user);
        setPersonalDetails(data.personalDetails);
        setFormData({
          avatar: data.personalDetails.avatar || '',
          firstName: data.personalDetails.firstName || '',
          lastName: data.personalDetails.lastName || '',
          designation: data.personalDetails.designation || '',
          officeEmail: data.personalDetails.officeEmail || '',
          description: data.personalDetails.description || ''
        });
      } else {
        setError(getErrorMessageFromUnknown(data as unknown) || 'Failed to load account data');
      }
    } catch (err) {
      console.error('Error fetching account data:', err);
      if (err instanceof FetchError) {
        setError(getErrorMessageFromUnknown(err.data) || err.message || 'Failed to load account data');
      } else {
        setError('Failed to load account data');
      }
    } finally {
      setLoading(false);
    }
  }, [session]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Handle avatar upload
  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      setError('Invalid file type. Only JPEG, PNG, GIF, and WebP images are allowed.');
      showToast('Invalid file type. Only JPEG, PNG, GIF, and WebP images are allowed.', 'error');
      return;
    }

    setError(null);
    setUploadingAvatar(true);

    try {
      // Compress image if needed (will compress to below 1MB)
      const compressedFile = await compressImageIfNeeded(file, showToast);

      const formDataUpload = new FormData();
      formDataUpload.append('file', compressedFile);

      const response = await fetch('/api/admin/media/upload', {
        method: 'POST',
        body: formDataUpload,
      });

      if (!response.ok) {
        const contentType = response.headers.get('content-type');
        let errorData;
        if (contentType && contentType.includes('application/json')) {
          errorData = await response.json();
        } else {
          const text = await response.text();
          throw new Error(text || 'Failed to upload avatar');
        }
        throw new Error(errorData.error || 'Failed to upload avatar');
      }

      const result = await response.json();
      setFormData(prev => ({ ...prev, avatar: result.fileUrl }));

      // Clear the input
      if (e.target) {
        e.target.value = '';
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to upload avatar';
      setError(errorMessage);
      showToast(errorMessage, 'error');
    } finally {
      setUploadingAvatar(false);
    }
  };

  // Handle form input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError(null);
    setSuccess(null);
  };

  // Handle form submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;

    setSaving(true);
    setError(null);
    setSuccess(null);

    try {
      const data = await fetchJson<AccountPersonalDetailsResponse>('/api/account/personal-details', {
        method: 'PUT',
        body: formData,
        timeoutMs: 15000
      });
      if (data.success) {
        setPersonalDetails(data.personalDetails);
        setSuccess('Personal details updated successfully');
        // After successful update, open preview and mark for redirect when closed
        setIsPreviewOpen(true);
        setRedirectAfterPreview(true);
      } else {
        setError(getErrorMessageFromUnknown(data as unknown) || 'Failed to update personal details');
      }
    } catch (err) {
      console.error('Error updating personal details:', err);
      if (err instanceof FetchError) {
        setError(getErrorMessageFromUnknown(err.data) || err.message || 'Failed to update personal details');
      } else {
        setError('Failed to update personal details');
      }
    } finally {
      setSaving(false);
    }
  };

  // Handle closing of preview modal
  const handlePreviewClose = () => {
    setIsPreviewOpen(false);
    if (redirectAfterPreview) {
      // Redirect to main admin dashboard after closing preview post-update
      router.push('/admin');
    }
  };

  // Handle cancel
  const handleCancel = () => {
    if (personalDetails) {
      setFormData({
        avatar: personalDetails.avatar || '',
        firstName: personalDetails.firstName || '',
        lastName: personalDetails.lastName || '',
        designation: personalDetails.designation || '',
        officeEmail: personalDetails.officeEmail || '',
        description: personalDetails.description || ''
      });
    }
    setError(null);
    setSuccess(null);
  };

  // Get avatar display
  const getAvatarDisplay = () => {
    if (formData.avatar) {
      return formData.avatar;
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

  // Prepare preview data from form data
  const getPreviewData = () => {
    return {
      userInfo: userInfo,
      personalDetails: {
        id: personalDetails?.id || '',
        userId: userInfo?.id || '',
        avatar: formData.avatar || null,
        firstName: formData.firstName,
        lastName: formData.lastName,
        designation: formData.designation,
        officeEmail: formData.officeEmail,
        description: formData.description,
        createdAt: personalDetails?.createdAt || new Date().toISOString(),
        updatedAt: personalDetails?.updatedAt || new Date().toISOString()
      }
    };
  };

  if (loading) {
    return (
      <Box className="bg-white rounded-xl shadow-xs border border-gray-200 p-8">
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
        </div>
      </Box>
    );
  }

  if (error && !userInfo) {
    return (
      <Box className="bg-white rounded-xl shadow-xs border border-gray-200 p-8">
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
            <AlertCircle className="h-6 w-6 text-red-600" />
          </div>
          <Text size="3" weight="medium" className="text-gray-900 mb-2">
            Error Loading Account
          </Text>
          <Text size="2" className="text-red-600 mb-4">{error}</Text>
          <Button onClick={fetchData} variant="primary">
            Try Again
          </Button>
        </div>
      </Box>
    );
  }

  return (
    <Box className="bg-white rounded-xl shadow-xs border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50 border-b border-gray-100 px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="h-1 w-1 rounded-full bg-blue-500 animate-pulse" />
          <h2 className="text-2xl font-medium text-gray-900 tracking-tight">
            Account <span className="text-blue-600">Management</span>
          </h2>
        </div>
        <p className="text-gray-600 text-sm ml-4 mt-1">
          Manage your personal account details and profile information.
        </p>
      </div>

      <div className="p-6 space-y-6">
        {/* Success/Error Messages */}
        {success && (
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center gap-2">
              <div className="h-5 w-5 rounded-full bg-green-500 flex items-center justify-center">
                <span className="text-white text-xs">✓</span>
              </div>
              <Text size="2" className="text-green-800">{success}</Text>
            </div>
          </div>
        )}

        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-red-600" />
              <Text size="2" className="text-red-800">{error}</Text>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Read-only User System Info */}
          <div className="bg-gray-50 rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <UserCircle className="h-5 w-5 text-gray-600" />
              System Account Information
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              These fields are managed by the system administrator and cannot be changed here.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  value={userInfo?.name || ''}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600 cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={userInfo?.email || ''}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600 cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Role
                </label>
                <input
                  type="text"
                  value={userInfo?.role || ''}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600 cursor-not-allowed"
                />
              </div>
            </div>
          </div>

          {/* Editable Personal Profile Section */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Personal Profile
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              Update your personal information and profile details.
            </p>

            <div className="space-y-6">
              {/* Avatar */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Profile Image (Avatar)
                </label>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    {formData.avatar ? (
                      <div className="relative">
                        <Image
                          src={formData.avatar}
                          alt="Avatar"
                          width={100}
                          height={100}
                          className="rounded-full object-cover border-2 border-gray-200"
                        />
                        <button
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, avatar: '' }))}
                          className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600 transition-colors"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <div className="h-24 w-24 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-2xl font-semibold border-2 border-gray-200">
                        {getAvatarDisplay()}
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <label className="cursor-pointer">
                      <div className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                        {uploadingAvatar ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            <span className="text-sm text-gray-700">Uploading...</span>
                          </>
                        ) : (
                          <>
                            <Upload className="h-4 w-4 text-gray-600" />
                            <span className="text-sm text-gray-700">Upload Image</span>
                          </>
                        )}
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleAvatarUpload}
                        className="hidden"
                        disabled={uploadingAvatar}
                      />
                    </label>
                    <p className="text-xs text-gray-500 mt-2">
                      PNG, JPG, GIF up to 5MB
                    </p>
                  </div>
                </div>
              </div>

              {/* First Name and Last Name */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">
                    First Name
                  </label>
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="Enter your first name"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">
                    Last Name
                  </label>
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="Enter your last name"
                  />
                </div>
              </div>

              {/* Designation */}
              <div>
                <label htmlFor="designation" className="block text-sm font-medium text-gray-700 mb-1">
                  Designation
                </label>
                <input
                  id="designation"
                  name="designation"
                  type="text"
                  value={formData.designation}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  placeholder="Enter your designation"
                />
              </div>

              {/* Office Email */}
              <div>
                <label htmlFor="officeEmail" className="block text-sm font-medium text-gray-700 mb-1">
                  Office Email
                </label>
                <input
                  id="officeEmail"
                  name="officeEmail"
                  type="email"
                  value={formData.officeEmail}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  placeholder="Enter your office email"
                />
              </div>

              {/* Description */}
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                  Description / About You
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md resize-none"
                  placeholder="Tell us about yourself..."
                />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setIsPreviewOpen(true);
                setRedirectAfterPreview(false);
              }}
              disabled={saving || uploadingAvatar}
            >
              <Eye className="h-4 w-4 mr-2" />
              Preview
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={handleCancel}
              disabled={saving}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              disabled={saving || uploadingAvatar}
            >
              {saving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  Updating...
                </>
              ) : (
                'Update'
              )}
            </Button>
          </div>
        </form>
      </div>

      {/* ID Card Preview Modal */}
      <UserProfileCardModal
        isOpen={isPreviewOpen}
        onClose={handlePreviewClose}
        userInfo={getPreviewData().userInfo}
        personalDetails={getPreviewData().personalDetails}
        loading={false}
      />
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </Box>
  );
}

