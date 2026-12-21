"use client";
import Link from "next/link";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface AnimatedBorderButtonProps {
  href?: string;
  text: string;
  icon?: ReactNode;
  className?: string;
  duration?: number;
  strokeColor?: string;
  target?: "_blank" | "_self" | "_parent" | "_top";
  rel?: string;
}

export default function AnimatedBorderButton({
  href = "#",
  text,
  icon,
  className = "",
  strokeColor = "black",
  target,
  rel,
}: AnimatedBorderButtonProps) {
  return (
    <Link
      href={href}
      target={target}
      rel={rel}
      style={{ borderColor: strokeColor }}
      className={cn(
        "relative flex items-center gap-2.5 group w-full justify-center min-h-[68px] max-w-[320px] rounded-full border-2 hover:[&_span]:text-white hover:[&_.arrow_svg_path]:fill-white py-[15px] px-8 hover:!border-blue-500 hover:bg-blue-500",
        className
      )}
    >
      <span className="whitespace-nowrap text-lg font-medium relative z-10">{text}</span>
      {target === "_blank" && <span className="sr-only"> (opens in a new tab)</span>}
      {icon && <span className="arrow relative z-10">{icon}</span>}
    </Link>
  );
}

