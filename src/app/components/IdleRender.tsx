"use client";

import { useEffect, useState } from "react";

type Props = {
  children: React.ReactNode;
  /** Delay mounting work until the browser is idle (default). */
  when?: "idle" | "load" | "immediate";
  /** Safety timeout for requestIdleCallback (ms). */
  timeoutMs?: number;
};

export default function IdleRender({
  children,
  when = "idle",
  timeoutMs = 2000,
}: Props) {
  const [show, setShow] = useState(when === "immediate");

  useEffect(() => {
    if (show) return;

    let cancelled = false;
    const reveal = () => {
      if (!cancelled) setShow(true);
    };

    if (when === "load") {
      if (document.readyState === "complete") {
        reveal();
      } else {
        window.addEventListener("load", reveal, { once: true });
      }
      return () => {
        cancelled = true;
        window.removeEventListener("load", reveal);
      };
    }

    if (when === "idle" && "requestIdleCallback" in window) {
      const id = window.requestIdleCallback(reveal, { timeout: timeoutMs });
      return () => {
        cancelled = true;
        window.cancelIdleCallback(id);
      };
    }

    const t = window.setTimeout(reveal, 1);
    return () => {
      cancelled = true;
      window.clearTimeout(t);
    };
  }, [show, when, timeoutMs]);

  if (!show) return null;
  return <>{children}</>;
}

