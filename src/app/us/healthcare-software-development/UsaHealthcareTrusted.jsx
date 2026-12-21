"use client";

import LogoLoop from "../../components/revampcomp/index/LogoLoop";
import { globalInnovatorLogos } from "../../components/revampcomp/index/GlobaTrust";
import "./usa-healthcare-sections.css";

const DUBAI_LOGOS = [
  { src: "/images/dubai/dubai-logo1.svg", alt: "Dubai partner logo 1", href: "" },
  { src: "/images/dubai/dubai-logo2.svg", alt: "Dubai partner logo 2", href: "" },
  { src: "/revamp/global-innovators/global-innovators (20).svg", alt: "Galetti", href: "" },
  { src: "/images/dubai/dubai-logo4.svg", alt: "Dubai partner logo 4", href: "" },
];

export default function UsaHealthcareTrusted() {
  const logos = [...DUBAI_LOGOS, ...globalInnovatorLogos];

  return (
    <section className="usa-healthcare-trusted" aria-label="Trusted brands">
      <div className="usa-healthcare-trusted-inner">
        <p className="usa-healthcare-trusted-title">
        Trusted by U.S. brands, retailers, and technology organizations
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
