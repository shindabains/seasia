// src/components/LogoLoop.jsx

"use client";

import Image from "next/image";
import Link from "next/link";

const LogoLoop = ({
  logos = [],
  speed = 80,
  direction = "left",
  logoHeight = 120,
  gap = 16,
  pauseOnHover = true,
  ariaLabel = "Logo loop",
}) => {
  const duplicatedLogos = [...logos, ...logos];

  return (
    <div
      className="group relative w-full overflow-hidden    mb-8 sm:mb-0"
      aria-label={ariaLabel}
    >
      <div
        className={`flex w-max items-center ${
          pauseOnHover ? "group-hover:[animation-play-state:paused]" : ""
        }`}
        style={{
          gap: `${gap}px`,
          animation: `${
            direction === "left" ? "logo-loop-left" : "logo-loop-right"
          } ${speed}s linear infinite`,
        }}
      >
        {duplicatedLogos.map((logo, index) => {
          const content = (
            <div
              className="relative flex shrink-0 items-center justify-center rounded-xl border border-gray-100 bg-white"
              style={{ minWidth: "200px" }}
            >
              {logo.fit === "contain" ? (
                <Image
                  src="/revamp/trusted-investors/trusted-investors (1).svg"
                  alt=""
                  width={220}
                  height={140}
                  className="h-full w-full object-fill opacity-0"
                  aria-hidden
                />
              ) : null}
              <Image
                src={logo.src}
                alt={logo.alt}
                width={logo.fit === "contain" ? 96 : 220}
                height={logo.fit === "contain" ? 72 : 140}
                className={
                  logo.fit === "contain"
                    ? "absolute top-1/2 left-1/2 max-w-none -translate-x-1/2 -translate-y-1/2 object-contain"
                    : "h-full w-full object-fill"
                }
                style={
                  logo.fit === "contain"
                    ? {
                        height: logo.containHeight ?? 72,
                        width: "auto",
                        maxWidth: logo.containMaxWidth ?? 96,
                      }
                    : undefined
                }
                loading="lazy"
                decoding="async"
              />
            </div>
          );

          return logo.href ? (
            <Link
              key={`${logo.alt}-${index}`}
              href={logo.href}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0"
              {...(logo.techbehemothsVerification
                ? { "data-techbehemoths-verification": "" }
                : {})}
            >
              {content}
            </Link>
          ) : (
            <div
              key={`${logo.alt}-${index}`}
              className="shrink-0"
            >
              {content}
            </div>
          );
        })}
      </div>

      <style jsx>{`
        @keyframes logo-loop-left {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @keyframes logo-loop-right {
          from {
            transform: translateX(-50%);
          }
          to {
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
};

export default LogoLoop;