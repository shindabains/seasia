"use client";
import { useEffect } from "react";

let aosModulePromise = null;
let aosInitialized = false;
let refreshTimer = null;

function loadAos() {
  if (!aosModulePromise) {
    aosModulePromise = Promise.all([
      import("aos"),
      import("aos/dist/aos.css"),
    ]).then(([mod]) => mod.default);
  }
  return aosModulePromise;
}

function scheduleGlobalAosRefresh(AOS) {
  if (refreshTimer) return;
  refreshTimer = setTimeout(() => {
    refreshTimer = null;
    if (typeof window !== "undefined" && AOS && typeof AOS.refreshHard === "function") {
      AOS.refreshHard();
    }
  }, 250);
}

/**
 * Initializes AOS once per session after idle time (lower TBT); batches refreshes across component mounts.
 */
export default function AOSWrapper({ children }) {
  useEffect(() => {
    let cancelled = false;

    const boot = () => {
      const reduceMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion) return;

      void loadAos().then((AOS) => {
        if (cancelled) return;

        if (!aosInitialized) {
          AOS.init({
            duration: 400,
            easing: "ease-out-cubic",
            once: true,
            mirror: false,
            disableMutationObserver: true,
          });
          aosInitialized = true;
        } else {
          scheduleGlobalAosRefresh(AOS);
        }
      });
    };

    if (typeof window !== "undefined" && "requestIdleCallback" in window) {
      const id = window.requestIdleCallback(boot, { timeout: 3000 });
      return () => {
        cancelled = true;
        window.cancelIdleCallback(id);
      };
    }

    const t = window.setTimeout(boot, 200);
    return () => {
      cancelled = true;
      window.clearTimeout(t);
    };
  }, []);

  return <>{children}</>;
}

