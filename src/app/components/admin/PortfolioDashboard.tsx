"use client";

import { useCallback, useEffect, useState } from "react";
import { Box, Badge } from "@radix-ui/themes";
import * as Tabs from "@radix-ui/react-tabs";
import { Plus, RefreshCw, FileText, Eye, EyeOff, Pencil } from "lucide-react";
import Link from "next/link";
import { SearchBar } from "@/app/components/ui/SearchBar";
import GlassmorphicSelect from "@/app/components/ui/GlassmorphicSelect";
import PortfolioList from "./PortfolioList";
import PortfolioCategoriesTab from "./PortfolioCategoriesTab";

interface PortfolioFilters {
  search: string;
  status: "all" | "published" | "draft";
  mainCategoryId: string;
  subcategoryId: string;
  siteVisibility: "all" | "live" | "down";
}

interface PortfolioStats {
  total: number;
  live: number;
  hidden: number;
  draft: number;
}

type DashboardTab = "portfolios" | "categories";

export default function PortfolioDashboard() {
  const [activeTab, setActiveTab] = useState<DashboardTab>("portfolios");
  const [filters, setFilters] = useState<PortfolioFilters>({
    search: "",
    status: "all",
    mainCategoryId: "all",
    subcategoryId: "all",
    siteVisibility: "all",
  });
  const [mainCategoryOptions, setMainCategoryOptions] = useState<{ value: string; label: string }[]>([]);
  const [subcategoryOptions, setSubcategoryOptions] = useState<{ value: string; label: string }[]>([]);
  const [refreshKey, setRefreshKey] = useState(0);
  const [stats, setStats] = useState<PortfolioStats>({
    total: 0,
    live: 0,
    hidden: 0,
    draft: 0,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // Stats are computed globally (not affected by local filters)
      const res = await fetch(`/api/admin/portfolio?statsOnly=true`);
      if (!res.ok) {
        throw new Error("Failed to load portfolio stats");
      }
      const data = await res.json();
      if (data.stats) {
        setStats({
          total: data.stats.total ?? 0,
          live: data.stats.live ?? 0,
          hidden: data.stats.hidden ?? 0,
          draft: data.stats.draft ?? 0,
        });
      }
    } catch (err) {
      console.error("Error loading portfolio stats", err);
      setError("Unable to load portfolio stats");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  useEffect(() => {
    const fetchCategoryOptions = async () => {
      try {
        const [mainRes, subRes] = await Promise.all([
          fetch("/api/admin/portfolio-main-categories"),
          fetch("/api/admin/portfolio-subcategories"),
        ]);
        if (mainRes.ok) {
          const d = await mainRes.json();
          setMainCategoryOptions(
            [{ value: "all", label: "All Main Categories" }, ...(d.items || []).map((i: { _id: string; title: string }) => ({ value: i._id, label: i.title }))]
          );
        }
        if (subRes.ok) {
          const d = await subRes.json();
          setSubcategoryOptions(
            [{ value: "all", label: "All Sub Categories" }, ...(d.items || []).map((i: { _id: string; title: string }) => ({ value: i._id, label: i.title }))]
          );
        }
      } catch {
        // non-blocking
      }
    };
    fetchCategoryOptions();
  }, []);

  const handleRefresh = () => {
    setRefreshKey((prev) => prev + 1);
    fetchStats();
  };

  return (
    <Box className="bg-white rounded-xl shadow-xs border border-gray-200 overflow-hidden">
      <Tabs.Root
        value={activeTab}
        onValueChange={(v) => setActiveTab(v as DashboardTab)}
        className="w-full"
      >
        <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50 border-b border-gray-100">
          <div className="px-6 py-6 space-y-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex-1 min-w-[240px]">
                <div className="flex items-center gap-3">
                  <div className="h-1 w-1 rounded-full bg-blue-500 animate-pulse" />
                  <h2 className="text-xl text-gray-900 tracking-tight">
                    Manage <span className="text-blue-600">Portfolios</span>
                  </h2>
                </div>
                <p className="text-gray-600 text-sm ml-4">
                  Monitor every portfolio, status, and visibility from a single place.
                </p>
              </div>
              <div className="flex items-center gap-3 flex-wrap">
                {/* Tab switch: Portfolios | Category management */}
                <Tabs.List className="flex gap-1 p-1 rounded-lg bg-gray-100 border border-gray-200">
                  <Tabs.Trigger
                    value="portfolios"
                    className={`rounded-md px-4 py-2 text-sm font-medium transition-all ${
                      activeTab === "portfolios"
                        ? "bg-white border border-blue-200 shadow-sm text-blue-700"
                        : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                    }`}
                  >
                    Portfolios
                  </Tabs.Trigger>
                  <Tabs.Trigger
                    value="categories"
                    className={`rounded-md px-4 py-2 text-sm font-medium transition-all ${
                      activeTab === "categories"
                        ? "bg-white border border-blue-200 shadow-sm text-blue-700"
                        : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                    }`}
                  >
                    Category Management
                  </Tabs.Trigger>
                </Tabs.List>
                {activeTab === "portfolios" && (
                  <>
                    <Badge variant="soft" color="gray" className="!px-4 !py-3 !rounded-md">
                      Total Results: {loading ? "--" : stats.total.toLocaleString()}
                    </Badge>
                    <Link
                      href="/admin/portfolio/new"
                      className="inline-flex items-center gap-2 rounded-md border border-blue-200 bg-white px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow cursor-pointer"
                    >
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                        <Plus className="h-3.5 w-3.5" />
                      </div>
                      <span>Add Portfolio</span>
                    </Link>
                  </>
                )}
              </div>
            </div>

            {activeTab === "portfolios" && (
              <>
                {/* Stats cards row (Blog-style) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                key: "total",
                label: "Total Portfolios",
                value: stats.total,
                icon: FileText,
                iconBg: "bg-blue-50",
                iconColor: "text-blue-600",
                borderColor: "bg-blue-500",
              },
              {
                key: "live",
                label: "Live Portfolios",
                value: stats.live,
                icon: Eye,
                iconBg: "bg-emerald-50",
                iconColor: "text-emerald-600",
                borderColor: "bg-emerald-500",
              },
              {
                key: "draft",
                label: "Drafts",
                value: stats.draft,
                icon: Pencil,
                iconBg: "bg-amber-50",
                iconColor: "text-amber-600",
                borderColor: "bg-amber-500",
              },
              {
                key: "hidden",
                label: "Hidden",
                value: stats.hidden,
                icon: EyeOff,
                iconBg: "bg-rose-50",
                iconColor: "text-rose-600",
                borderColor: "bg-rose-500",
              },
            ].map((card) => {
              const Icon = card.icon;
              const displayValue = loading ? "--" : card.value.toLocaleString();

              return (
                <div
                  key={card.key}
                  className="group rounded-md border border-gray-200 p-4 hover:shadow-lg hover:border-gray-300 transition-all duration-300 relative overflow-hidden"
                  style={{
                    background: "rgba(255, 255, 255, 0.7)",
                    backdropFilter: "blur(10px)",
                    WebkitBackdropFilter: "blur(10px)",
                  }}
                >
                  <div
                    className={`absolute left-0 top-1/2 -translate-y-1/2 ${card.borderColor}`}
                    style={{
                      width: "2px",
                      height: "66.67%",
                      borderRadius: "0 2px 2px 0",
                    }}
                  />

                  <div className="relative z-10 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                        {card.label}
                      </p>
                      <p className="text-2xl font-bold text-gray-900">{displayValue}</p>
                    </div>
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-sm ${card.iconBg} ${card.iconColor} shadow-sm transition-colors group-hover:scale-105 border border-gray-200 p-1`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              );
            })}
                </div>

                {error && (
                  <div className="flex items-center gap-2 text-sm text-red-600">
                    {error}
                    <button
                      type="button"
                      onClick={handleRefresh}
                      className="inline-flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700"
                    >
                      <RefreshCw className="h-3 w-3" />
                      <span>Retry</span>
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        <div className="p-1 bg-white">
          <Tabs.Content value="portfolios" className="mt-0 outline-none">
            <div className=" border border-gray-100 overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 bg-gray-50/50">
                <div className="flex items-center gap-4 flex-wrap justify-between">
                  <div className="w-full md:w-1/2 min-w-[200px]">
                    <SearchBar
                      value={filters.search}
                      onChange={(value) => setFilters((f) => ({ ...f, search: value }))}
                      placeholder="Search by title, client, or description..."
                    />
                  </div>
                  <div className="flex items-center gap-3 flex-wrap">
                    <GlassmorphicSelect
                      value={filters.status}
                      onChange={(value) =>
                        setFilters((f) => ({ ...f, status: value as PortfolioFilters["status"] }))
                      }
                      options={[
                        { value: "all", label: "All Status" },
                        { value: "published", label: "Published" },
                        { value: "draft", label: "Draft" },
                      ]}
                      className="min-w-[140px]"
                    />
                    <GlassmorphicSelect
                      value={filters.mainCategoryId}
                      onChange={(value) =>
                        setFilters((f) => ({ ...f, mainCategoryId: value }))
                      }
                      options={mainCategoryOptions.length ? mainCategoryOptions : [{ value: "all", label: "All Main Categories" }]}
                      className="min-w-[160px]"
                    />
                    <GlassmorphicSelect
                      value={filters.subcategoryId}
                      onChange={(value) =>
                        setFilters((f) => ({ ...f, subcategoryId: value }))
                      }
                      options={subcategoryOptions.length ? subcategoryOptions : [{ value: "all", label: "All Sub Categories" }]}
                      className="min-w-[160px]"
                    />
                    <GlassmorphicSelect
                      value={filters.siteVisibility}
                      onChange={(value) =>
                        setFilters((f) => ({ ...f, siteVisibility: value as PortfolioFilters["siteVisibility"] }))
                      }
                      options={[
                        { value: "all", label: "All site visibility" },
                        { value: "live", label: "Live on site" },
                        { value: "down", label: "Down (category)" },
                      ]}
                      className="min-w-[160px]"
                    />
                  </div>
                </div>
              </div>

              <div className="px-5 py-5">
                <PortfolioList filters={filters} refreshKey={refreshKey} onRefresh={handleRefresh} />
              </div>
            </div>
          </Tabs.Content>

          <Tabs.Content value="categories" className="mt-0 outline-none">
            <div className="rounded overflow-hidden p-2">
              <PortfolioCategoriesTab />
            </div>
          </Tabs.Content>
        </div>
      </Tabs.Root>
    </Box>
  );
}

