"use client";

import { Loader2, Save, X } from "lucide-react";
import { useEffect, useState } from "react";

export interface PortfolioSubcategoryRow {
  _id: string;
  main_category_id: string;
  title: string;
  description?: string;
  live?: boolean;
  mainCategoryTitle?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface PortfolioMainCategoryOption {
  _id: string;
  title: string;
}

interface PortfolioSubcategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  editingItem?: PortfolioSubcategoryRow | null;
  mainCategories: PortfolioMainCategoryOption[];
}

export default function PortfolioSubcategoryModal({
  isOpen,
  onClose,
  onSuccess,
  editingItem,
  mainCategories,
}: PortfolioSubcategoryModalProps) {
  const isEditing = Boolean(editingItem?._id);
  const [form, setForm] = useState({
    main_category_id: "",
    title: "",
    description: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      if (editingItem) {
        setForm({
          main_category_id: editingItem.main_category_id || "",
          title: editingItem.title || "",
          description: editingItem.description || "",
        });
      } else {
        setForm({
          main_category_id: mainCategories[0]?._id || "",
          title: "",
          description: "",
        });
      }
      setError(null);
    }
  }, [isOpen, editingItem, mainCategories]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      if (!form.main_category_id?.trim() || !form.title.trim()) {
        setError("Main category and title are required");
        setLoading(false);
        return;
      }
      const method = isEditing ? "PUT" : "POST";
      const url = isEditing
        ? `/api/admin/portfolio-subcategories/${editingItem!._id}`
        : "/api/admin/portfolio-subcategories";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          main_category_id: form.main_category_id.trim(),
          title: form.title.trim(),
          description: form.description.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Request failed");
      onSuccess();
      onClose();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Request failed");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative z-[100000] w-[92%] max-w-lg bg-white shadow-xl rounded-lg overflow-hidden">
        <div className="bg-gradient-to-r from-gray-50 to-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                {isEditing ? "Edit Subcategory" : "Add Subcategory"}
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                {isEditing
                  ? "Update subcategory details"
                  : "Create a subcategory under a main category"}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 p-2 hover:bg-gray-100 rounded-lg"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
        <form onSubmit={onSubmit} className="p-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Main Category <span className="text-red-500">*</span>
              </label>
              <select
                required
                value={form.main_category_id}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, main_category_id: e.target.value }))
                }
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Select main category</option>
                {mainCategories.map((mc) => (
                  <option key={mc._id} value={mc._id}>
                    {mc.title}
                  </option>
                ))}
              </select>
              {mainCategories.length === 0 && (
                <p className="mt-1 text-xs text-amber-600">
                  Create a main category first.
                </p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Title <span className="text-red-500">*</span>
              </label>
              <input
                required
                type="text"
                value={form.title}
                onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g. E-commerce, CMS"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, description: e.target.value }))
                }
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                placeholder="Optional description"
              />
            </div>
            {error && (
              <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 px-4 py-3 rounded-lg border border-red-200">
                <X className="h-4 w-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}
          </div>
          <div className="mt-6 flex justify-end gap-3 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-lg border-2 border-gray-300 text-gray-700 hover:bg-gray-50 font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || mainCategories.length === 0}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60 font-medium"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {isEditing ? "Updating..." : "Creating..."}
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  {isEditing ? "Update" : "Create"}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
