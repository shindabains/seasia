"use client";

import Image from "next/image";
import "./ae-healthcare-header.css";

export default function AeHealthcareHeader() {
  return (
    <header className="ae-healthcare-header sticky top-0 z-50 w-full">
      <div className="mx-auto flex min-h-[76px] w-full max-w-[1440px] items-center justify-between gap-4 px-5 py-3 sm:px-8 lg:px-12">
        <span className="ae-healthcare-logo flex shrink-0 items-center">
          <Image
            src="/logo.svg"
            alt="Seasia Infotech"
            width={152}
            height={41}
            priority
            className="ae-healthcare-logo-image h-9 w-auto brightness-0 invert sm:h-10"
          />
        </span>

        <div className="flex items-center gap-2 sm:gap-3">
          <a href="#consultation-form" className="ae-healthcare-cta-primary">
            Schedule 30-Minute Call
          </a>
        </div>
      </div>
    </header>
  );
}
