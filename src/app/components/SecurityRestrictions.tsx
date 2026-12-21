"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

type Listener = { event: string; handler: (e: Event) => void };

const COPY_PASTE_ALLOWED_SELECTOR = '[data-allow-copy-paste="true"]';
const COPY_PASTE_SHORTCUT_KEYS = ["c", "x", "v", "a"];
const RESTRICTED_SHORTCUT_KEYS = ["c", "x", "v", "s", "p", "u", "a"];

const isCopyPasteAllowedTarget = (target: EventTarget | null) => {
  if (typeof Element === "undefined" || !(target instanceof Element)) {
    return false;
  }

  return Boolean(target.closest(COPY_PASTE_ALLOWED_SELECTOR));
};

export default function SecurityRestrictions() {
  const pathname = usePathname();
  const enabledRef = useRef(false);
  const listenersRef = useRef<Listener[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const allowedDomain = "www.seasiainfotech.com";
    const isOnAdminRoute = pathname.includes("/admin");

    // Keep body class in sync for CSS overrides
    if (isOnAdminRoute) {
      document.body.classList.add("admin-page");
    } else {
      document.body.classList.remove("admin-page");
    }

    const shouldEnable =
      window.location.hostname === allowedDomain && !isOnAdminRoute;

    const disableSecurity = () => {
      if (!enabledRef.current) return;
      enabledRef.current = false;
      for (const { event, handler } of listenersRef.current) {
        document.removeEventListener(event, handler);
      }
      listenersRef.current = [];
    };

    const enableSecurity = () => {
      if (enabledRef.current) return;
      enabledRef.current = true;

      const add = (
        event: string,
        handler: (e: Event) => void,
        options?: AddEventListenerOptions | boolean
      ) => {
        document.addEventListener(event, handler, options);
        listenersRef.current.push({ event, handler });
      };

      // Disable Right Click
      add("contextmenu", (e) => {
        if (isCopyPasteAllowedTarget(e.target)) return;
        e.preventDefault();
      });

      // Disable Text Selection
      add("selectstart", (e) => {
        if (isCopyPasteAllowedTarget(e.target)) return;
        e.preventDefault();
      });

      // Disable Dragging
      add("dragstart", (e) => e.preventDefault());

      // Disable Copy / Cut / Paste
      ["copy", "cut", "paste"].forEach((evt) => {
        add(evt, (e) => {
          if (isCopyPasteAllowedTarget(e.target)) return;
          e.preventDefault();
        });
      });

      // Disable Keyboard Shortcuts
      add("keydown", (e) => {
        const ke = e as KeyboardEvent;
        const key = ke.key.toLowerCase();

        const isCopyPasteTarget = isCopyPasteAllowedTarget(ke.target);
        const isModifierShortcut = ke.ctrlKey || ke.metaKey;
        const isAllowedCopyPasteShortcut =
          isModifierShortcut &&
          COPY_PASTE_SHORTCUT_KEYS.includes(key) &&
          !(ke.shiftKey && key === "c") &&
          isCopyPasteTarget;

        if (isAllowedCopyPasteShortcut) return;

        // Ctrl/Command + C/X/V/S/P/U/A
        if (
          isModifierShortcut &&
          RESTRICTED_SHORTCUT_KEYS.includes(key)
        ) {
          ke.preventDefault();
        }

        // Block F12
        if (ke.key === "F12") ke.preventDefault();

        // Block Ctrl + Shift + I/J/C
        if (
          ke.ctrlKey &&
          ke.shiftKey &&
          ["i", "j", "c"].includes(key)
        ) {
          ke.preventDefault();
        }
      });
    };

    if (shouldEnable) {
      enableSecurity();
    } else {
      disableSecurity();
    }

    return () => {
      disableSecurity();
    };
  }, [pathname]);

  return null;
}

