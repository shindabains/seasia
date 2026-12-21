"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  children: React.ReactNode;
  /** Render a placeholder that reserves layout space (helps CLS). */
  placeholder?: React.ReactNode;
  /** Root margin to start loading before user reaches section. */
  rootMargin?: string;
  /** If true, keeps rendering once visible. */
  once?: boolean;
};

export default function InView({
  children,
  placeholder = null,
  rootMargin = "400px 0px",
  once = true,
}: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const isVisible = entries.some((e) => e.isIntersecting);
        if (isVisible) {
          setVisible(true);
          if (once) obs.disconnect();
        }
      },
      { root: null, rootMargin, threshold: 0.01 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [rootMargin, once, visible]);

  return (
    <div ref={ref}>
      {visible ? children : placeholder}
    </div>
  );
}

