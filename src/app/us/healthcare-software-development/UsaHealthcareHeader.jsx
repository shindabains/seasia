"use client";

import Image from "next/image";
import { Phone } from "lucide-react";
import "./usa-healthcare-header.css";

export default function UsaHealthcareHeader() {
  return (
    <header className="usa-healthcare-header sticky top-0 z-50 w-full">
      <div className="mx-auto flex min-h-[76px] w-full max-w-[1440px] items-center justify-between gap-4 px-5 py-3 sm:px-8 lg:px-12">
        <span className="usa-healthcare-logo flex shrink-0 items-center">
          <Image
            src="/logo.svg"
            alt="Seasia Infotech"
            width={152}
            height={41}
            priority
            className="usa-healthcare-logo-image h-9 w-auto brightness-0 invert sm:h-10"
          />
        </span>

        <div className="flex items-center gap-2 sm:gap-3">
          <a href="tel:+14084305350" className="usa-healthcare-header-phone">
            <Phone size={16} strokeWidth={2} aria-hidden="true" />
            +1 408 430 5350
          </a>
          <a href="#consultation-form" className="usa-healthcare-cta-primary">
            Book 30-Minute Consultation
          </a>
        </div>
      </div>
    </header>
  );
}
