"use client";

import { useEffect, useRef, useState } from "react";
import ContactForm from "./ContactForm";

export default function FloatingTOC({
  toc = [],
  activeSection,
  scrollToSection,
  hideAfter = 80,
  className = "",
}) {
  const [hide, setHide] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // ✅ hide logic
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const scrollPercent = (scrollTop / docHeight) * 100;

      setHide(scrollPercent > hideAfter);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [hideAfter]);

  // ✅ CLEAN auto-scroll (ONLY ONE SYSTEM)
  useEffect(() => {
    const container = containerRef.current;
    const activeEl = itemRefs.current[activeSection];

    if (!container || !activeEl) return;

    const containerRect = container.getBoundingClientRect();
    const elRect = activeEl.getBoundingClientRect();

    const isAbove = elRect.top < containerRect.top;
    const isBelow = elRect.bottom > containerRect.bottom;

    if (isAbove || isBelow) {
      const targetScroll =
        activeEl.offsetTop -
        container.clientHeight / 2 +
        activeEl.clientHeight / 2;

      container.scrollTo({
        top: targetScroll,
        behavior: "smooth",
      });
    }
  }, [activeSection]);

  if (!toc.length) return null;

  return (
    <div
      className={`
        hidden lg:block
        sticky top-24
        transition-all duration-500 ease-in-out
        ${className}
      `}
    >
      <div className="relative bg-white overflow-hidden flex flex-col gap-5">

        {/* ================= TOC ================= */}
        <div
          className={`
            transition-all duration-500 ease-in-out
            overflow-hidden
            ${hide ? "max-h-0 opacity-0" : "max-h-[500px] opacity-100"}
          `}
        >
          <div className="p-5 border border-gray-100">
            <h3 className="text-lg font-semibold text-[#1B1B1B] pb-2">
              Table of Contents
            </h3>

            <div
              ref={containerRef}
              className="max-h-[200px] overflow-y-auto pr-2"
            >
              <nav className="flex flex-col gap-1.5 relative pl-4 border-l border-gray-200">
                {toc.map((item) => (
                  <button
                    key={item.id}
                    ref={(el) => {
                      itemRefs.current[item.id] = el;
                    }}
                    onClick={() => scrollToSection(item.id)}
                    className={`text-left text-sm transition-all duration-200 relative leading-relaxed
                    ${
                      activeSection === item.id
                        ? "text-[#1B1B1B] font-semibold translate-x-1"
                        : "text-gray-500 hover:text-[#1B1B1B]"
                    }
                    ${item.level === 3 ? "ml-4 text-[13px]" : ""}`}
                  >
                    {activeSection === item.id && (
                      <span className="absolute -left-[17px] top-[6px] w-[3px] h-4 bg-[#1B1B1B] rounded-r-full" />
                    )}
                    {item.title}
                  </button>
                ))}
              </nav>
            </div>
          </div>
        </div>

        {/* ================= CONTACT FORM ================= */}
        <div className="p-5 pt-2  flex-1 border border-gray-100 backdrop-blur-[30px] shadow-sm bg-[linear-gradient(90deg,rgba(246,248,254,0.66),rgba(253,248,233,0.6))]">
          <h3 className="text-md font-semibold text-center text-[#1B1B1B]  mb-2  p-2 ">
            Let&apos;s Build your App Together!
          </h3>

          <ContactForm theme="light" singleColumn />
        </div>

      </div>
    </div>
  );
}