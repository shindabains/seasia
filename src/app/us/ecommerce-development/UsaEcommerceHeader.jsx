"use client";

import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import "./usa-ecommerce-header.css";

export default function UsaEcommerceHeader() {
  return (
    <header className="usa-ecommerce-header sticky top-0 z-50 w-full">
      <div className="mx-auto flex min-h-[76px] w-full max-w-[1440px] items-center justify-between gap-4 px-5 py-3 sm:px-8 lg:px-12">
        <Link href="/" aria-label="Seasia Infotech" className="usa-ecommerce-header-logo flex shrink-0 items-center">
          <svg
            className="usa-ecommerce-header-logo-icon sm:hidden"
            width="26"
            height="36"
            viewBox="0 0 26 41"
            fill="none"
            aria-hidden="true"
          >
            <path d="M0 0C5.72244 6.14568 14.264 22.9497 2.65083 41C10.7296 34.3385 21.5096 16.8125 0 0Z" fill="#fff" />
            <path d="M24.1554 5.6944C19.8142 12.3091 13.9537 28.0614 25.2406 38.1528C17.6953 34.2044 6.91487 22.1851 24.1554 5.6944Z" fill="#fff" />
          </svg>
          <Image
            src="/logo.svg"
            alt=""
            width={152}
            height={41}
            priority
            className="usa-ecommerce-header-logo-img hidden h-9 w-auto brightness-0 invert sm:block sm:h-10"
          />
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <a href="tel:+14084305351" className="usa-ecommerce-header-phone">
            <Phone size={16} strokeWidth={2} aria-hidden="true" />
            +1 408 430 5351
          </a>
          <a href="#consultation-form" className="usa-ecommerce-cta-primary">
            Book My Free Consultation
          </a>
        </div>
      </div>
    </header>
  );
}
