"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import IdleRender from "./IdleRender";

const GTMTracker = dynamic(() => import("./GTMTracker"), { ssr: false });
const SourcePageTracker = dynamic(() => import("./SourcePageTracker"), { ssr: false });
const ScrollToTopOnLoad = dynamic(() => import("./ScrollToTopOnLoad"), { ssr: false });
const NavigationLoader = dynamic(() => import("./NavigationLoader"), { ssr: false });
const SecurityRestrictions = dynamic(() => import("./SecurityRestrictions"), { ssr: false });
const InterlinkingModeHandler = dynamic(() => import("./InterlinkingModeHandler"), { ssr: false });
const InterlinkInjector = dynamic(() => import("./InterlinkInjector"), { ssr: false });
const RedirectHandler = dynamic(() => import("./RedirectHandler"), { ssr: false });
const Contactus = dynamic(() => import("./Contactus"), { ssr: false });

export default function GlobalClientEffects() {
  const pathname = usePathname() || "";
  const hideGlobalContact =
    pathname.includes("/us/healthcare-software-development") ||
    pathname.includes("/ae/healthcare-software-development") ||
    pathname === "/lp/healthcare/usa/thankyou" ||
    pathname === "/lp/healthcare/uae/thankyou" ||
    pathname === "/lp/ecommerce/uae/thankyou" ||
    pathname === "/lp/ecommerce/usa/thankyou";

  return (
    <>
      {/* Keep analytics functional, but defer non-critical client work to reduce TBT/LCP contention */}
      <IdleRender when="idle" timeoutMs={3500}>
        <GTMTracker />
        <SourcePageTracker />
        <ScrollToTopOnLoad />
        <NavigationLoader />
      </IdleRender>

      {hideGlobalContact ? null : (
        <IdleRender when="idle" timeoutMs={4500}>
          <Contactus />
        </IdleRender>
      )}

      {/* Very heavy DOM work + global listeners: keep off the critical path */}
      <IdleRender when="idle" timeoutMs={5500}>
        <SecurityRestrictions />
        <RedirectHandler />
      </IdleRender>

      <IdleRender when="idle" timeoutMs={6500}>
        <InterlinkingModeHandler />
        <InterlinkInjector />
      </IdleRender>
    </>
  );
}

