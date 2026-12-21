"use client";

import Image from "next/image";
import { useState } from "react";

interface ImageWithLoaderProps {
  src: string;
  alt: string;
  className?: string;
  fill?: boolean;
  sizes?: string;
  width?: number;
  height?: number;
  priority?: boolean;
}

export default function ImageWithLoader({
  src,
  alt,
  className = "",
  fill = false,
  sizes,
  width,
  height,
  priority = false,
}: ImageWithLoaderProps) {
  const [loaded, setLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const imageSrc = imgError ? "/images/fallback-image.png" : src;

  return (
    <div className={`relative overflow-hidden ${fill ? "w-full h-full" : ""}`}>
      {/* Skeleton Placeholder */}
      {!loaded && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse z-10" />
      )}

      <Image
        src={imageSrc || "/images/fallback-image.png"}
        alt={alt}
        fill={fill}
        width={!fill ? width : undefined}
        height={!fill ? height : undefined}
        sizes={sizes}
        priority={priority}
        loading={priority ? "eager" : "lazy"}
        onLoad={() => setLoaded(true)}
        onError={() => {
          setImgError(true);
          setLoaded(true);
        }}
        className={`
          ${className}
          ${loaded ? "opacity-100" : "opacity-0"}
          transition-opacity duration-500
        `}
      />
    </div>
  );
}