"use client";

import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { ADMIN_LIST_FILTERS_DEBOUNCE_MS } from "@/lib/constants/adminListUi";
import { useCallback, useEffect, useState } from "react";
import * as HoverCard from "@radix-ui/react-hover-card";
import { Box, Button, Flex, Text } from "@radix-ui/themes";
import { Edit, ExternalLink, Trash2, Eye, EyeOff, AlertCircle, Loader2, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface MainCatOption {
  _id: string;
  title: string;
  live?: boolean;
}
interface SubcatOption {
  _id: string;
  title: string;
  live?: boolean;
}

interface PortfolioListProps {
  filters: {
    search: string;
    status: "all" | "published" | "draft";
    mainCategoryId?: string;
    subcategoryId?: string;
    siteVisibility?: "all" | "live" | "down";
  };
  refreshKey?: number;
  onRefresh?: () => void;
}

const PORTFOLIO_PAGE_SIZE = 20;

interface PortfolioRow {
  _id: string;
  projectId: number;
  slug: string;
  title: string;
  description: string;
  main_category_ids?: string[];
  subcategory_ids?: string[];
  client?: string;
  status: "Draft" | "Published";
  image?: string;
  indexed?: boolean;
  isVisible?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export default function PortfolioList({
  filters,
  refreshKey,
  onRefresh,
}: PortfolioListProps) {
  const [items, setItems] = useState<PortfolioRow[]>([]);
  const [mainCategories, setMainCategories] = useState<MainCatOption[]>([]);
  const [subcategories, setSubcategories] = useState<SubcatOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [listPages, setListPages] = useState(0);

  const debouncedFilters = useDebouncedValue(filters, ADMIN_LIST_FILTERS_DEBOUNCE_MS, {
    onDebouncedCommit: () => setPage(1),
  });

  const mainTitle = useCallback(
    (id: string) => mainCategories.find((c) => c._id === id)?.title ?? id,
    [mainCategories]
  );
  const subTitle = useCallback(
    (id: string) => subcategories.find((c) => c._id === id)?.title ?? id,
    [subcategories]
  );

  // Non-live main/sub category titles for a portfolio (for display in modal)
  const getDownReasons = useCallback(
    (item: PortfolioRow): { mainTitles: string[]; subTitles: string[] } => {
      const mainTitles: string[] = [];
      const subTitles: string[] = [];
      (item.main_category_ids ?? []).forEach((id) => {
        const cat = mainCategories.find((c) => c._id === id);
        if (cat && cat.live === false) mainTitles.push(cat.title || id);
      });
      (item.subcategory_ids ?? []).forEach((id) => {
        const cat = subcategories.find((c) => c._id === id);
        if (cat && cat.live === false) subTitles.push(cat.title || id);
      });
      return { mainTitles, subTitles };
    },
    [mainCategories, subcategories]
  );

  // Down when ALL assigned main categories are not live, OR ALL assigned sub categories are not live. If any single main is live (when it has mains) and any single sub is live (when it has subs), then not down.
  const isDownDueToCategories = useCallback(
    (item: PortfolioRow) => {
      const mainIds = item.main_category_ids ?? [];
      const subIds = item.subcategory_ids ?? [];
      const hasMain = mainIds.length > 0;
      const hasSub = subIds.length > 0;
      const allMainDown =
        !hasMain ||
        mainIds.every((id) => mainCategories.find((c) => c._id === id)?.live === false);
      const allSubDown =
        !hasSub ||
        subIds.every((id) => subcategories.find((c) => c._id === id)?.live === false);
      return (hasMain && allMainDown) || (hasSub && allSubDown);
    },
    [mainCategories, subcategories]
  );

  useEffect(() => {
    const fetchCat = async () => {
      try {
        const [mainRes, subRes] = await Promise.all([
          fetch("/api/admin/portfolio-main-categories"),
          fetch("/api/admin/portfolio-subcategories"),
        ]);
        if (mainRes.ok) {
          const d = await mainRes.json();
          setMainCategories(d.items || []);
        }
        if (subRes.ok) {
          const d = await subRes.json();
          setSubcategories(d.items || []);
        }
      } catch {
        // non-blocking
      }
    };
    fetchCat();
  }, []);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        setLoading(true);
        setError(null);

        const params = new URLSearchParams();
        params.set("page", String(page));
        params.set("limit", String(PORTFOLIO_PAGE_SIZE));
        if (debouncedFilters.status !== "all") params.set("status", debouncedFilters.status);
        if (debouncedFilters.mainCategoryId && debouncedFilters.mainCategoryId !== "all")
          params.set("mainCategoryId", debouncedFilters.mainCategoryId);
        if (debouncedFilters.subcategoryId && debouncedFilters.subcategoryId !== "all")
          params.set("subcategoryId", debouncedFilters.subcategoryId);
        if (debouncedFilters.search) params.set("search", debouncedFilters.search);
        const sv = debouncedFilters.siteVisibility ?? "all";
        if (sv !== "all") params.set("siteVisibility", sv);

        const res = await fetch(`/api/admin/portfolio?${params.toString()}`);
        if (!res.ok) {
          throw new Error("Failed to load portfolios");
        }
        const data = await res.json();
        setItems(data.projects || []);
        setTotal(data.pagination?.total ?? 0);
        setListPages(data.pagination?.pages ?? 0);
      } catch (err) {
        console.error("Error loading portfolios", err);
        setError("Unable to load portfolios");
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, [debouncedFilters, page, refreshKey]);

  const handleDelete = async (id: string) => {
    if (!window.confirm("Move this portfolio to trash?")) return;
    try {
      const res = await fetch(`/api/admin/portfolio/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        throw new Error("Failed to delete portfolio");
      }
      if (onRefresh) onRefresh();
    } catch (err) {
      console.error("Error deleting portfolio", err);
      alert("Failed to delete portfolio");
    }
  };

  const toggleVisibility = async (item: PortfolioRow) => {
    const nextVisible = item.isVisible === false ? true : false;
    try {
      const res = await fetch(`/api/admin/portfolio/${item._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isVisible: nextVisible }),
      });
      if (!res.ok) {
        throw new Error("Failed to update visibility");
      }
      setItems((prev) =>
        prev.map((row) =>
          row._id === item._id ? { ...row, isVisible: nextVisible } : row
        )
      );
      if (onRefresh) onRefresh();
    } catch (err) {
      console.error("Error updating visibility", err);
      alert("Failed to update visibility");
    }
  };

  const toggleIndexing = async (item: PortfolioRow) => {
    const nextIndexed = item.indexed === false ? true : false;
    try {
      const res = await fetch(`/api/admin/portfolio/${item._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ indexed: nextIndexed }),
      });
      if (!res.ok) {
        throw new Error("Failed to update indexing");
      }
      setItems((prev) =>
        prev.map((row) =>
          row._id === item._id ? { ...row, indexed: nextIndexed } : row
        )
      );
      if (onRefresh) onRefresh();
    } catch (err) {
      console.error("Error updating indexing", err);
      alert("Failed to update indexing");
    }
  };

  const tableBusy = loading;

  return (
    <Box className="border border-gray-100 rounded-xl overflow-hidden relative min-h-[200px]">
      {error && (
        <Box className="m-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3">
          <Text size="2" className="text-red-800">{error}</Text>
        </Box>
      )}
      {tableBusy && (
        <div
          className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-white/75 backdrop-blur-[1px]"
          aria-busy="true"
        >
          <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          <Text size="2" className="text-gray-600">
            Loading portfolios…
          </Text>
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Title
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Client
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Main Category
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Sub Category
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Visibility
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Site visibility
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Indexing
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {!tableBusy && items.length === 0 && (
              <tr>
                <td colSpan={9} className="px-4 py-12 text-center text-gray-500">
                  No portfolios found for these filters.
                </td>
              </tr>
            )}
            {items.map((item) => {
              const isVisible = item.isVisible !== false;
              const isIndexed = item.indexed !== false;

              return (
                <tr key={item._id}>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      {item.image && (
                        <div className="relative h-10 w-10 rounded-md overflow-hidden border border-gray-200 bg-gray-50 flex-shrink-0">
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            quality={100}
                            className="object-cover"
                          />
                        </div>
                      )}
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {item.title}
                        </div>
                        <div className="text-xs text-gray-500">
                          /portfolio/{item.slug}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <Text size="2" className="text-gray-700">
                      {item.client || "—"}
                    </Text>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1 max-w-[140px]">
                      {(item.main_category_ids && item.main_category_ids.length > 0)
                        ? item.main_category_ids.map((id) => (
                            <span
                              key={id}
                              className="inline-flex rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700"
                            >
                              {mainTitle(id)}
                            </span>
                          ))
                        : "—"}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1 max-w-[140px]">
                      {(item.subcategory_ids && item.subcategory_ids.length > 0)
                        ? item.subcategory_ids.map((id) => (
                            <span
                              key={id}
                              className="inline-flex rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700"
                            >
                              {subTitle(id)}
                            </span>
                          ))
                        : "—"}
                    </div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        item.status === "Published"
                          ? "bg-green-50 text-green-700"
                          : "bg-yellow-50 text-yellow-700"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => toggleVisibility(item)}
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium border ${
                        isVisible
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : "bg-gray-50 text-gray-600 border-gray-200"
                      }`}
                    >
                      {isVisible ? (
                        <Eye className="h-3 w-3" />
                      ) : (
                        <EyeOff className="h-3 w-3" />
                      )}
                      {isVisible ? "Live" : "Hidden"}
                    </button>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    {(() => {
                      const down = isDownDueToCategories(item);
                      const { mainTitles, subTitles } = getDownReasons(item);
                      const trigger = (
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium border ${
                            down
                              ? "bg-amber-50 text-amber-800 border-amber-200 cursor-help"
                              : "bg-emerald-50 text-emerald-700 border-emerald-200"
                          }`}
                        >
                          {down ? (
                            <>
                              <AlertCircle className="h-3 w-3" />
                              Down
                            </>
                          ) : (
                            <>
                              <Eye className="h-3 w-3" />
                              Live
                            </>
                          )}
                        </span>
                      );
                      if (!down) return trigger;
                      return (
                        <HoverCard.Root openDelay={200} closeDelay={100}>
                          <HoverCard.Trigger asChild>
                            <span className="inline-block">{trigger}</span>
                          </HoverCard.Trigger>
                          <HoverCard.Portal>
                            <HoverCard.Content
                              side="top"
                              align="center"
                              sideOffset={6}
                              className="z-[200] w-80 rounded-xl border border-gray-200 bg-white p-4 shadow-lg outline-none"
                            >
                              <div className="space-y-3">
                                <p className="text-sm font-semibold text-gray-900">
                                  Why this portfolio is hidden
                                </p>
                                <p className="text-xs text-gray-600">
                                  This portfolio is Down because <strong>all</strong> of its
                                  main categories and/or <strong>all</strong> of its sub
                                  categories are off (not live). Turn the relevant categories
                                  on in Category Management to fix.
                                </p>
                                {mainTitles.length > 0 && (
                                  <div>
                                    <p className="text-xs font-medium text-gray-700 mb-1">
                                      Main categories off (not live):
                                    </p>
                                    <ul className="text-xs text-gray-600 list-disc list-inside space-y-0.5">
                                      {mainTitles.map((t) => (
                                        <li key={t}>{t}</li>
                                      ))}
                                    </ul>
                                  </div>
                                )}
                                {subTitles.length > 0 && (
                                  <div>
                                    <p className="text-xs font-medium text-gray-700 mb-1">
                                      Subcategories off (not live):
                                    </p>
                                    <ul className="text-xs text-gray-600 list-disc list-inside space-y-0.5">
                                      {subTitles.map((t) => (
                                        <li key={t}>{t}</li>
                                      ))}
                                    </ul>
                                  </div>
                                )}
                              </div>
                            </HoverCard.Content>
                          </HoverCard.Portal>
                        </HoverCard.Root>
                      );
                    })()}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => toggleIndexing(item)}
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium border ${
                        isIndexed
                          ? "bg-blue-50 text-blue-700 border-blue-200"
                          : "bg-red-50 text-red-700 border-red-200"
                      }`}
                    >
                      {isIndexed ? "Index" : "No-index"}
                    </button>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/portfolio/${item.slug}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full text-gray-500 hover:text-blue-600 hover:bg-blue-50"
                        title="View on site"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </Link>
                      <Link
                        href={`/admin/portfolio/${item._id}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full text-gray-500 hover:text-blue-600 hover:bg-blue-50"
                        title="Edit"
                      >
                        <Edit className="h-4 w-4" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleDelete(item._id)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full text-gray-500 hover:text-red-600 hover:bg-red-50"
                        title="Move to trash"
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
      {total > 0 && (
        <Flex justify="between" align="center" className="px-4 py-3 border-t border-gray-100 bg-gray-50">
          <Text size="2" className="text-gray-700">
            Showing {(page - 1) * PORTFOLIO_PAGE_SIZE + 1}–{Math.min(page * PORTFOLIO_PAGE_SIZE, total)} of {total}
          </Text>
          <Flex gap="2">
            <Button
              size="1"
              variant="outline"
              disabled={page <= 1 || tableBusy}
              onClick={() => setPage((p) => p - 1)}
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>
            <Button
              size="1"
              variant="outline"
              disabled={page >= listPages || tableBusy}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </Flex>
        </Flex>
      )}
    </Box>
  );
}

