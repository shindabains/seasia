"use client";
import React from "react";
import PropTypes from "prop-types";
import Link from "next/link";

const ArrowIcon = ({ className = "inline-block mr-3 -translate-y-px" }) => (
  <svg
    className={className}
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M5 12h14" stroke="#2C74FF" strokeWidth="2" strokeLinecap="round" />
    <path d="M13 5l7 7-7 7" stroke="#2C74FF" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

function distributeLinks(links = [], cols = 3) {
  const columns = Array.from({ length: Math.max(1, cols) }, () => []);
  links.forEach((link, i) => columns[i % columns.length].push(link));
  return columns;
}

export default function SitemapLinkGrid({
  sections = [],
  linksCols = 3,
  columns = null,
  cols = undefined,
}) {
  const finalSections =
    Array.isArray(sections) && sections.length
      ? sections
      : Array.isArray(columns)
      ? columns
      : [];

  const finalLinksCols = linksCols || cols || 3;

  if (!finalSections.length) return null;

  return (
    <section className="py-8">
      <div className="px-4">
        {finalSections.map((sec, sIdx) => {
          const isGrouped = sec.grouped && Array.isArray(sec.categories);

          return (
            <div key={sIdx} className="mb-10 xl:mb-20">
              <h3 className="text-lg text-[#4284F4] 2xl:text-xl font-semibold mb-5 xl:mb-8">
                {sec.title}
              </h3>

              {/* ================= GROUPED (SERVICES ONLY) ================= */}
              {isGrouped ? (
                <div className="space-y-10">
                  {sec.categories.map((cat, cIdx) => {
                    const colsCount = Math.min(finalLinksCols, 3);
                    const columnsArr = distributeLinks(cat.links || [], colsCount);

                    return (
                      <div key={cIdx}>
                        <div className="mb-5">
                           <Link href={cat.headinghref} className="sm:text-2xl font-medium text-black">
                          {cat.heading}
                        </Link>
                          </div>
                       

                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                          {columnsArr.map((colLinks, colIdx) => (
                            <ul key={colIdx} className="space-y-4">
                              {colLinks.map((l, i) => (
                                <li key={i}>
                                  <Link
                                    href={l.href || "#"}
                                    className="group inline-flex items-center gap-3 text-sm sm:text-base text-slate-700 hover:text-slate-900"
                                  >
                                    <ArrowIcon className="transition-transform group-hover:translate-x-1" />
                                    <span className="leading-snug 2xl:text-lg text-base">{l.text}</span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                /* ================= DEFAULT (ALL OTHER SECTIONS) ================= */
                (() => {
                  const colsCount = Math.min(Math.max(1, finalLinksCols), 6);
                  const columnsArr = distributeLinks(sec.links || [], colsCount);

                  return (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                      {columnsArr.map((colLinks, cIdx) => (
                        <ul key={cIdx} className="space-y-4">
                          {colLinks.map((l, i) => (
                            <li key={i}>
                              <Link
                                href={l.href || "#"}
                                className="group inline-flex items-center gap-3 text-sm sm:text-base text-slate-700 hover:text-slate-900"
                              >
                                <ArrowIcon className="transition-transform group-hover:translate-x-1" />
                                <span className="leading-snug 2xl:text-lg text-base">{l.text}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ))}
                    </div>
                  );
                })()
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

SitemapLinkGrid.propTypes = {
  sections: PropTypes.array,
  columns: PropTypes.array,
  linksCols: PropTypes.number,
  cols: PropTypes.number,
};
