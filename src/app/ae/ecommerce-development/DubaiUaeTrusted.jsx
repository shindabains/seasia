"use client";

import LogoLoop from "../../components/revampcomp/index/LogoLoop";
import { globalInnovatorLogos } from "../../components/revampcomp/index/GlobaTrust";
import "./dubai-uae-sections.css";

const DUBAI_LOGOS = [
  { src: "/images/dubai/dubai-logo1.svg", alt: "Dubai partner logo 1", href: "" },
  { src: "/images/dubai/dubai-logo2.svg", alt: "Dubai partner logo 2", href: "" },
  { src: "/revamp/global-innovators/global-innovators (20).svg", alt: "Galetti", href: "" },
  { src: "/images/dubai/dubai-logo4.svg", alt: "Dubai partner logo 4", href: "" },
];

export default function DubaiUaeTrusted() {
  const logos = [...DUBAI_LOGOS, ...globalInnovatorLogos];

  return (
    <section className="dubai-uae-trusted" aria-label="Trusted brands">
      <div className="dubai-uae-trusted-inner">
        <p className="dubai-uae-trusted-title">
          Trusted by retailers, D2C brands, and marketplace sellers across the UAE
        </p>
      </div>
      <LogoLoop
        logos={logos}
        direction="left"
        logoHeight={120}
        gap={16}
        pauseOnHover
        ariaLabel="Global innovator logos"
      />
    </section>
  );
}
