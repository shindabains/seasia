"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function DropdownMobile({
  title,
  isOpen,
  setIsOpen,
  items,
  categories,
  buttonHref,
  closeMenu,
}) {
  const router = useRouter();
  const isPortfolio = title === "Portfolio" || title === "Case Studies";

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 relative z-40">
      {/* Dropdown Button */}
      <button
        type="button"
        onClick={() => {
          // CASE 1: dropdown closed → open it
          if (!isOpen) {
            return setIsOpen(true);
          }

          // CASE 2: dropdown open + has link → redirect now
          if (buttonHref) {
            closeMenu?.();
            setIsOpen(false);
            router.push(buttonHref);
            return;
          }

          // CASE 3: toggle normally
          setIsOpen(!isOpen);
        }}
        className="flex justify-between items-center w-full text-left font-bold text-[17px]
                   py-4 px-4 hover:text-blue-600 transition-all duration-300
                   hover:bg-gradient-to-r hover:from-blue-50 hover:to-transparent"
      >
        <span className="tracking-wide flex items-center gap-2">
          <span className="w-1 h-5 bg-blue-500 rounded-full"></span>
          {title}
        </span>

        <span
          className={`transform transition-transform duration-300 text-blue-600 ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </span>
      </button>

      {/* Dropdown Panel */}
      <div
        className={`transition-all duration-500 ease-in-out bg-gray-50/50 ${
          isOpen ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className={`px-2 py-3 space-y-1 overflow-y-auto scrollbar-thin scrollbar-thumb-blue-300 scrollbar-track-gray-100 ${items?.some((item) => item.children?.length) ? "max-h-[70vh]" : "max-h-[200px]"}`}>
          {/* CATEGORIES */}
          {categories &&
            categories.map((category, i) => (
              <div key={i} className="space-y-1">
                <div className="px-4 py-2">
                  <h6 className="text-[16px] font-bold text-blue-600 uppercase tracking-wider">
                    {category.title}
                  </h6>
                </div>

                {category.items.map((item, idx) => (
                  <Link
                    key={idx}
                    href={item.href}
                    onClick={() => {
                      closeMenu?.();
                      setIsOpen(false);
                    }}
                    className="flex items-center gap-3 py-3.5 px-4 text-gray-700 hover:text-blue-600
                      hover:bg-white rounded-lg transition-all duration-300 text-[14px]
                      group shadow-sm hover:shadow-md border border-transparent hover:border-blue-100"
                  >
                    <span className="text-gray-500 transition-all duration-300 group-hover/item:text-blue-600 group-hover/item:scale-110">
                      ➜
                    </span>
                    <span className="font-semibold tracking-wide group-hover:translate-x-1 transition-transform duration-300">
                      {item.name}
                    </span>
                  </Link>
                ))}
              </div>
            ))}

          {/* SINGLE ITEMS */}
          {items &&
            items.map((item, i) => (
              <div key={item.href || i}>
                <Link
                  href={item.href}
                  onClick={() => {
                    closeMenu?.();
                    setIsOpen(false);
                  }}
                  className={`flex items-center gap-3 py-3.5 px-4 hover:bg-white rounded-lg transition-all duration-300 text-[14px]
                    group shadow-sm hover:shadow-md border border-transparent hover:border-blue-100 ${item.children?.length ? "font-bold text-blue-600" : "text-gray-700 hover:text-blue-600"}`}
                >
                  <span className="text-gray-500 transition-all duration-300 group-hover/item:text-blue-600 group-hover/item:scale-110">
                    {item.children?.length ? "↓" : "➜"}
                  </span>
                  <span className={`${item.children?.length ? "font-bold" : "font-semibold"} tracking-wide group-hover:translate-x-1 transition-transform duration-300`}>
                    {item.name}
                  </span>
                </Link>
                {item.children?.map((child) => (
                  <Link
                    key={child.href}
                    href={child.href}
                    onClick={() => {
                      closeMenu?.();
                      setIsOpen(false);
                    }}
                    className="ml-4 flex items-center gap-3 rounded-lg border border-transparent px-4 py-3 text-[14px] text-gray-700 transition-all duration-300 hover:border-blue-100 hover:bg-white hover:text-blue-600"
                  >
                    <span className="text-gray-500">➜</span>
                    <span className="font-semibold tracking-wide">{child.name}</span>
                  </Link>
                ))}
              </div>
            ))}

          {isPortfolio && (
            <div className="mt-2 pt-3 border-t border-blue-100 px-4 pb-4">
              <Link
                href="/case-study"
                onClick={() => {
                  closeMenu?.();
                  setIsOpen(false);
                }}
                className="block text-sm font-semibold text-blue-600 hover:text-blue-800"
              >
                View all case studies →
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
