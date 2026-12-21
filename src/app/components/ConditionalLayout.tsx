"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import DubaiUaeHeader from "@/app/ae/ecommerce-development/DubaiUaeHeader";
import DubaiUaeFooterBar from "@/app/ae/ecommerce-development/DubaiUaeFooterBar";
import UsEcommerceHeader from "@/app/us/ecommerce-development/UsaEcommerceHeader";
import UsEcommerceFooterBar from "@/app/us/ecommerce-development/UsaEcommerceFooterBar";
import UsHealthcareHeader from "@/app/us/healthcare-software-development/UsaHealthcareHeader";
import UsHealthcareThankYouHeader from "@/app/us/healthcare-software-development/UsaHealthcareThankYouHeader";
import UsHealthcareFooterBar from "@/app/us/healthcare-software-development/UsaHealthcareFooterBar";
import AeHealthcareHeader from "@/app/ae/healthcare-software-development/AeHealthcareHeader";
import AeHealthcareThankYouHeader from "@/app/ae/healthcare-software-development/AeHealthcareThankYouHeader";
import DubaiUaeThankYouHeader from "@/app/ae/ecommerce-development/DubaiUaeThankYouHeader";
import UsaEcommerceThankYouHeader from "@/app/us/ecommerce-development/UsaEcommerceThankYouHeader";
import AeHealthcareFooterBar from "@/app/ae/healthcare-software-development/AeHealthcareFooterBar";
import "@/app/ae/ecommerce-development/dubai-uae-sections.css";

const Header = dynamic(() => import("@/app/components/Header"), {
  ssr: true,
  loading: () => (
    <div
      className="sticky top-0 z-50 w-full min-h-[88px] bg-white"
      aria-hidden
    />
  ),
});

const FooterAndStyles = dynamic(() => import("./FooterAndStyles"), {
  ssr: false,
});

declare global {
  interface Window {
    Tawk_API?: { maximize?: () => void; onLoad?: () => void };
    $_Tawk?: unknown;
    $_Tawk_AccountKey?: string;
    $_Tawk_WidgetId?: string;
    $_Tawk_Unstable?: boolean;
  }
}

function isAeEcommerceLandingPage(pathname: string | null) {
  if (!pathname) return false;
  return (
    pathname === "/ae/ecommerce-development" ||
    pathname.startsWith("/ae/ecommerce-development/")
  );
}

function isUsEcommerceLandingPage(pathname: string | null) {
  if (!pathname) return false;
  return (
    pathname === "/us/ecommerce-development" ||
    pathname.startsWith("/us/ecommerce-development/")
  );
}

function isUsHealthcareThankYouPage(pathname: string | null) {
  if (!pathname) return false;
  return pathname === "/lp/healthcare/usa/thankyou";
}

function isAeHealthcareThankYouPage(pathname: string | null) {
  if (!pathname) return false;
  return pathname === "/lp/healthcare/uae/thankyou";
}

function isAeEcommerceThankYouPage(pathname: string | null) {
  if (!pathname) return false;
  return pathname === "/lp/ecommerce/uae/thankyou";
}

function isUsEcommerceThankYouPage(pathname: string | null) {
  if (!pathname) return false;
  return pathname === "/lp/ecommerce/usa/thankyou";
}

function isAeHealthcareLandingPage(pathname: string | null) {
  if (!pathname || isAeHealthcareThankYouPage(pathname)) return false;
  return (
    pathname === "/ae/healthcare-software-development" ||
    pathname.startsWith("/ae/healthcare-software-development/")
  );
}

function isUsHealthcareLandingPage(pathname: string | null) {
  if (!pathname || isUsHealthcareThankYouPage(pathname)) return false;
  return (
    pathname === "/us/healthcare-software-development" ||
    pathname.startsWith("/us/healthcare-software-development/")
  );
}

function isEcommerceLandingPage(pathname: string | null) {
  return (
    isAeEcommerceLandingPage(pathname) ||
    isUsEcommerceLandingPage(pathname) ||
    isUsHealthcareLandingPage(pathname) ||
    isAeHealthcareLandingPage(pathname)
  );
}

export function ConditionalHeader() {
  const pathname = usePathname();
  const isAdminRoute = pathname?.includes("/admin");
  if (isAdminRoute) return null;
  if (isUsHealthcareThankYouPage(pathname)) {
    return <UsHealthcareThankYouHeader />;
  }
  if (isAeHealthcareThankYouPage(pathname)) {
    return <AeHealthcareThankYouHeader />;
  }
  if (isAeEcommerceThankYouPage(pathname)) {
    return <DubaiUaeThankYouHeader />;
  }
  if (isUsEcommerceThankYouPage(pathname)) {
    return <UsaEcommerceThankYouHeader />;
  }
  if (isUsHealthcareLandingPage(pathname)) {
    return <UsHealthcareHeader />;
  }
  if (isAeHealthcareLandingPage(pathname)) {
    return <AeHealthcareHeader />;
  }
  if (isUsEcommerceLandingPage(pathname)) {
    return <UsEcommerceHeader />;
  }
  if (isAeEcommerceLandingPage(pathname)) {
    return <DubaiUaeHeader />;
  }
  return <Header />;
}

export function ConditionalFooter() {
  const pathname = usePathname();
  const isAdminRoute = pathname?.includes("/admin");

  // Defer footer mount so above-the-fold content (hero) always appears first.
  // This prevents "footer-first" flashes when the main content hydrates/animates later.
  const [showFooter, setShowFooter] = useState(false);

  useEffect(() => {
    // Never show footer on admin routes.
    if (isAdminRoute) {
      setShowFooter(false);
      return;
    }

    let cancelled = false;
    setShowFooter(false);

    const reveal = () => {
      if (cancelled) return;
      setShowFooter(true);
    };



    // On full page load, wait until all resources are loaded.
    // On client-side navigations, "load" has already fired — use RAFs instead.
    if (typeof window !== "undefined") {
      if (document.readyState === "complete") {
        requestAnimationFrame(() => requestAnimationFrame(reveal));
      } else {
        window.addEventListener("load", reveal, { once: true });
      }
    }

    return () => {
      cancelled = true;
      if (typeof window !== "undefined") {
        window.removeEventListener("load", reveal);
      }
    };
  }, [pathname, isAdminRoute]);

  if (
    isAdminRoute ||
    isUsHealthcareThankYouPage(pathname) ||
    isAeHealthcareThankYouPage(pathname) ||
    isAeEcommerceThankYouPage(pathname) ||
    isUsEcommerceThankYouPage(pathname)
  ) return null;
  if (!showFooter) return null;
  if (isUsHealthcareLandingPage(pathname)) {
    return <UsHealthcareFooterBar />;
  }
  if (isAeHealthcareLandingPage(pathname)) {
    return <AeHealthcareFooterBar />;
  }
  if (isUsEcommerceLandingPage(pathname)) {
    return <UsEcommerceFooterBar />;
  }
  if (isAeEcommerceLandingPage(pathname)) {
    return <DubaiUaeFooterBar />;
  }
  return <FooterAndStyles />;
}

// export function ConditionalChatWidgets() {
//   const pathname = usePathname();
//   const isAdminRoute = pathname?.includes("/admin");
//   const tawkLoadedRef = useRef(false);

//   const loadTawk = () => {
//     // If already loaded, just maximize
//     if (tawkLoadedRef.current) {
//       window.Tawk_API?.maximize?.();
//       return;
//     }

//     tawkLoadedRef.current = true;

//     window.$_Tawk_AccountKey = "5adc8591227d3d7edc248d88";
//     window.$_Tawk_WidgetId = "default";
//     window.$_Tawk_Unstable = false;

//     window.Tawk_API = window.Tawk_API || {};
//     window.Tawk_API.onLoad = () => {
//       window.Tawk_API?.maximize?.();
//     };

//     const files = [
//       "https://embed.tawk.to/_s/v4/app/69967ba6a3b/js/twk-runtime.js",
//       "https://embed.tawk.to/_s/v4/app/69967ba6a3b/js/twk-vendor.js",
//       "https://embed.tawk.to/_s/v4/app/69967ba6a3b/js/twk-chunk-vendors.js",
//       "https://embed.tawk.to/_s/v4/app/69967ba6a3b/js/twk-chunk-common.js",
//       "https://embed.tawk.to/_s/v4/app/69967ba6a3b/js/twk-main.js",
//       "https://embed.tawk.to/_s/v4/app/69967ba6a3b/js/twk-app.js",
//     ];

//     const anchor = document.getElementsByTagName("script")[0];
//     files.forEach((src) => {
//       const s = document.createElement("script");
//       s.src = src;
//       s.async = true;
//       s.onerror = () => { tawkLoadedRef.current = false; };
//       anchor.parentNode?.insertBefore(s, anchor);
//     });
//   };

//   if (isAdminRoute) return null;

//   return (
//     <>
//       {/* Tawk Bubble — all screens, all pages, no script on load */}
//       <button
//         onClick={loadTawk}
//         aria-label="Open live chat"
//         className="fixed bottom-5 right-6 z-50 transition-transform duration-300 hover:scale-110 hidden lg:block"
//       >
//         {/* Blur glow behind */}
//         <span className="absolute inset-0 rounded-full bg-[#3b82f6] blur-md opacity-40" />

//         {/* Blue circle with Tawk icon */}
//         <span className="relative flex items-center justify-center w-[60px] h-[60px] rounded-full bg-[#3b82f6] shadow-xl">
//           <svg
//             xmlns="http://www.w3.org/2000/svg"
//             viewBox="0 0 800 800"
//             height="32px"
//             width="32px"
//             fill="white"
//           >
//             <path
//               fillRule="evenodd"
//               clipRule="evenodd"
//               d="M400 26.2c-193.3 0-350 156.7-350 350 0 136.2 77.9 254.3 191.5 312.1 15.4 8.1 31.4 15.1 48.1 20.8l-16.5 63.5c-2 7.8 5.4 14.7 13 12.1l229.8-77.6c14.6-5.3 28.8-11.6 42.4-18.7C672 630.6 750 512.5 750 376.2c0-193.3-156.7-350-350-350zm211.1 510.7c-10.8 26.5-41.9 77.2-121.5 77.2-79.9 0-110.9-51-121.6-77.4-2.8-6.8 5-13.4 13.8-11.8 76.2 13.7 147.7 13 215.3.3 8.9-1.8 16.8 4.8 14 11.7z"
//             />
//           </svg>
//         </span>
//       </button>

//       {/* WhatsApp Floating Button */}
//       <a
//         href="https://api.whatsapp.com/send?phone=917717300288"
//         target="_blank"
//         rel="noopener noreferrer nofollow"
//         aria-label="Chat on WhatsApp"
//         className="fixed top-[50%] right-6 z-50 group whatsapp-floating"
//       >
//         <span className="absolute inset-0 rounded-full bg-[#25d366] opacity-30 animate-pingSlow"></span>
//         <span className="absolute inset-0 rounded-full bg-[#25d366] opacity-20 animate-pingSlower"></span>
//         <span className="absolute inset-0 rounded-full border-1 border-green-700 animate-pingBorder"></span>
//         <span className="relative flex items-center justify-center bg-[#25d366] hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-transform duration-300 group-hover:scale-110">
//           <svg className="w-6 h-6 animate-shakeTwerk" fill="currentColor" viewBox="0 0 24 24">
//             <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
//           </svg>
//         </span>
//       </a>
//     </>
//   );
// }

export function ConditionalChatWidgets() {
  const pathname = usePathname();
  const isAdminRoute = pathname?.includes("/admin");
  const isAeEcommercePage =
    isEcommerceLandingPage(pathname) ||
    isUsHealthcareThankYouPage(pathname) ||
    isAeHealthcareThankYouPage(pathname);

  // IMPORTANT: keep the initial render identical between server and client to avoid hydration mismatch.
  // We only compute viewport-dependent state after mount.
  const [isDesktop, setIsDesktop] = useState(false);
  const tawkLoadedRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mql = window.matchMedia("(min-width: 425px)");
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);

    setIsDesktop(mql.matches);

    if ("addEventListener" in mql) {
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    }

    // Safari < 14 fallback
    const legacyMql = mql as unknown as {
      addListener?: (cb: (e: MediaQueryListEvent) => void) => void;
      removeListener?: (cb: (e: MediaQueryListEvent) => void) => void;
    };

    legacyMql.addListener?.(onChange);
    return () => legacyMql.removeListener?.(onChange);
  }, []);

  const loadTawk = () => {
    if (!isDesktop) return;

    if (tawkLoadedRef.current) {
      window.Tawk_API?.maximize?.();
      return;
    }

    tawkLoadedRef.current = true;

    window.$_Tawk_AccountKey = "5adc8591227d3d7edc248d88";
    window.$_Tawk_WidgetId = "default";
    window.$_Tawk_Unstable = false;

    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_API.onLoad = () => {
      window.Tawk_API?.maximize?.();
    };

    const files = [
      "https://embed.tawk.to/_s/v4/app/69967ba6a3b/js/twk-runtime.js",
      "https://embed.tawk.to/_s/v4/app/69967ba6a3b/js/twk-vendor.js",
      "https://embed.tawk.to/_s/v4/app/69967ba6a3b/js/twk-chunk-vendors.js",
      "https://embed.tawk.to/_s/v4/app/69967ba6a3b/js/twk-chunk-common.js",
      "https://embed.tawk.to/_s/v4/app/69967ba6a3b/js/twk-main.js",
      "https://embed.tawk.to/_s/v4/app/69967ba6a3b/js/twk-app.js",
    ];

    const anchor = document.getElementsByTagName("script")[0];
    files.forEach((src) => {
      const s = document.createElement("script");
      s.src = src;
      s.async = true;
      s.onerror = () => {
        tawkLoadedRef.current = false;
      };
      anchor.parentNode?.insertBefore(s, anchor);
    });
  };

  if (
    isAdminRoute ||
    isUsHealthcareThankYouPage(pathname) ||
    isAeHealthcareThankYouPage(pathname) ||
    isAeEcommerceThankYouPage(pathname) ||
    isUsEcommerceThankYouPage(pathname)
  ) return null;

  return (
    <>
      {/* ✅ Tawk ONLY on desktop — hidden on AE ecommerce landing */}
      {isDesktop && !isAeEcommercePage && (
        <button
          onClick={loadTawk}
          className="fixed bottom-5 right-6 z-50 hidden md:block"
          aria-label="Open live chat"
        >
          {/* Blur glow behind */}
          <span className="absolute inset-0 rounded-full bg-[#3b82f6] blur-md opacity-40" />

          {/* Blue circle with Tawk icon */}
          <span className="relative flex items-center justify-center w-[60px] h-[60px] rounded-full bg-[#3b82f6] shadow-xl">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              viewBox="0 0 800 800"
              height="32px"
              width="32px"
              fill="white"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M400 26.2c-193.3 0-350 156.7-350 350 0 136.2 77.9 254.3 191.5 312.1 15.4 8.1 31.4 15.1 48.1 20.8l-16.5 63.5c-2 7.8 5.4 14.7 13 12.1l229.8-77.6c14.6-5.3 28.8-11.6 42.4-18.7C672 630.6 750 512.5 750 376.2c0-193.3-156.7-350-350-350zm211.1 510.7c-10.8 26.5-41.9 77.2-121.5 77.2-79.9 0-110.9-51-121.6-77.4-2.8-6.8 5-13.4 13.8-11.8 76.2 13.7 147.7 13 215.3.3 8.9-1.8 16.8 4.8 14 11.7z"
              />
            </svg>
          </span>
        </button>
      )}

      {/* ✅ WhatsApp ALWAYS */}
      {/* this is updated?? */}
      <a
        href="https://api.whatsapp.com/send?phone=917717300288"
        target="_blank"
        rel="noopener noreferrer nofollow"
        className="fixed top-[50%] right-6 z-50"
        aria-label="Chat with Seasia Infotech on WhatsApp"
      >
        <span className="absolute inset-0 rounded-full bg-[#25d366] opacity-30 animate-pingSlow"></span>
        <span className="absolute inset-0 rounded-full bg-[#25d366] opacity-20 animate-pingSlower"></span>
        <span className="absolute inset-0 rounded-full border-1 border-green-700 animate-pingBorder"></span>
        <span className="relative flex items-center justify-center bg-[#25d366] hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-transform duration-300 group-hover:scale-110">
          <svg
            className="w-6 h-6 animate-shakeTwerk"
            aria-hidden="true"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
          </svg>
        </span>
      </a>
    </>
  );
}
