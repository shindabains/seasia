"use client";

import Image from "next/image";
import Link from "next/link";
import "./dubai-uae-header.css";

export default function DubaiUaeHeader() {
  return (
    <header className="dubai-uae-header sticky top-0 z-50 w-full">
      <div className="mx-auto flex min-h-[76px] w-full max-w-[1440px] items-center justify-between gap-4 px-5 py-3 sm:px-8 lg:px-12">
        <Link href="/" className="flex shrink-0 items-center">
          <Image
            src="/logo.svg"
            alt="Seasia Infotech"
            width={152}
            height={41}
            priority
            className="h-9 w-auto brightness-0 invert sm:h-10"
          />
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <a href="#consultation-form" className="dubai-uae-cta-primary">
            Book My Free Consultation
          </a>
        </div>
      </div>
    </header>
  );
}
