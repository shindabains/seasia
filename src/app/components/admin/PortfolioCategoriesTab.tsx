"use client";

import { useCallback, useEffect, useState } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import { Box, Badge } from "@radix-ui/themes";
import { FolderTree, Layers, Plus, RefreshCw } from "lucide-react";
import PortfolioMainCategoryList from "./PortfolioMainCategoryList";
import PortfolioMainCategoryModal, {
  type PortfolioMainCategoryRow,
} from "./PortfolioMainCategoryModal";
import PortfolioSubcategoryList from "./PortfolioSubcategoryList";
import PortfolioSubcategoryModal, {
  type PortfolioSubcategoryRow,
  type PortfolioMainCategoryOption,
} from "./PortfolioSubcategoryModal";

type CategoryTab = "main" | "sub";

interface CategoryStats {
  mainTotal: number;
  subTotal: number;
}

export default function PortfolioCategoriesTab() {
  const [activeTab, setActiveTab] = useState<CategoryTab>("main");
  const [mainCategories, setMainCategories] = useState<PortfolioMainCategoryRow[]>([]);
  const [mainCategoriesOptions, setMainCategoriesOptions] = useState<PortfolioMainCategoryOption[]>(
    []
  );
  const [subcategories, setSubcategories] = useState<PortfolioSubcategoryRow[]>([]);
  const [stats, setStats] = useState<CategoryStats>({ mainTotal: 0, subTotal: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const [mainModalOpen, setMainModalOpen] = useState(false);
  const [subModalOpen, setSubModalOpen] = useState(false);
  const [editingMain, setEditingMain] = useState<PortfolioMainCategoryRow | null>(null);
  const [editingSub, setEditingSub] = useState<PortfolioSubcategoryRow | null>(null);

  const fetchAll = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const [mainRes, subRes, mainStatsRes, subStatsRes] = await Promise.all([
        fetch("/api/admin/portfolio-main-categories"),
        fetch("/api/admin/portfolio-subcategories"),
        fetch("/api/admin/portfolio-main-categories?statsOnly=true"),
        fetch("/api/admin/portfolio-subcategories?statsOnly=true"),
      ]);
      if (!mainRes.ok || !subRes.ok) throw new Error("Failed to load categories");

      const mainData = await mainRes.json();
      const subData = await subRes.json();
      const mainStatsData = await mainStatsRes.json();
      const subStatsData = await subStatsRes.json();

      setMainCategories(mainData.items || []);
      setMainCategoriesOptions(
        (mainData.items || []).map((i: PortfolioMainCategoryRow) => ({
          _id: i._id,
          title: i.title,
        }))
      );
      setSubcategories(subData.items || []);
      setStats({
        mainTotal: mainStatsData.stats?.total ?? 0,
        subTotal: subStatsData.stats?.total ?? 0,
      });
    } catch (err) {
      console.error("Error loading categories", err);
      setError("Unable to load categories");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAll();
  }, [fetchAll, refreshKey]);

  const handleRefresh = () => {
    setRefreshKey((k) => k + 1);
  };

  const openMainModal = (item?: PortfolioMainCategoryRow | null) => {
    setEditingMain(item ?? null);
    setMainModalOpen(true);
  };
  const openSubModal = (item?: PortfolioSubcategoryRow | null) => {
    setEditingSub(item ?? null);
    setSubModalOpen(true);
  };

  return (
    <>
      <Tabs.Root
        value={activeTab}
        onValueChange={(v) => setActiveTab(v as CategoryTab)}
        className="w-full"
      >
        {/* Tab list + actions row (like portfolio management) */}
        <div className="px-2 py-4 border-b border-gray-100 bg-gray-50/50 rounded-t-2xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Tabs.List className="flex gap-1 p-1 rounded-lg bg-gray-100 border border-gray-200 w-fit">
              <Tabs.Trigger
                value="main"
                className={`rounded-md px-4 py-2 text-sm font-medium transition-all ${
                  activeTab === "main"
                    ? "bg-white border border-blue-200 shadow-sm text-blue-700"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                }`}
              >
                Main Categories
              </Tabs.Trigger>
              <Tabs.Trigger
                value="sub"
                className={`rounded-md px-4 py-2 text-sm font-medium transition-all ${
                  activeTab === "sub"
                    ? "bg-white border border-emerald-200 shadow-sm text-emerald-700"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                }`}
              >
                Subcategories
              </Tabs.Trigger>
            </Tabs.List>
            {activeTab === "main" && (
              <div className="flex items-center gap-3">
                <Badge variant="soft" color="gray" className="!px-4 !py-2 !rounded-md">
                  Total: {loading ? "--" : stats.mainTotal}
                </Badge>
                <button
                  type="button"
                  onClick={() => openMainModal(null)}
                  className="inline-flex items-center gap-2 rounded-md border border-blue-200 bg-white px-3 py-2 text-sm font-semibold text-blue-700 shadow-sm hover:bg-blue-50 cursor-pointer"
                >
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                    <Plus className="h-3.5 w-3.5" />
                  </div>
                  <span>Add Main Category</span>
                </button>
              </div>
            )}
            {activeTab === "sub" && (
              <div className="flex items-center gap-3">
                <Badge variant="soft" color="gray" className="!px-4 !py-2 !rounded-md">
                  Total: {loading ? "--" : stats.subTotal}
                </Badge>
                <button
                  type="button"
                  onClick={() => openSubModal(null)}
                  className="inline-flex items-center gap-2 rounded-md border border-emerald-200 bg-white px-3 py-2 text-sm font-semibold text-emerald-700 shadow-sm hover:bg-emerald-50 cursor-pointer"
                >
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <Plus className="h-3.5 w-3.5" />
                  </div>
                  <span>Add Sub Category</span>
                </button>
              </div>
            )}
          </div>

          {error && (
            <div className="flex items-center gap-2 text-sm text-red-600 mt-3">
              {error}
              <button
                type="button"
                onClick={handleRefresh}
                className="inline-flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700"
              >
                <RefreshCw className="h-3 w-3" />
                Retry
              </button>
            </div>
          )}
        </div>

        {/* Main Categories tab content */}
        <Tabs.Content value="main" className="mt-0 outline-none">
          <div className="rounded-b-2xl border border-t-0 border-gray-100 bg-white shadow-sm overflow-hidden">
            <div className="p-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <div
                  className="rounded-md border border-gray-200 p-4 hover:shadow-lg transition-all relative overflow-hidden bg-white"
                >
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 bg-blue-500 w-0.5 h-2/3 rounded-r" />
                  <div className="relative z-10 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                        Total Main Category
                      </p>
                      <p className="text-2xl font-bold text-gray-900">
                        {loading ? "--" : stats.mainTotal.toLocaleString()}
                      </p>
                    </div>
                    <div className="flex h-8 w-8 items-center justify-center rounded-sm bg-blue-50 text-blue-600 border border-gray-200">
                      <FolderTree className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </div>
              <Box className="border border-gray-100 rounded-xl overflow-hidden">
                <PortfolioMainCategoryList
                  items={mainCategories}
                  loading={loading}
                  error={error}
                  refreshKey={refreshKey}
                  onRefresh={handleRefresh}
                  onEdit={(item) => openMainModal(item)}
                />
              </Box>
            </div>
          </div>
        </Tabs.Content>

        {/* Subcategories tab content */}
        <Tabs.Content value="sub" className="mt-0 outline-none">
          <div className="rounded-b-2xl border border-t-0 border-gray-100 bg-white shadow-sm overflow-hidden">
            <div className="p-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <div
                  className="rounded-md border border-gray-200 p-4 hover:shadow-lg transition-all relative overflow-hidden bg-white"
                >
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 bg-emerald-500 w-0.5 h-2/3 rounded-r" />
                  <div className="relative z-10 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                        Total Sub Category
                      </p>
                      <p className="text-2xl font-bold text-gray-900">
                        {loading ? "--" : stats.subTotal.toLocaleString()}
                      </p>
                    </div>
                    <div className="flex h-8 w-8 items-center justify-center rounded-sm bg-emerald-50 text-emerald-600 border border-gray-200">
                      <Layers className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </div>
              <Box className="border border-gray-100 rounded-xl overflow-hidden">
                <PortfolioSubcategoryList
                  items={subcategories}
                  mainCategories={mainCategoriesOptions}
                  loading={loading}
                  error={error}
                  onRefresh={handleRefresh}
                  onEdit={(item) => openSubModal(item)}
                />
              </Box>
            </div>
          </div>
        </Tabs.Content>
      </Tabs.Root>

      <PortfolioMainCategoryModal
        isOpen={mainModalOpen}
        onClose={() => {
          setMainModalOpen(false);
          setEditingMain(null);
        }}
        onSuccess={handleRefresh}
        editingItem={editingMain}
      />
      <PortfolioSubcategoryModal
        isOpen={subModalOpen}
        onClose={() => {
          setSubModalOpen(false);
          setEditingSub(null);
        }}
        onSuccess={handleRefresh}
        editingItem={editingSub}
        mainCategories={mainCategoriesOptions}
      />
    </>
  );
}
