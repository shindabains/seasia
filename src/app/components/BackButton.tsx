"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronsLeft } from "lucide-react";

export default function BackButton({
  href = "/blog",
  label = "Back",
  hideAfter = 80, // % scroll to hide
  className = "",
}) {
  const router = useRouter();
  const [hide, setHide] = useState(false);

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

  return (
    <button
      onClick={() => router.push(href)}
      className={`
        hidden lg:flex
        fixed left-0 z-50
        items-center gap-1
        px-3 py-1.5
        rounded-r-full
        bg-white 
        border border-gray-200 
        shadow-md
        cursor-pointer
        text-xs text-gray-600 
        hover:text-gray-900 
        hover:shadow-lg
        transition-all duration-300
        ${hide ? "opacity-0 -translate-x-5 pointer-events-none" : "opacity-100 translate-x-0"}
        ${className}
      `}
    >
      <ChevronsLeft className="w-4 h-4 !text-[#3b8256]" />
      <span className="hidden xl:inline">{label}</span>
    </button>
  );
}