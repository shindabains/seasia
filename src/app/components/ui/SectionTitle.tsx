"use client";
import clsx from "clsx";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";

type MaxWidth =
  | "sm"
  | "md"
  | "lg"
  | "xl"
  | "2xl"
  | "3xl"
  | "4xl"
  | "5xl"
  | "6xl"
  | "7xl"
  | "full";

type SectionTitleProps = {
  title: string;
  highlightRed?: boolean;
  subtitle?: string | undefined;
  description?: string | string[] | undefined;
  align?: "left" | "center" | "right";
  titleMaxWidth?: MaxWidth;
  descriptionMaxWidth?: MaxWidth;
  highlightSubtitle?: boolean;
};

const maxWidthMap: Record<MaxWidth, string> = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  "2xl": "max-w-2xl",
  "3xl": "max-w-3xl",
  "4xl": "max-w-4xl",
  "5xl": "max-w-5xl",
  "6xl": "max-w-6xl",
  "7xl": "max-w-7xl",
  full: "max-w-full",
};

const SectionTitle: React.FC<SectionTitleProps> = ({
  title,
  highlightRed = false,
  subtitle,
  description,
  align = "center",
  titleMaxWidth,
  descriptionMaxWidth,
  highlightSubtitle = false,
}) => {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  // ✅ Check if path matches key sections and their nested routes
  const isBrandingPage =
    pathname === "/a-to-z-of-branding" ||
    pathname.startsWith("/a-to-z-of-branding/") ||
    pathname === "/blogs" ||
    pathname === "/case-study" ||
    pathname === "/testimonial" ||
    pathname.startsWith("/testimonial/");

  const alignment = {
    left: "text-left items-start",
    center: "text-center items-center",
    right: "text-right items-end",
  };

  const defaultDescriptionMaxWidth = "max-w-full md:max-w-3xl lg:max-w-4xl";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={clsx("flex flex-col", alignment[align])}
    >
      {subtitle &&
        (isBrandingPage ? (
          <h1
            className={clsx(
              "text-2xl lg:text-4xl font-semibold tracking-tight",
              highlightSubtitle ? "text-[#d53333]" : "text-[#1b1b1b]"
            )}
          >
            {subtitle}
          </h1>
        ) : (
          <h4
            className={clsx(
              "text-2xl lg:text-4xl font-semibold tracking-tight",
              highlightSubtitle ? "text-[#d53333]" : "text-[#1b1b1b]"
            )}
          >
            {subtitle}
          </h4>
        ))}

      {title && (
        <h2
          className={clsx(
            "text-3xl sm:text-4xl xl:text-5xl 2xl:text-6xl font-bold tracking-tight my-1 md:my-2",
            highlightRed ? "text-[#d53333]" : "text-[#272d57]",
            titleMaxWidth && maxWidthMap[titleMaxWidth]
          )}
        >
          {title}
        </h2>
      )}

      {description && (
        <div className={clsx("flex flex-col space-y-10", `text-${align}`)}>
          {Array.isArray(description)
            ? description.map((desc, index) => (
              <p
                key={index}
                className={clsx(
                  "text-base lg:text-lg mb-4 text-[#1b1b1b]",
                  descriptionMaxWidth
                    ? maxWidthMap[descriptionMaxWidth]
                    : defaultDescriptionMaxWidth,
                  `text-${align}`
                )}
              >
                {desc}
              </p>
            ))
            : (
              <p
                className={clsx(
                  "text-base lg:text-lg text-[#1b1b1b]",
                  descriptionMaxWidth
                    ? maxWidthMap[descriptionMaxWidth]
                    : defaultDescriptionMaxWidth,
                  `text-${align}`
                )}
              >
                {description}
              </p>
            )}
        </div>
      )}
    </motion.div>
  );
};

export default SectionTitle;
