"use client";
// components/Footer.tsx
import * as React from "react";
import * as style from "./primitives/common";
import ReactCountryFlag from "react-country-flag";
import * as countryCodes from "country-codes-list";
import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPhoneAlt,
  FaXTwitter,
  FaYoutube,
  MdEmail,
} from "@/lib/icons";
import dynamic from "next/dynamic";
const ContactForm = dynamic(() => import("./ContactForm"), { ssr: false });
const myCountryCodesObject = countryCodes.customList(
  "countryCode",
  "{countryCallingCode}", // just the calling code
);

const countryList = Object.entries(myCountryCodesObject).map(
  ([code, callingCode]) => ({
    code,
    label: `${String.fromCodePoint(
      ...[...code].map((c) => 127397 + c.charCodeAt()),
    )} +${callingCode}`,
  }),
);

const Social =
  "text-[21px] w-[38px] h-[38px] border rounded-full flex items-center justify-center";
const Input =
  "p-3 w-full border-0 border-b border-[#4c4c4c] outline-none focus:ring-0 focus:border-primary rounded-none";
// locations.js
export const locations = [
  {
    countryCode: "AU",
    name: "Australia",
    alt: "Australia",
    address: `Suite 4004, 11 Hassal St Parramatta\nNSW 2150`,
  },
  {
    countryCode: "AE",
    name: "UAE",
    alt: "uae",
    address: `Meydan Grandstand, 6th Floor,\nNAD Ai Sheba, Dubai, U.A.E`,
  },
  {
    countryCode: "GB",
    name: "United Kingdom",
    alt: "united kingdom",
    address: `97 Hackney Rd London E2 BET`,
  },
  {
    countryCode: "CA",
    name: "Canada",
    alt: "Canada",
    address: `17010, 103 Ave NW, Edmonton,\nAB T5S 1K7`,
  },

  {
    countryCode: "US",
    name: "United States",
    alt: "United States",
    address: `5858 Horton Street, Suite 101 Emeryville, CA 94608`,
  },

  {
    countryCode: "IN",
    name: "India (Development Office)",
    alt: "India",
    address: `C-136, Industrial Area, Phase 8\nChandigarh, 160071`,
  },
];

const LocationCard = ({ countryCode, name, address, className }) => (
  <div
    className={`
      ${className} 
      flex items-center 
      md:items-start
    `}
  >
    {/* MOBILE DESIGN */}
    <div
      className="
       sm:hidden flex items-center gap-2 
       border border-[#FFFFFF33] px-[20px] py-[10px] rounded-full w-fit
       max-w-full
    "
    >
      <ReactCountryFlag
        countryCode={countryCode}
        svg
        alt={`${name} Flag`}
        style={{ width: "1.8em", height: "1.8em" }}
      />
      <span className="text-white text-[16px] font-medium leading-tight break-words">
        {name}
      </span>
    </div>

    {/* DESKTOP DESIGN (unchanged) */}
    <div className="hidden md:flex items-start gap-3">
      <ReactCountryFlag
        countryCode={countryCode}
        svg
        alt={`${name} Flag`}
        style={{ width: "2em", height: "2em" }}
      />
      <div>
        <p className="font-bold">{name}</p>
        <p className="!text-[16px] text-[#B6B6B6] whitespace-pre-line">
          {address}
        </p>
      </div>
    </div>
  </div>
);

export default function Footer() {
  return (
    <footer
      className={`${style.Footer.base} ${
        typeof document !== "undefined" &&
        document.body.classList.contains("dashboard-page")
          ? "hidden"
          : ""
      }`}
    >
      <div className="container mx-auto ">
        <div className={`${style.grid.base} h-full gap-6 `}>
          <div
            className={`${style.grid.span(
              4,
            )}  sm:bg-black/20 backdrop-blur-[17.5px] p-6  borders`}
          >
            {/* Mobile version - rearranged locations */}
            <div className="sm:hidden space-y-4">
              {/* First line: Australia and Canada side by side */}
              <div className="flex gap-2 ">
                <LocationCard
                  {...locations[0]}
                  className="your-flags-class flex-1"
                />{" "}
                {/* Australia */}
                <LocationCard
                  {...locations[1]}
                  className="your-flags-class flex-1"
                />{" "}
                {/* Canada */}
              </div>

              {/* Second line: India */}
              <div className="">
                <LocationCard {...locations[2]} className="your-flags-class" />{" "}
                {/* India */}
              </div>

              {/* Third line: UAE and US side by side */}
              <div className="flex gap-2 ">
                <LocationCard
                  {...locations[3]}
                  className="your-flags-class flex-1"
                />{" "}
                {/* UAE */}
                <LocationCard
                  {...locations[4]}
                  className="your-flags-class "
                />{" "}
                {/* US */}
              </div>

              {/* Fourth line: UK */}
              <div className="">
                <LocationCard {...locations[5]} className="your-flags-class" />{" "}
                {/* UK */}
              </div>
            </div>

            {/* Desktop version - keep original layout */}
            <div className="hidden sm:block space-y-4">
              {locations.map((loc, i) => (
                <LocationCard key={i} {...loc} className="your-flags-class" />
              ))}
            </div>
          </div>
          <div
            className={`${style.grid.span(
              8,
            )} bg-black/20 backdrop-blur-[17.5px] p-6 hidden md:block`}
          >
            <h5 className={"!font-bold mb-5"}>Let’s Talk-</h5>
            <ContactForm theme="dark" />
          </div>
        </div>
      </div>
      {/* lower footer */}
      <div className=" sm:bg-[#1B1B1B]">
        <div className="container mx-auto">
          <div className="flex flex-wrap gap-4 items-center justify-center sm:justify-between p-3 ">
            <div className="hidden sm:flex sm:flex-wrap sm:gap-4">
              <Link href="/about-us">About Seasia</Link>
              {/* <Link href="/blogs">Blog</Link> */}
              <Link href="/portfolio">Portfolio</Link>
              {/* <Link href="/career">Join Our Team</Link> */}
              <Link href="/contact">Contact Us</Link>
              <Link href="/sitemap">Sitemap</Link>
              <Link href="/privacy-policy">Privacy Policy</Link>
              <Link href="/terms-conditions">Terms & Conditions</Link>
            </div>
            <div className="sm:pb-0 w-full sm:w-auto flex flex-col items-center sm:items-end">
              <div className="flex flex-wrap gap-2 sm:gap-4 justify-center w-full sm:w-auto md:w-auto md:justify-start pt-6 sm:pt-0 sm:pb-1">
                <Link
                  href="https://www.facebook.com/SeasiaInfotechIndia/"
                  className={Social}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Seasia Infotech on Facebook"
                >
                  <FaFacebookF aria-hidden="true" />
                </Link>
                <Link
                 target="_blank"
                  href="https://www.linkedin.com/company/seasia-infotech/"
                  className={Social}
                  rel="noopener noreferrer"
                  aria-label="Seasia Infotech on LinkedIn"
                >
                  <FaLinkedinIn aria-hidden="true" />
                </Link>
                <Link
                 target="_blank"
                  href="https://www.youtube.com/channel/UCbd65iTSUbz0uRMHcXNOw-w"
                  className={Social}
                  rel="noopener noreferrer"
                  aria-label="Seasia Infotech on YouTube"
                >
                  <FaYoutube aria-hidden="true" />
                </Link>
                <Link
                 target="_blank"
                  href="https://www.instagram.com/seasiainfotech/"
                  className={Social}
                  rel="noopener noreferrer"
                  aria-label="Seasia Infotech on Instagram"
                >
                  <FaInstagram aria-hidden="true" />
                </Link>
                <Link
                  target="_blank"
                  href="https://x.com/seasiainfotech"
                  rel="noopener noreferrer"
                  className={Social}
                  aria-label="Seasia Infotech on X"
                >
                  <FaXTwitter aria-hidden="true" />
                </Link>
              </div>
              <div className="text-center text-white text-sm sm:text-end w-full sm:w-auto">
                Branding Partner
                <Link
                  href="https://www.makemybrandlabs.com/"
                  className="text-white text-sm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  MMB
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="sm:bg-[#262626]">
        <div className="container mx-auto">
          <div className="flex flex-wrap gap-2 sm:gap-4 items-center justify-center sm:p-2  font-light sm:font-normal text-sm sm:text-base borders md:justify-between">
            <div className="block md:hidden">
              <Link href="/terms-conditions">Terms & Conditions</Link> |{" "}
              <Link href="/privacy-policy">Privacy Policy</Link>
            </div>
            <p className="text-[14px]!  sm:text-[16px]! pb-6 sm:pb-0">
              Copyright @ All Rights Reserved by Seasia Infotech
            </p>
            <div className=" flex-wrap gap-4 items-center hidden md:flex">
              <a href="tel:+917973257640" className="flex items-center">
                <FaPhoneAlt aria-hidden="true" />
                &nbsp;<span>+91-79-732-57640</span>
              </a>
              <a
                href="mailto:info@seasiainfotech.com"
                className="flex items-center"
              >
                <MdEmail aria-hidden="true" />
                &nbsp; <span>info@seasiainfotech.com</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="block sm:hidden pb-2 sm:pb-0"></div>
    </footer>
  );
}
