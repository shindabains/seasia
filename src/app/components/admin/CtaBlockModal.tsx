"use client";

import { ImageIcon, Loader2, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  BlogCtaBlockAttributes,
  CTA_BLOCK_DEFAULTS,
  normalizeCtaBlockAttributes,
  renderBlogCtaBlockHtml,
} from '@/lib/blog/cta-block';

interface CtaBlockModalProps {
  isOpen: boolean;
  isEditing: boolean;
  initialValue?: Partial<BlogCtaBlockAttributes> | null;
  onCancel: () => void;
  onConfirm: (attrs: BlogCtaBlockAttributes) => void;
  onUploadImage?: (file: File) => Promise<string>;
}

const colorPresets = ['#4f63e7', '#1d4ed8', '#0f766e', '#111827', '#f97316', '#7c3aed'];

function getGradientColors(gradient: string) {
  const colors = gradient.match(/#[0-9a-fA-F]{3,6}/g);
  return {
    from: colors?.[0] || '#4f63e7',
    to: colors?.[1] || '#6d7df3',
  };
}

export default function CtaBlockModal({
  isOpen,
  isEditing,
  initialValue,
  onCancel,
  onConfirm,
  onUploadImage,
}: CtaBlockModalProps) {
  const [form, setForm] = useState<BlogCtaBlockAttributes>(CTA_BLOCK_DEFAULTS);
  const [useGradient, setUseGradient] = useState(false);
  const [gradientFrom, setGradientFrom] = useState('#4f63e7');
  const [gradientTo, setGradientTo] = useState('#6d7df3');
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;

    const normalized = normalizeCtaBlockAttributes(initialValue || CTA_BLOCK_DEFAULTS);
    const colors = getGradientColors(normalized.backgroundGradient);
    setForm(normalized);
    setUseGradient(Boolean(normalized.backgroundGradient));
    setGradientFrom(colors.from);
    setGradientTo(colors.to);
    setError('');
  }, [initialValue, isOpen]);

  const previewHtml = useMemo(() => renderBlogCtaBlockHtml(form), [form]);

  if (!isOpen) return null;

  const updateField = <K extends keyof BlogCtaBlockAttributes>(
    key: K,
    value: BlogCtaBlockAttributes[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const applyGradient = (from: string, to: string) => {
    setGradientFrom(from);
    setGradientTo(to);
    updateField('backgroundGradient', `linear-gradient(135deg, ${from} 0%, ${to} 100%)`);
  };

  const handleGradientToggle = (enabled: boolean) => {
    setUseGradient(enabled);
    updateField(
      'backgroundGradient',
      enabled ? `linear-gradient(135deg, ${gradientFrom} 0%, ${gradientTo} 100%)` : '',
    );
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !onUploadImage) return;

    try {
      setIsUploading(true);
      setError('');
      const imageUrl = await onUploadImage(file);
      updateField('imageUrl', imageUrl);
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : 'Failed to upload CTA image');
    } finally {
      setIsUploading(false);
      event.target.value = '';
    }
  };

  const handleSubmit = () => {
    if (!form.title.trim()) {
      setError('CTA title is required.');
      return;
    }
    if (!form.buttonText.trim()) {
      setError('CTA button text is required.');
      return;
    }

    onConfirm(normalizeCtaBlockAttributes(form));
  };

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-slate-900/60 px-4 py-6">
      <div className="w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl bg-white shadow-2xl border border-sky-100">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-sky-100 bg-white px-6 py-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              {isEditing ? 'Edit CTA Block' : 'Insert CTA Block'}
            </h2>
            <p className="text-sm text-gray-500">Configure the CTA exactly as it should appear in the blog body.</p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-800"
            aria-label="Close CTA modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid gap-6 p-6 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.8fr)]">
          <div className="space-y-5">
            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                {error}
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-sm font-semibold text-gray-800">Title</label>
              <input
                value={form.title}
                onChange={(event) => updateField('title', event.target.value)}
                className="w-full rounded-lg border-2 border-sky-100 px-3 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
                placeholder="CTA heading"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-semibold text-gray-800">Subtitle / Description</label>
              <textarea
                value={form.subtitle}
                onChange={(event) => updateField('subtitle', event.target.value)}
                rows={4}
                className="w-full resize-y rounded-lg border-2 border-sky-100 px-3 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
                placeholder="Add one or more lines of supporting CTA copy"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-gray-800">CTA Button Text</label>
                <input
                  value={form.buttonText}
                  onChange={(event) => updateField('buttonText', event.target.value)}
                  className="w-full rounded-lg border-2 border-sky-100 px-3 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-gray-800">CTA Button URL</label>
                <input
                  value={form.buttonUrl}
                  onChange={(event) => updateField('buttonUrl', event.target.value)}
                  className="w-full rounded-lg border-2 border-sky-100 px-3 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
                  placeholder="https://example.com or /contact"
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-gray-800">Background Color</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={form.backgroundColor}
                    onChange={(event) => updateField('backgroundColor', event.target.value)}
                    className="h-10 w-12 rounded border border-sky-100 bg-white"
                  />
                  <input
                    value={form.backgroundColor}
                    onChange={(event) => updateField('backgroundColor', event.target.value)}
                    className="min-w-0 flex-1 rounded-lg border-2 border-sky-100 px-3 py-2.5 text-sm font-mono focus:border-sky-500 focus:outline-none"
                  />
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {colorPresets.map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => updateField('backgroundColor', color)}
                      className="h-7 w-7 rounded-full border border-gray-200 shadow-sm"
                      style={{ backgroundColor: color }}
                      aria-label={`Use ${color} background`}
                    />
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-gray-800">Text Color</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={form.textColor}
                    onChange={(event) => updateField('textColor', event.target.value)}
                    className="h-10 w-12 rounded border border-sky-100 bg-white"
                  />
                  <input
                    value={form.textColor}
                    onChange={(event) => updateField('textColor', event.target.value)}
                    className="min-w-0 flex-1 rounded-lg border-2 border-sky-100 px-3 py-2.5 text-sm font-mono focus:border-sky-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-sky-100 bg-sky-50/50 p-4">
              <label className="flex items-center gap-3 text-sm font-semibold text-gray-800">
                <input
                  type="checkbox"
                  checked={useGradient}
                  onChange={(event) => handleGradientToggle(event.target.checked)}
                  className="h-4 w-4 rounded border-sky-300 text-sky-600"
                />
                Use background gradient
              </label>
              {useGradient && (
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-gray-600">Gradient From</label>
                    <input
                      type="color"
                      value={gradientFrom}
                      onChange={(event) => applyGradient(event.target.value, gradientTo)}
                      className="h-10 w-full rounded border border-sky-100 bg-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-gray-600">Gradient To</label>
                    <input
                      type="color"
                      value={gradientTo}
                      onChange={(event) => applyGradient(gradientFrom, event.target.value)}
                      className="h-10 w-full rounded border border-sky-100 bg-white"
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-gray-800">Button Style</label>
                <select
                  value={form.buttonVariant}
                  onChange={(event) => updateField('buttonVariant', event.target.value as BlogCtaBlockAttributes['buttonVariant'])}
                  className="w-full rounded-lg border-2 border-sky-100 px-3 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
                >
                  <option value="primary">Primary</option>
                  <option value="secondary">Secondary</option>
                  <option value="outline">Outline</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-gray-800">Padding</label>
                  <input
                    type="number"
                    min={12}
                    max={64}
                    value={form.padding}
                    onChange={(event) => updateField('padding', Number(event.target.value))}
                    className="w-full rounded-lg border-2 border-sky-100 px-3 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-gray-800">Radius</label>
                  <input
                    type="number"
                    min={0}
                    max={32}
                    value={form.borderRadius}
                    onChange={(event) => updateField('borderRadius', Number(event.target.value))}
                    className="w-full rounded-lg border-2 border-sky-100 px-3 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 p-4">
              <div className="mb-3 flex items-center gap-2">
                <ImageIcon className="h-4 w-4 text-sky-600" />
                <h3 className="text-sm font-semibold text-gray-800">Right-Side Image</h3>
              </div>
              <div className="space-y-3">
                <input
                  value={form.imageUrl}
                  onChange={(event) => updateField('imageUrl', event.target.value)}
                  className="w-full rounded-lg border-2 border-sky-100 px-3 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
                  placeholder="/uploads/blogs/image.png or https://..."
                />
                <input
                  value={form.imageAlt}
                  onChange={(event) => updateField('imageAlt', event.target.value)}
                  className="w-full rounded-lg border-2 border-sky-100 px-3 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
                  placeholder="Image alt text"
                />
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-sm font-semibold text-sky-700 hover:bg-sky-100">
                  {isUploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImageIcon className="h-4 w-4" />}
                  {isUploading ? 'Uploading...' : 'Upload Image'}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    disabled={isUploading}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          </div>

          <aside className="space-y-3">
            <p className="text-sm font-semibold text-gray-800">Live Preview</p>
            <div
              className="blog-detail-content rounded-xl border border-gray-200 bg-white p-3"
              dangerouslySetInnerHTML={{ __html: previewHtml }}
            />
          </aside>
        </div>

        <div className="sticky bottom-0 flex justify-end gap-3 border-t border-sky-100 bg-white px-6 py-4">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="rounded-lg bg-gradient-to-r from-sky-500 to-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:from-sky-600 hover:to-blue-700"
          >
            {isEditing ? 'Update CTA Block' : 'Insert CTA Block'}
          </button>
        </div>
      </div>
    </div>
  );
}
