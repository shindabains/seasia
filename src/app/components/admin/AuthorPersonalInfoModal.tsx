"use client";

import Button from '@/app/components/ui/Button';
import * as Dialog from '@radix-ui/react-dialog';
import { Text } from '@radix-ui/themes';
import { AlertCircle, Loader2, Upload, UserCircle, X } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { ToastContainer, useToast } from '@/app/components/ui/ToastContainer';
import { compressImageIfNeeded } from '@/lib/utils/imageCompression';
import { FetchError, fetchJson } from '@/lib/utils/fetchJson';

function getErrorMessageFromUnknown(value: unknown): string | undefined {
  if (!value || typeof value !== 'object') return undefined;
  const record = value as Record<string, unknown>;
  const error = record.error;
  const message = record.message;
  if (typeof error === 'string' && error) return error;
  if (typeof message === 'string' && message) return message;
  return undefined;
}

interface Author {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
  createdAt: string;
  personalData: {
    id: string;
    authorId: string;
    avatar: string | null;
    firstName: string;
    lastName: string;
    designation: string;
    officeEmail: string;
    description: string;
    createdAt: string;
    updatedAt: string;
  } | null;
}

interface AuthorPersonalInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  author: Author | null;
}

type AuthorPersonalDataUpdateResponse =
  | { success: true }
  | { success: false; error?: string };

export default function AuthorPersonalInfoModal({
  isOpen,
  onClose,
  onSuccess,
  author,
}: AuthorPersonalInfoModalProps) {
  const { showToast, removeToast, toasts } = useToast();
  const [saving, setSaving] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    avatar: '',
    firstName: '',
    lastName: '',
    designation: '',
    officeEmail: '',
    description: '',
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Reset form when modal opens or author changes
  useEffect(() => {
    if (isOpen && author) {
      if (author.personalData) {
        setFormData({
          avatar: author.personalData.avatar || '',
          firstName: author.personalData.firstName || '',
          lastName: author.personalData.lastName || '',
          designation: author.personalData.designation || '',
          officeEmail: author.personalData.officeEmail || '',
          description: author.personalData.description || '',
        });
      } else {
        setFormData({
          avatar: '',
          firstName: '',
          lastName: '',
          designation: '',
          officeEmail: '',
          description: '',
        });
      }
      setError(null);
      setSuccess(null);
    }
  }, [isOpen, author]);

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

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
      setFormData((prev) => ({ ...prev, avatar: result.fileUrl }));

      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to upload avatar';
      setError(errorMessage);
      showToast(errorMessage, 'error');
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError(null);
    setSuccess(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving || uploadingAvatar || !author) return;

    setSaving(true);
    setError(null);
    setSuccess(null);

    try {
      const data = await fetchJson<AuthorPersonalDataUpdateResponse>(`/api/admin/authors/personal-data/${author.id}`, {
        method: 'PUT',
        body: formData,
        timeoutMs: 15000
      });

      if (data.success) {
        setSuccess('Author personal information updated successfully');
        setTimeout(() => {
          onSuccess();
          onClose();
        }, 800);
      } else {
        setError(getErrorMessageFromUnknown(data as unknown) || 'Failed to update personal information');
      }
    } catch (err) {
      console.error('Error updating author personal information:', err);
      if (err instanceof FetchError) {
        setError(getErrorMessageFromUnknown(err.data) || err.message || 'Failed to update personal information');
      } else {
        setError('An unexpected error occurred');
      }
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    // Reset to original data
    if (author?.personalData) {
      setFormData({
        avatar: author.personalData.avatar || '',
        firstName: author.personalData.firstName || '',
        lastName: author.personalData.lastName || '',
        designation: author.personalData.designation || '',
        officeEmail: author.personalData.officeEmail || '',
        description: author.personalData.description || '',
      });
    } else {
      setFormData({
        avatar: '',
        firstName: '',
        lastName: '',
        designation: '',
        officeEmail: '',
        description: '',
      });
    }
    setError(null);
    setSuccess(null);
    onClose();
  };

  const getAvatarDisplay = () => {
    if (formData.avatar) return null;

    const name = author?.name || '';
    const initials = name
      .trim()
      .split(' ')
      .filter((n) => n.length > 0)
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

    return initials || 'AU';
  };

  if (!author) return null;

  return (
    <Dialog.Root open={isOpen} onOpenChange={onClose}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]" />
        <Dialog.Content className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl max-h-[90vh] bg-white rounded-2xl shadow-2xl z-[101] overflow-hidden border border-gray-200/50 flex flex-col">
          {/* Header */}
          <div className="px-6 py-5 bg-gradient-to-r from-blue-50 to-white border-b border-gray-200/80 flex items-center justify-between flex-shrink-0">
            <div className="flex-1 min-w-0">
              <Dialog.Title className="text-xl font-semibold text-gray-900">
                {author.personalData ? 'Edit' : 'Create'} Author Personal Information
              </Dialog.Title>
              <Dialog.Description className="text-sm text-gray-600 mt-1">
                {author.personalData ? 'Update' : 'Add'} personal information for {author.name}
              </Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <button
                className="text-gray-400 hover:text-gray-700 hover:bg-gray-100 p-2 rounded-xl transition"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </Dialog.Close>
          </div>

          {/* Body + Form */}
          <div className="flex-1 overflow-y-auto p-6">
            {/* Success / Error Messages */}
            {success && (
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg mb-6">
                <div className="flex items-center gap-2">
                  <div className="h-5 w-5 rounded-full bg-green-500 flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <Text size="2" className="text-green-800">{success}</Text>
                </div>
              </div>
            )}

            {error && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg mb-6">
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-red-600" />
                  <Text size="2" className="text-red-800">{error}</Text>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* System Account Info (Read-only) */}
              <div className="bg-gray-50 rounded-lg border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <UserCircle className="h-5 w-5 text-gray-600" />
                  System Account Information
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  These fields are managed by the system and cannot be edited here.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                    <input
                      type="text"
                      value={author.name}
                      disabled
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600 cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input
                      type="email"
                      value={author.email}
                      disabled
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600 cursor-not-allowed"
                    />
                  </div>
                </div>
              </div>

              {/* Personal Profile */}
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900">Personal Profile</h3>

                {/* Avatar */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Profile Image (Avatar)
                  </label>
                  <div className="flex items-start gap-6">
                    <div className="relative flex-shrink-0">
                      {formData.avatar ? (
                        <div className="relative">
                          <Image
                            src={formData.avatar}
                            alt="Author avatar"
                            width={100}
                            height={100}
                            className="rounded-full object-cover border-4 border-gray-200"
                          />
                          <button
                            type="button"
                            onClick={() => setFormData((prev) => ({ ...prev, avatar: '' }))}
                            className="absolute -top-2 -right-2 h-7 w-7 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600 shadow-lg"
                            aria-label="Remove avatar"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      ) : (
                        <div className="h-24 w-24 rounded-full bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center text-white text-3xl font-bold border-4 border-dashed border-gray-300">
                          {getAvatarDisplay()}
                        </div>
                      )}
                    </div>

                    <div className="flex-1">
                      <label className="cursor-pointer">
                        <div className="inline-flex items-center gap-2 px-5 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition disabled:opacity-50 disabled:cursor-not-allowed">
                          {uploadingAvatar ? (
                            <>
                              <Loader2 className="h-5 w-5 animate-spin" />
                              <span className="text-gray-700">Uploading...</span>
                            </>
                          ) : (
                            <>
                              <Upload className="h-5 w-5 text-gray-600" />
                              <span className="text-gray-700 font-medium">Upload New Image</span>
                            </>
                          )}
                        </div>
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
                          onChange={handleAvatarUpload}
                          className="hidden"
                          disabled={uploadingAvatar}
                        />
                      </label>
                      <p className="text-xs text-gray-500 mt-2">
                        Recommended: Square image. Max 5MB (PNG, JPG, GIF, WebP)
                      </p>
                    </div>
                  </div>
                </div>

                {/* Name Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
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
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                      placeholder="John"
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
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                      placeholder="Doe"
                    />
                  </div>
                </div>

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
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    placeholder="e.g. Senior Writer, Editor-in-Chief"
                  />
                </div>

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
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    placeholder="john.doe@company.com"
                  />
                </div>

                <div>
                  <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                    Description / Bio
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    placeholder="Write a short bio about the author..."
                  />
                </div>
              </div>

              {/* Footer Buttons - INSIDE the form */}
              <div className="flex justify-end gap-3 pt-6 border-t border-gray-200 -mx-6 px-6 pb-6 bg-gray-50 -mb-6 mt-8">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={handleCancel}
                  disabled={saving || uploadingAvatar}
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
                      Saving...
                    </>
                  ) : author.personalData ? (
                    'Update Information'
                  ) : (
                    'Create Profile'
                  )}
                </Button>
              </div>
            </form>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </Dialog.Root>
  );
}