"use client";

import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import ProjectCard from "@/app/components/molecules/ProjectCard";
import PortfolioPagination from "@/app/components/organisms/PortfolioPagination";
import { ADMIN_LIST_FILTERS_DEBOUNCE_MS } from "@/lib/constants/adminListUi";
import { filterProjects } from "@/lib/utils/filterProjects";
import type { Project } from "@/types";
import { ChevronDown, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

const ITEMS_PER_PAGE = 16;

interface MainCategoryOption {
  _id: string;
  title: string;
}

interface SubcategoryOption {
  _id: string;
  title: string;
  main_category_id: string;
}

export default function PortfolioPage() {
  const [mainCategoryId, setMainCategoryId] = useState("all");
  const [subcategoryId, setSubcategoryId] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [projects, setProjects] = useState<Project[]>([]);
  const [mainCategories, setMainCategories] = useState<MainCategoryOption[]>([]);
  const [subcategories, setSubcategories] = useState<SubcategoryOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const debouncedSearch = useDebouncedValue(
    searchQuery,
    ADMIN_LIST_FILTERS_DEBOUNCE_MS,
  );
  const isSearchPending = searchQuery.trim() !== debouncedSearch.trim();
  const listBusy = loading || isSearchPending;

  const currentSubcategories = useMemo(
    () =>
      mainCategoryId === "all"
        ? []
        : subcategories.filter((sub) => sub.main_category_id === mainCategoryId),
    [mainCategoryId, subcategories],
  );

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const [mainRes, subRes] = await Promise.all([
          fetch("/api/portfolios/categories"),
          fetch("/api/portfolios/subcategories"),
        ]);

        if (mainRes.ok) {
          const data = await mainRes.json();
          setMainCategories(data.items || []);
        }
        if (subRes.ok) {
          const data = await subRes.json();
          setSubcategories(data.items || []);
        }
      } catch {
        setMainCategories([]);
        setSubcategories([]);
      }
    };

    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        setError(null);

        const params = new URLSearchParams();
        params.set("limit", "500");
        if (mainCategoryId !== "all") {
          params.set("mainCategoryId", mainCategoryId);
        }
        if (subcategoryId !== "all") {
          params.set("subcategoryId", subcategoryId);
        }
        if (debouncedSearch.trim()) {
          params.set("search", debouncedSearch.trim());
        }

        const res = await fetch(`/api/portfolios?${params.toString()}`);
        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          throw new Error(errData.error || "Failed to load portfolios");
        }

        const data = await res.json();
        const raw = data.projects || [];
        setProjects(
          raw.map((project: Project & { projectId?: number }) => ({
            ...project,
            id: project.projectId ?? project.id ?? 0,
          })),
        );
      } catch (err) {
        console.error(err);
        setError(err instanceof Error ? err.message : "Unable to load portfolios");
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, [mainCategoryId, subcategoryId, debouncedSearch]);

  const filteredProjects = filterProjects(
    projects,
    mainCategoryId,
    debouncedSearch,
    subcategoryId,
  );

  const totalPages = Math.ceil(filteredProjects.length / ITEMS_PER_PAGE);
  const paginatedProjects = filteredProjects.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  useEffect(() => {
    setSubcategoryId("all");
  }, [mainCategoryId]);

  useEffect(() => {
    setCurrentPage(1);
  }, [mainCategoryId, subcategoryId, debouncedSearch]);

  return (
    <main>
      <section className="bg-[url('/images/portfolio/portfolio-bannerimg.jpg')] bg-cover bg-center bg-no-repeat py-14 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#337BFF]">
            Seasia Portfolio
          </p>
          <h1 className="mx-auto  text-3xl font-bold text-[#101828] md:text-5xl">
            Delivering Digital Excellence
          </h1>
          <p className="mx-auto mt-4 max-w-3xl text-base text-[#344054] md:text-lg">
            Explore successful partnerships where technology meets measurable
            business outcomes.
          </p>
        </div>
      </section>

      <section className="bg-[url('/images/portfolio-card-bg.webp')] bg-no-repeat px-4 py-10 md:py-14">
        <div className="container mx-auto">
          <div className="relative z-10 mx-auto -mt-20 mb-10 max-w-6xl rounded-xl bg-[#337BFF] px-5 py-5 shadow-xl shadow-blue-500/20 md:px-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm font-medium text-white">
                  Filter By:
                </span>
                <select
                  value={mainCategoryId}
                  onChange={(event) => setMainCategoryId(event.target.value)}
                  className="min-w-[180px] rounded-md border border-white/50 bg-white px-3 py-2 text-sm text-[#101828] outline-none"
                >
                  <option value="all">All Categories</option>
                  {mainCategories.map((main) => (
                    <option key={main._id} value={main._id}>
                      {main.title}
                    </option>
                  ))}
                </select>
                {currentSubcategories.length > 0 && (
                  <select
                    value={subcategoryId}
                    onChange={(event) => setSubcategoryId(event.target.value)}
                    className="min-w-[180px] rounded-md border border-white/50 bg-white px-3 py-2 text-sm text-[#101828] outline-none"
                  >
                    <option value="all">All Subcategories</option>
                    {currentSubcategories.map((sub) => (
                      <option key={sub._id} value={sub._id}>
                        {sub.title}
                      </option>
                    ))}
                  </select>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setMainCategoryId("all");
                    setSubcategoryId("all");
                    setSearchQuery("");
                  }}
                  className="rounded border border-white px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-white hover:text-[#337BFF]"
                >
                  Clear All
                </button>
              </div>

              <div className="relative w-full lg:w-[320px]">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-white" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search projects..."
                  className="w-full rounded-md border border-white bg-transparent py-2 pl-10 pr-4 text-sm text-white outline-none placeholder:text-white/70"
                />
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/60 opacity-0" />
              </div>
            </div>
          </div>

          {listBusy ? (
            <div className="py-12 text-center text-gray-500">
              {isSearchPending && !loading
                ? "Searching portfolios..."
                : "Loading portfolios..."}
            </div>
          ) : error ? (
            <div className="py-12 text-center text-red-500">{error}</div>
          ) : filteredProjects.length === 0 ? (
            <div className="mx-auto max-w-xl rounded-xl border border-dashed border-gray-200 bg-white p-8 text-center shadow-sm">
              <h2 className="text-xl font-semibold text-[#101828]">
                No portfolios found
              </h2>
              <p className="mt-2 text-sm text-[#667085]">
                Try changing filters or search keyword.
              </p>
              <button
                type="button"
                onClick={() => {
                  setMainCategoryId("all");
                  setSubcategoryId("all");
                  setSearchQuery("");
                }}
                className="mt-5 rounded-lg border border-[#337BFF] px-5 py-2 text-sm font-medium text-[#337BFF] transition-colors hover:bg-[#337BFF] hover:text-white"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-4">
                {paginatedProjects.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </div>

              <PortfolioPagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </>
          )}
        </div>
      </section>
    </main>
  );
}
