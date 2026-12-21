"use client";

import { useState } from "react";
import { Box, Text } from "@radix-ui/themes";
import { Edit, Trash2 } from "lucide-react";
import ConfirmDialog from "@/app/components/ui/ConfirmDialog";
import type { PortfolioMainCategoryRow } from "./PortfolioMainCategoryModal";

interface PortfolioMainCategoryListProps {
  items: PortfolioMainCategoryRow[];
  loading: boolean;
  error: string | null;
  refreshKey?: number;
  onRefresh: () => void;
  onEdit: (item: PortfolioMainCategoryRow) => void;
}

type ConfirmType = "delete" | "toggle-off" | "toggle-on" | null;

export default function PortfolioMainCategoryList({
  items,
  loading,
  error,
  onRefresh,
  onEdit,
}: PortfolioMainCategoryListProps) {
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmType, setConfirmType] = useState<ConfirmType>(null);
  const [confirmItem, setConfirmItem] = useState<PortfolioMainCategoryRow | null>(null);
  const [confirmLoading, setConfirmLoading] = useState(false);

  const handleToggleLive = (item: PortfolioMainCategoryRow) => {
    const isLive = item.live !== false;
    setConfirmItem(item);
    setConfirmType(isLive ? "toggle-off" : "toggle-on");
    setConfirmOpen(true);
  };

  const performToggleLive = async (item: PortfolioMainCategoryRow) => {
    const nextLive = !(item.live !== false);
    setTogglingId(item._id);
    try {
      const res = await fetch(`/api/admin/portfolio-main-categories/${item._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ live: nextLive }),
      });
      if (!res.ok) throw new Error("Failed to update");
      onRefresh();
    } catch {
      alert("Failed to update live status");
    } finally {
      setTogglingId(null);
    }
  };

  const handleDeleteClick = (item: PortfolioMainCategoryRow) => {
    setConfirmItem(item);
    setConfirmType("delete");
    setConfirmOpen(true);
  };

  const handleConfirm = async () => {
    if (!confirmItem || !confirmType) return;
    setConfirmLoading(true);
    try {
      if (confirmType === "delete") {
        const res = await fetch(`/api/admin/portfolio-main-categories/${confirmItem._id}`, {
          method: "DELETE",
        });
        if (!res.ok) throw new Error("Failed to delete");
        onRefresh();
      } else if (confirmType === "toggle-off" || confirmType === "toggle-on") {
        await performToggleLive(confirmItem);
      }
    } catch {
      alert(confirmType === "delete" ? "Failed to delete main category" : "Failed to update live status");
    } finally {
      setConfirmLoading(false);
      setConfirmOpen(false);
      setConfirmItem(null);
      setConfirmType(null);
    }
  };

  if (loading) {
    return (
      <div className="py-8 text-center text-gray-500">
        Loading main categories...
      </div>
    );
  }
  if (error) {
    return (
      <div className="py-8 text-center text-red-500">
        {error}
      </div>
    );
  }
  if (!items.length) {
    return (
      <div className="py-8 text-center text-gray-500">
        No main categories yet. Add one to get started.
      </div>
    );
  }

  return (
    <Box className="border border-gray-100 rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Title
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Description
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-28">
                Live
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {items.map((item) => {
              const isLive = item.live !== false;
              const busy = togglingId === item._id;
              return (
                <tr key={item._id}>
                  <td className="px-4 py-3">
                    <Text size="2" className="font-medium text-gray-900">
                      {item.title}
                    </Text>
                  </td>
                  <td className="px-4 py-3">
                    <Text size="2" className="text-gray-600 line-clamp-2 max-w-md">
                      {item.description || "—"}
                    </Text>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      role="switch"
                      aria-checked={isLive}
                      aria-label={isLive ? "Live: portfolios visible on site" : "Hidden: portfolios hidden on site"}
                      disabled={busy}
                      onClick={() => handleToggleLive(item)}
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 disabled:opacity-50 ${
                        isLive ? "border-emerald-300 bg-emerald-500" : "border-gray-200 bg-gray-200"
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition-transform ${
                          isLive ? "translate-x-5" : "translate-x-0.5"
                        }`}
                      />
                    </button>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => onEdit(item)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full text-gray-500 hover:text-blue-600 hover:bg-blue-50"
                        title="Edit"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteClick(item)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full text-gray-500 hover:text-red-600 hover:bg-red-50"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <ConfirmDialog
        key={`confirm-${confirmType}-${confirmItem?._id ?? ""}-${confirmOpen}`}
        open={confirmOpen}
        onOpenChange={(open) => {
          if (!open) {
            setConfirmOpen(false);
            setConfirmItem(null);
            setConfirmType(null);
          }
        }}
        title={
          confirmType === "delete"
            ? "Delete main category?"
            : confirmType === "toggle-off"
              ? "Turn category off on public site?"
              : "Turn category on for public site?"
        }
        description={
          confirmType === "delete"
            ? "This main category will be removed. Subcategories under it may be left without a parent. Portfolios using this category will no longer show it. This action can be undone from trash."
            : confirmType === "toggle-off"
              ? "All portfolios in this main category will be hidden on the public site until you turn it back on. Continue?"
              : "All portfolios in this main category will be visible on the public site again. Continue?"
        }
        confirmText={confirmType === "delete" ? "Delete" : confirmType === "toggle-off" ? "Turn off" : "Turn on"}
        cancelText="Cancel"
        variant={confirmType === "delete" ? "danger" : "warning"}
        onConfirm={handleConfirm}
        loading={confirmLoading}
      />
    </Box>
  );
}
