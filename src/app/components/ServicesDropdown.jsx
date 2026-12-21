"use client";

import React, { useCallback, useEffect, useState, useRef } from "react";
import { DropdownIcon } from "./icons/home";
import Link from "next/link";
import { FaGreaterThan } from "@/lib/icons";
import { portfolioMap } from "../components/PortfolioMap";
import portfolioWebItems from "./portfolioWeb.json";

/** Dispatched when another desktop nav item opens so Portfolio can close. */
const CLOSE_PORTFOLIO_DROPDOWN = "seasia:close-portfolio-dropdown";

const FaChevronRight = () => (
  <svg width="14" height="9" viewBox="0 0 14 9" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M13.3929 3.86166L9.59456 0.204748C9.31005 -0.0691546 8.84988 -0.0681353 8.56668 0.207138C8.28352 0.482376 8.28461 0.92756 8.56912 1.2015L11.1189 3.65625H0.726799C0.325388 3.65625 0 3.97104 0 4.35937C0 4.74771 0.325388 5.0625 0.726799 5.0625H11.1188L8.56915 7.51725C8.28465 7.79118 8.28356 8.23637 8.56672 8.5116C8.84992 8.78691 9.31012 8.78786 9.59459 8.51399L13.3923 4.85775C13.6769 4.58289 13.6767 4.1356 13.3929 3.86166Z" />
  </svg>
);

export default function ServicesDropdown({ title, items, titleHref }) {
  const [open, setOpen] = useState(false);

  // SERVICES old code
  const [activeCategory, setActiveCategory] = useState(null);

  // PORTFOLIO new code
  const [activePortfolioTab, setActivePortfolioTab] = useState(null);
  const [activePortfolioCategory, setActivePortfolioCategory] = useState(null);

  const triggerRef = useRef(null);
  const panelRef = useRef(null);
  const closeTimer = useRef(null);
  const [portfolioPanelTop, setPortfolioPanelTop] = useState(null);
  const [portfolioPanelCenterX, setPortfolioPanelCenterX] = useState(null);
  /** Live trigger center for initial panel position — updated in layout effect to avoid DOM reads during render. */
  const [liveTriggerCenterX, setLiveTriggerCenterX] = useState(null);

  const Trigger = titleHref ? Link : "div";
  const triggerProps = titleHref ? { href: titleHref } : {};
  const hasCategories = items && items.categories;

  const isServices = title === "Services";
  const isPortfolio = title === "Portfolio";

  /* =====================================================================================
      NAV SHIFT DETECTION
  ====================================================================================== */
  const isMovingToAnotherNav = (e) => {
    const related = e.relatedTarget;
    if (!related) return false;

    if (related.closest(".nav-item") && !related.closest(".services-root"))
      return true;

    const panelRect = panelRef.current?.getBoundingClientRect();
    if (panelRect && e.clientY < panelRect.top) return true;

    return false;
  };

  /* =====================================================================================
      OPEN / CLOSE
  ====================================================================================== */
  const openMenu = () => {
    clearTimeout(closeTimer.current);
    if (!isPortfolio) {
      window.dispatchEvent(new CustomEvent(CLOSE_PORTFOLIO_DROPDOWN));
    }
    if (isPortfolio && triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      setPortfolioPanelTop(rect.bottom);

      // Only reset tab/category when opening from closed — not on panel re-enter
      // (which would wipe the user's selection and feel like the menu "closes").
      if (!open) {
        setActivePortfolioTab(null);
        setActivePortfolioCategory(null);

        const rawCenterX = rect.left + rect.width / 2;
        const navRect = triggerRef.current.closest("ul")?.getBoundingClientRect();
        const estimatedPanelWidth = window.innerWidth * 0.36;

        if (navRect) {
          const leftBound = navRect.left;
          const rightBound = navRect.right;
          const rawLeft = rawCenterX - estimatedPanelWidth / 2;
          const clampedLeft = Math.max(
            leftBound,
            Math.min(rawLeft, rightBound - estimatedPanelWidth),
          );
          setPortfolioPanelCenterX(clampedLeft + estimatedPanelWidth / 2);
        } else {
          setPortfolioPanelCenterX(rawCenterX);
        }
      }
    }
    setOpen(true);
  };

  const closeMenu = (e) => {
    clearTimeout(closeTimer.current);

    if (e && isMovingToAnotherNav(e)) {
      setOpen(false);
      setActiveCategory(null);
      setActivePortfolioTab(null);
      setActivePortfolioCategory(null);
      setPortfolioPanelTop(null);
      setPortfolioPanelCenterX(null);
      return;
    }

    if (isServices) {
      closeTimer.current = setTimeout(() => {
        setOpen(false);
        setActiveCategory(null);
      }, 700);
      return;
    }

    setOpen(false);
    setActiveCategory(null);
    setActivePortfolioTab(null);
    setActivePortfolioCategory(null);
    setPortfolioPanelTop(null);
    setPortfolioPanelCenterX(null);
  };

  useEffect(() => {
    if (!open || !isPortfolio) return;

    const updatePanelTopOnly = () => {
      requestAnimationFrame(() => {
        const rect = triggerRef.current?.getBoundingClientRect();
        if (rect) {
          setPortfolioPanelTop(rect.bottom);
        }
      });
    };

    updatePanelTopOnly();
    window.addEventListener("resize", updatePanelTopOnly);
    window.addEventListener("scroll", updatePanelTopOnly, { passive: true });

    return () => {
      window.removeEventListener("resize", updatePanelTopOnly);
      window.removeEventListener("scroll", updatePanelTopOnly);
    };
  }, [open, isPortfolio]);

  const portfolioOpenRef = useRef(false);
  useEffect(() => {
    portfolioOpenRef.current = open;
  }, [open]);

  const resetPortfolioDropdown = useCallback(() => {
    clearTimeout(closeTimer.current);
    setOpen(false);
    setActiveCategory(null);
    setActivePortfolioTab(null);
    setActivePortfolioCategory(null);
    setPortfolioPanelTop(null);
    setPortfolioPanelCenterX(null);
  }, []);

  useEffect(() => {
    if (!isPortfolio) return;

    const onPointerDownCapture = (e) => {
      if (!portfolioOpenRef.current) return;
      const t = e.target;
      if (t && typeof t.closest === "function" && t.closest(".portfolio-root")) {
        return;
      }
      resetPortfolioDropdown();
    };

    const onEscape = (e) => {
      if (e.key !== "Escape") return;
      if (!portfolioOpenRef.current) return;
      resetPortfolioDropdown();
    };

    const onCloseFromOtherNav = () => {
      resetPortfolioDropdown();
    };

    document.addEventListener("pointerdown", onPointerDownCapture, true);
    document.addEventListener("keydown", onEscape, true);
    window.addEventListener(CLOSE_PORTFOLIO_DROPDOWN, onCloseFromOtherNav);
    return () => {
      document.removeEventListener("pointerdown", onPointerDownCapture, true);
      document.removeEventListener("keydown", onEscape, true);
      window.removeEventListener(CLOSE_PORTFOLIO_DROPDOWN, onCloseFromOtherNav);
    };
  }, [isPortfolio, resetPortfolioDropdown]);

  /* =====================================================================================
      1️⃣ PORTFOLIO — NEW DESIGN
  ====================================================================================== */
  if (isPortfolio) {
    const serviceTypeItems = [
      "App Development",
      "Software Dev",
      "Web Development",
      "AI / ML",
      "Testing / QA",
    ];

    const industryItems = [
      "Healthcare",
      "Fintech / BFSI",
      "Government",
      "Real Estate",
      "EdTech",
      "Logistics",
      "Retail / E-commerce",
      "Electric Vehicle",
      "Comm. & Media",
      "Manufacturing",
      "Telecom",
      "Public Sector",
    ];

    const serviceGroups = serviceTypeItems.map((name) => ({
      title: name,
      items: portfolioMap[name] || [],
    }));

    const industryGroups = industryItems.map((name) => ({
      title: name,
      items: portfolioMap[name] || [],
    }));

    const currentGroupItems = activePortfolioCategory
      ? portfolioMap[activePortfolioCategory] || []
      : portfolioWebItems;

    const isInitialState = !activePortfolioCategory;
    const isServiceActive = activePortfolioTab === "service";
    const isIndustryActive = activePortfolioTab === "industry";
    /** First-open two-column view: hide column switch links; show them after drill or tab switch. */
    const isPortfolioLandingTwoColumn =
      isInitialState && activePortfolioTab === null;
    const liveTriggerRect = triggerRef.current?.getBoundingClientRect();
    const liveTriggerCenterX = liveTriggerRect
      ? liveTriggerRect.left + liveTriggerRect.width / 2
      : null;

    return (
      <li className="relative nav-item portfolio-root">
        <Trigger
          {...triggerProps}
          onMouseEnter={openMenu}
          className="cursor-pointer 2xl:text-[17px] text-[14px] font-semibold hover:scale-105 transition-all duration-300"
        >
          <span ref={triggerRef} className="flex items-center gap-1.5">
            {title}
            <span
              className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
            >
              <DropdownIcon />
            </span>
          </span>
        </Trigger>

        <div
          ref={panelRef}
          onMouseEnter={openMenu}
          className={`${open ? "block opacity-100" : "hidden opacity-0"
            } transition-opacity duration-300 fixed w-full -translate-x-1/2 ${isInitialState ? "" : "left-1/2"
            }
    ${isInitialState
              ? "max-w-[36%] 2xl:max-w-[36%]"
              : isIndustryActive
                ? "max-w-[60%] 2xl:max-w-[60%]"
                : "max-w-[80%] 2xl:max-w-[70%]"
            }
  `}
          style={{
            top: portfolioPanelTop ?? 64,
            left: isInitialState
              ? (portfolioPanelCenterX ?? liveTriggerCenterX ?? undefined)
              : undefined,
          }}
        >
          <div className="flex flex-col rounded-md border border-blue-100 shadow-xl 2xl:p-4 p-3 bg-[#EBF2FF]">
            <div
              className={`grid gap-4 min-h-0 flex-1
              ${isInitialState
                ? "lg:grid-cols-2"
                : isIndustryActive
                  ? "lg:grid-cols-[280px_minmax(0,1fr)]"
                  : "lg:grid-cols-[280px_1fr]"
              }
            `}
            >
              {/* LEFT — BY SERVICE */}
              <div
                className={`${isIndustryActive ? "hidden" : "flex"
                  } flex-col h-full min-h-0 transition-all duration-300 ease-in-out`}
              >
                <div className="flex min-h-0 flex-1 flex-col">
                  <h5 className="portfolio-heading mb-0">By Service</h5>
                  <div className="mt-0 flex-1 space-y-0">
                    {serviceGroups.map((group) => {
                      const active = activePortfolioCategory === group.title;

                      return (
                        <button
                          type="button"
                          key={group.title}
                          className={`portfolio-chip 2xl:text-[14px]! text-[12px]! cursor-pointer !rounded-0 flex justify-between items-center gap-3 mb-0 transition-all duration-200 ${active ? "active" : ""
                            }`}
                          onClick={(e) => {
                            e.stopPropagation();
                            if (activePortfolioCategory === group.title) {
                              setActivePortfolioCategory(null);
                              setActivePortfolioTab(null);
                            } else {
                              setActivePortfolioTab("service");
                              setActivePortfolioCategory(group.title);
                            }
                          }}
                        >
                          <span>{group.title}</span>

                          <FaGreaterThan
                            size={20}
                            className={`transition-transform duration-300  bg-blue-50 p-1 border border-blue-100 rounded-full ${active ? "rotate-90 text-blue-600" : "text-blue-500"
                              }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
                {!isPortfolioLandingTwoColumn && (
                  <div className="mt-auto flex justify-center border-t border-blue-100 pt-4">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActivePortfolioTab("industry");
                        setActivePortfolioCategory(industryItems[0]);
                      }}
                      className="text-sm font-semibold text-blue-600 transition-colors hover:text-blue-800 hover:underline"
                    >
                      View industries →
                    </button>
                  </div>
                )}
              </div>

              {/* LEFT — BY INDUSTRY */}
              <div
                className={`${isServiceActive ? "hidden" : "flex"
                  } h-full min-h-0 flex-col border-l border-blue-100 2xl:pl-4 pl-2 transition-all duration-300 ease-in-out`}
              >
                <div className="flex min-h-0 flex-1 flex-col">
                  <h5 className="portfolio-heading mb-0">By Industry</h5>
                  <div className="mt-0 flex-1 space-y-0">
                    {industryGroups.map((group) => {
                      const active = activePortfolioCategory === group.title;

                      return (
                        <button
                          type="button"
                          key={group.title}
                          className={`portfolio-chip cursor-pointer !rounded-0 flex justify-between items-center gap-3 2xl:text-[14px]! text-[12px]! mb-0 transition-all duration-200 ${active ? "active" : ""
                            }`}
                          onClick={(e) => {
                            e.stopPropagation();
                            if (activePortfolioCategory === group.title) {
                              setActivePortfolioCategory(null);
                              setActivePortfolioTab(null);
                            } else {
                              setActivePortfolioTab("industry");
                              setActivePortfolioCategory(group.title);
                            }
                          }}
                        >
                          <span>{group.title}</span>

                          <FaGreaterThan
                            size={20}
                            className={`transition-transform duration-300  bg-blue-50 p-1 border border-blue-100 rounded-full ${active ? "rotate-90 text-blue-600" : "text-blue-500"
                              }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
                {!isPortfolioLandingTwoColumn && (
                  <div className="mt-auto flex justify-center border-t border-blue-100 pt-4">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActivePortfolioTab("service");
                        setActivePortfolioCategory(serviceTypeItems[0]);
                      }}
                      className="text-sm font-semibold text-blue-600 transition-colors hover:text-blue-800 hover:underline"
                    >
                      View services →
                    </button>
                  </div>
                )}
              </div>

              {/* RIGHT — PROJECT LIST */}
              <div
                className={`${isInitialState ? "hidden" : "flex"} min-h-0 flex-col space-y-4 border-l border-blue-100 2xl:pl-4 pl-2`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h5 className="portfolio-heading text-left">
                    {activePortfolioCategory || "Web Portfolio"}
                  </h5>

                  {currentGroupItems.length > 0 && (
                    <span className="text-[12px] font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                      {currentGroupItems.length} Projects
                    </span>
                  )}
                </div>

                <div
                  className={`grid gap-2 ${isIndustryActive
                    ? "grid-cols-1"
                    : "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3"
                    }`}
                >
                  {currentGroupItems.map((item) => (
                    <Link
                      key={item.href || item.name}
                      href={item.href}
                      className="portfolio-item 2xl:text-[14px]! text-[12px]!"
                    >
                      <span className="flex items-center gap-2">
                        <FaChevronRight size={12} className="text-blue-500 " />
                        {item.name}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 flex shrink-0 justify-center border-t border-blue-100 pt-4">
              <Link
                href="/portfolio"
                className="text-sm font-semibold text-blue-600 transition-colors hover:text-blue-800 hover:underline"
              >
                View all case studies →
              </Link>
            </div>
          </div>
        </div>
      </li>
    );
  }

  /* =====================================================================================
      2️⃣ SERVICES — OLD WORKING DESIGN
  ====================================================================================== */
  if (hasCategories) {
    const displayCategories = items.categories.slice(0, 10);
    const categoriesPerColumn = 3;

    const columns = Array.from({ length: 3 }, (_, colIndex) => {
      const startIndex = colIndex * categoriesPerColumn;
      return displayCategories.slice(
        startIndex,
        startIndex + categoriesPerColumn,
      );
    });

    return (
      <li className="relative nav-item services-root">
        <Trigger
          ref={triggerRef}
          {...triggerProps}
          onMouseEnter={openMenu}
          onMouseLeave={closeMenu}
          className="cursor-pointer 2xl:text-[17px] text-[14px] font-semibold flex items-center gap-1.5 hover:scale-105 transition-all duration-300 text-gray-800 hover:text-blue-600"
        >
          {title}
          <span
            className={`${open ? "rotate-180" : ""} transition-transform duration-300`}
          >
            <DropdownIcon />
          </span>
        </Trigger>

        {open && (
          <div
            ref={panelRef}
            onMouseEnter={openMenu}
            onMouseLeave={closeMenu}
            className="fixed inset-x-0 top-16 max-w-[80%] mx-auto z-[9999] shadow-2xl rounded-2xl bg-[#EBF2FF] p-6 transition-all duration-300"
          >
            <div className="flex gap-6">
              {columns.map((col, colIndex) => (
                <div key={colIndex} className="flex-1 flex flex-col space-y-4">
                  {col.map((category, catIndex) => {
                    const actualIndex =
                      colIndex * categoriesPerColumn + catIndex;

                    return (
                      <div key={actualIndex} className="flex flex-col">
                        <h3
                          onMouseEnter={() => setActiveCategory(actualIndex)}
                          className={`!text-sm font-bold flex items-center gap-2 tracking-wider mb-2 pb-1.5 border-b border-gray-200 cursor-pointer ${activeCategory === actualIndex
                            ? "text-blue-600"
                            : "text-gray-800 hover:text-blue-500"
                            }`}
                        >
                          <span
                            className={`transition-transform duration-300 ${activeCategory === actualIndex
                              ? "rotate-90"
                              : "rotate-0"
                              }`}
                          >
                            <FaChevronRight size={12} />
                          </span>

                          <Link
                            href={category.hrefLink || "/"}
                            onClick={() => setOpen(false)}
                            className="flex-1"
                          >
                            {category.title}
                          </Link>
                        </h3>

                        <ul
                          className={`flex flex-col space-y-0.5 transition-all duration-700 overflow-hidden ${activeCategory === actualIndex
                            ? "max-h-[600px] opacity-100"
                            : "max-h-0 opacity-0"
                            }`}
                        >
                          {category.items.map((item, idx) => (
                            <li key={idx}>
                              <Link
                                href={item.href}
                                onClick={() => setOpen(false)}
                                className="flex items-center gap-2.5 px-2.5 py-2.5 text-[#363636] hover:text-blue-600 rounded-lg transition-all duration-300"
                              >
                                <FaChevronRight
                                  size={10}
                                  className="text-gray-500"
                                />
                                <span className="text-[14px] whitespace-nowrap">
                                  {item.name}
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        )}
      </li>
    );
  }

  /* =====================================================================================
      3️⃣ SIMPLE DROPDOWN — Other Navs
  ====================================================================================== */
  const isResources = title === "Resources" || title === "Our Segments";
  const columnsCount = isResources ? 1 : 4;

  const groupedItems = Array.from({ length: columnsCount }, () => []);
  items.forEach((item, index) => {
    groupedItems[index % columnsCount].push(item);
  });

  const nonEmptyColumns = groupedItems.filter((c) => c.length > 0);
  const isSingleColumn = nonEmptyColumns.length === 1;
  const totalColumns = nonEmptyColumns.length;

  return (
    <li
      className="relative nav-item shrink-0"
      style={title === "Our Segments" ? { minWidth: 110, whiteSpace: "nowrap" } : undefined}
      onMouseEnter={openMenu}
      onMouseLeave={closeMenu}
    >
      <style>{`.segment-submenu{display:flex;flex-direction:column;max-height:0;opacity:0;overflow:hidden;transition:max-height 700ms cubic-bezier(0.4,0,0.2,1),opacity 700ms cubic-bezier(0.4,0,0.2,1)}.segment-item:hover>.segment-submenu{max-height:640px;opacity:1}.segment-chevron{transition:transform 300ms cubic-bezier(0.4,0,0.2,1),color 300ms cubic-bezier(0.4,0,0.2,1)}.segment-item>a{font-weight:700}.segment-item:hover>a{color:#2563eb}.segment-item:hover>a .segment-chevron{transform:rotate(90deg);color:#2563eb}`}</style>
      <Trigger
        {...triggerProps}
        style={title === "Our Segments" ? { minWidth: 110, whiteSpace: "nowrap" } : undefined}
        className="cursor-pointer 2xl:text-[17px] text-[14px] font-semibold flex items-center gap-1.5 whitespace-nowrap hover:scale-105 transition-all duration-300 text-gray-800 hover:text-blue-600"
      >
        {title}
        <span
          className={`${open ? "rotate-180" : ""} transition-transform duration-300`}
        >
          <DropdownIcon />
        </span>
      </Trigger>

      <div
        className={`${open ? "block opacity-100" : "hidden opacity-0"} transition-all duration-500 shadow-2xl rounded-2xl z-50 ${isResources
          ? "absolute top-full left-1/2 -translate-x-1/2 max-w-fit overflow-visible"
          : isSingleColumn
            ? "absolute top-full -left-7 max-w-fit"
            : "fixed inset-x-0 top-16 max-w-[80%] mx-auto"
          }`}
      >
        <div
          className={`custom-sublinkbox flex rounded-2xl border border-white bg-[#EBF2FF] p-4 ${isSingleColumn ? "flex-col" : "justify-center"
            }`}
        >
          {nonEmptyColumns.map((col, i) => (
            <ul
              key={i}
              className={`flex flex-col space-y-0.5 ${isSingleColumn ? "w-full" : "w-[25%] p-4"
                }`}
            >
              {col.map((item, idx) => (
                <li
                  key={item.href || idx}
                  style={{
                    animationDelay: `${(i + idx * totalColumns) * 0.05}s`,
                  }}
                  className={`opacity-0 -translate-x-2.5 animate-linkFade${item.children?.length ? " segment-item" : ""}`}
                >
                  {item.children?.length ? (
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-2.5 px-2.5 py-2.5 text-[#363636] transition-all hover:text-blue-600"
                    >
                      <span className="segment-chevron inline-flex text-gray-500 transition-transform">
                        <FaChevronRight />
                      </span>
                      <span className={`${isSingleColumn ? "min-w-[170px]" : ""} text-[12px] font-bold 2xl:text-[14px]`}>
                        {item.name}
                      </span>
                    </Link>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-2.5 px-2.5 py-2.5 text-[#363636] transition-all hover:text-blue-600"
                    >
                      <span className="text-gray-500">
                        <FaChevronRight />
                      </span>
                      <span className={`${isSingleColumn ? "min-w-[170px]" : ""} text-[12px] 2xl:text-[14px]`}>
                        {item.name}
                      </span>
                    </Link>
                  )}
                  {item.children?.length ? (
                    <ul className="segment-submenu flex-col">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            onClick={() => setOpen(false)}
                            className="flex items-center gap-2.5 py-2 pl-8 pr-2.5 text-[#363636] transition-all hover:text-blue-600"
                          >
                            <span className="text-gray-500">
                              <FaChevronRight />
                            </span>
                            <span className="whitespace-nowrap text-[12px] 2xl:text-[14px]">
                              {child.name}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </li>
  );
}
