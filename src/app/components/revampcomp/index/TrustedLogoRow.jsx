"use client";

import { GoDotFill } from "@/lib/icons";
import { useState } from "react";
import LogoLoop from "./LogoLoop";

const imageLogos2 = [
  {
    src: "/images/wadline-logo/wadline_badge_software.svg",
    alt: "Wadline Software Badge",
    href: "",
    fit: "contain",
  },
  {
    src: "https://cdn.techbehemoths.com/public/static/validation/tb-verified-logo.svg",
    alt: "TechBehemoths Verification",
    href: "https://techbehemoths.com/company/seasia-infotech",
    fit: "contain",
    containHeight: 48,
    containMaxWidth: 168,
    techbehemothsVerification: true,
  },
  {
    src: "/revamp/trusted-investors/trusted-investors (1).svg",
    alt: "Trusted Investor 1",
    href: "",
  },
  {
    src: "/revamp/trusted-investors/trusted-investors (2).svg",
    alt: "Trusted Investor 2",
    href: "",
  },
  {
    src: "/revamp/trusted-investors/trusted-investors (3).svg",
    alt: "Trusted Investor 3",
    href: "",
  },
  {
    src: "/revamp/trusted-investors/trusted-investors (4).svg",
    alt: "Trusted Investor 4",
    href: "",
  },
  {
    src: "/revamp/trusted-investors/trusted-investors (5).svg",
    alt: "Trusted Investor 5",
    href: "",
  },
  {
    src: "/revamp/trusted-investors/trusted-investors (6).svg",
    alt: "Trusted Investor 6",
    href: "",
  },
  {
    src: "/revamp/trusted-investors/trusted-investors (7).svg",
    alt: "Trusted Investor 7",
    href: "",
  },
  {
    src: "/revamp/trusted-investors/trusted-investors (8).svg",
    alt: "Trusted Investor 8",
    href: "",
  },
  {
    src: "/revamp/trusted-investors/trusted-investors (9).svg",
    alt: "Trusted Investor 9",
    href: "",
  },
  {
    src: "/revamp/trusted-investors/trusted-investors (10).svg",
    alt: "Trusted Investor 10",
    href: "",
  },
  {
    src: "/revamp/trusted-investors/trusted-investors (11).svg",
    alt: "Trusted Investor 11",
    href: "",
  },
  {
    src: "/revamp/trusted-investors/trusted-investors (12).svg",
    alt: "Trusted Investor 12",
    href: "",
  },
  {
    src: "/revamp/trusted-investors/trusted-investors (13).svg",
    alt: "Trusted Investor 13",
    href: "",
  },
  {
    src: "/revamp/trusted-investors/trusted-investors (14).svg",
    alt: "Trusted Investor 14",
    href: "",
  },
  {
    src: "/revamp/trusted-investors/trusted-investors (15).svg",
    alt: "Trusted Investor 15",
    href: "",
  },
  {
    src: "/revamp/trusted-investors/trusted-investors (16).svg",
    alt: "Trusted Investor 16",
    href: "",
  },
  {
    src: "/revamp/trusted-investors/trusted-investors (17).svg",
    alt: "Trusted Investor 17",
    href: "",
  },
  {
    src: "/revamp/trusted-investors/trusted-investors (18).svg",
    alt: "Trusted Investor 18",
  href: "",
  },

];

export const globalInnovatorLogos = [
  {
    src: "/revamp/global-innovators/global-innovators (1).svg",
    alt: "Global Innovator 1",
    href: "",
  },
  {
    src: "/revamp/global-innovators/global-innovators (2).svg",
    alt: "Global Innovator 2",
    href: "",
  },
  {
    src: "/revamp/global-innovators/global-innovators (3).svg",
    alt: "Global Innovator 3",
    href: "",
  },
  {
    src: "/revamp/global-innovators/global-innovators (4).svg",
    alt: "Global Innovator 4",
    href: "",
  },
  {
    src: "/revamp/global-innovators/global-innovators (5).svg",
    alt: "Global Innovator 5",
    href: "",
  },
  {
    src: "/revamp/global-innovators/global-innovators (6).svg",
    alt: "Global Innovator 6",
    href: "",
  },
  {
    src: "/revamp/global-innovators/global-innovators (7).svg",
    alt: "Global Innovator 7",
    href: "",
  },
  
  {
    src: "/revamp/global-innovators/global-innovators (9).svg",
    alt: "Global Innovator 9",
    href: "",
  },
  {
    src: "/revamp/global-innovators/global-innovators (10).svg",
    alt: "Global Innovator 10",
    href: "",
  },
  {
    src: "/revamp/global-innovators/global-innovators (11).svg",
    alt: "Global Innovator 11",
    href: "",
  },
  {
    src: "/revamp/global-innovators/global-innovators (12).svg",
    alt: "Global Innovator 12",
    href: "",
  },
  {
    src: "/revamp/global-innovators/global-innovators (13).svg",
    alt: "Global Innovator 13",
    href: "",
  },
  {
    src: "/revamp/global-innovators/global-innovators (15).svg",
    alt: "Global Innovator 15",
    href: "",
  },
  {
    src: "/revamp/global-innovators/global-innovators (16).svg",
    alt: "Global Innovator 16",
    href: "",
  },
  {
    src: "/revamp/global-innovators/global-innovators (17).svg",
    alt: "Global Innovator 17",
    href: "",
  },
  {
    src: "/revamp/global-innovators/global-innovators (18).svg",
    alt: "Global Innovator 18",
    href: "",
  },
  {
    src: "/revamp/global-innovators/global-innovators (19).svg",
    alt: "Global Innovator 19",
    href: "",
  },
  {
    src: "/revamp/global-innovators/global-innovators (20).svg",
    alt: "Global Innovator 20",
    href: "",
  },
  {
    src: "/revamp/global-innovators/global-innovators (21).svg",
    alt: "Global Innovator 21",
    href: "",
  },
  {
    src: "/revamp/global-innovators/global-innovators (22).svg",
    alt: "Global Innovator 22",
    href: "",
  },
  {
    src: "/revamp/global-innovators/global-innovators (23).svg",
    alt: "Global Innovator 23",
    href: "",
  },
  {
    src: "/revamp/global-innovators/global-innovators (24).svg",
    alt: "Global Innovator 24",
    href: "",
  },
  {
    src: "/revamp/global-innovators/global-innovators (25).svg",
    alt: "Global Innovator 25",
    href: "",
  },
  {
    src: "/revamp/global-innovators/global-innovators (26).svg",
    alt: "Global Innovator 26",
    href: "",
  },
  {
    src: "/revamp/global-innovators/global-innovators (27).svg",
    alt: "Global Innovator 27",
    href: "",
  },
  {
    src: "/revamp/global-innovators/global-innovators (28).svg",
    alt: "Global Innovator 28",
    href: "",
  },
  {
    src: "/revamp/global-innovators/global-innovators (29).svg",
    alt: "Global Innovator 29",
    href: "",
  },
  {
    src: "/revamp/global-innovators/global-innovators (30).svg",
    alt: "Global Innovator 30",
    href: "",
  },
  {
    src: "/revamp/global-innovators/global-innovators (31).svg",
    alt: "Global Innovator 31",
    href: "",
  },
  {
    src: "/revamp/global-innovators/global-innovators (32).svg",
    alt: "Global Innovator 32",
    href: "",
  },
  {
    src: "/revamp/global-innovators/global-innovators (33).svg",
    alt: "Global Innovator 33",
    href: "",
  },
  {
    src: "/revamp/global-innovators/global-innovators (34).svg",
    alt: "Global Innovator 34",
    href: "",
  },
  {
    src: "/revamp/global-innovators/global-innovators (35).svg",
    alt: "Global Innovator 35",
    href: "",
  },
  {
    src: "/revamp/global-innovators/global-innovators (36).svg",
    alt: "Global Innovator 36",
    href: "",
  },
  {
    src: "/revamp/global-innovators/global-innovators (37).svg",
    alt: "Global Innovator 37",
    href: "",
  },
  {
    src: "/revamp/global-innovators/global-innovators (38).svg",
    alt: "Global Innovator 38",
    href: "",
  },
  {
    src: "/revamp/global-innovators/global-innovators (39).svg",
    alt: "Global Innovator 38",
    href: "",
  },
  {
    src: "/revamp/global-innovators/global-innovators (40).svg",
    alt: "Global Innovator 38",
    href: "",
  },
];

const GlobalTrust = () => {
  const [active, setActive] = useState("global");

  return (
    <>
      <div className="flex flex-wrap justify-center gap-4">
        {/* Global Button */}
        <button
          type="button"
          onClick={() => setActive("global")}
          className={`btn transition-all duration-500 ease-in-out transform 
            ${active === "global"
              ? "bg-blue-600 text-white  "
              : "bg-white text-black hover:bg-gray-100"
            }`}
        >
          Global Innovators <GoDotFill />
        </button>

        {/* Trusted Button */}
        <button
          type="button"
          onClick={() => setActive("trusted")}
          className={`btn transition-all duration-500 ease-in-out transform 
            ${active === "trusted"
              ? "bg-blue-600 text-white  "
              : "bg-white text-black hover:bg-gray-100"
            }`}
        >
          Trusted Excellence <GoDotFill />
        </button>
      </div>

      {/* Content */}
      <div className="mt-4">
        {active === "global" && (
          <div id="global-innovators">
            <div style={{ position: "relative", overflow: "hidden" }}>
              <LogoLoop
                logos={globalInnovatorLogos}
                direction="left"
                logoHeight={120}
                gap={16} // gap-4
                pauseOnHover
              />
            </div>
          </div>
        )}

        {active === "trusted" && (
          <div id="trusted-excellence">
            <div
              className=""
              style={{ position: "relative", overflow: "hidden" }}
            >
              <LogoLoop
                logos={imageLogos2}
                speed={50}
                direction="left"
                logoHeight={120}
                gap={16} // gap-4
                pauseOnHover
              />
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default GlobalTrust;
