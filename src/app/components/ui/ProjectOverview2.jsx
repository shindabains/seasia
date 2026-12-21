// Combined ProjectOverview with listItems support
"use client";

import * as Icons from "../icons";
import React from "react";
import Image from "next/image";
import AOSWrapper from "../AOSWrapper";


const ProjectOverview2 = ({
  title,
  paragraphs,
  industryLabel,
  industryName,
  durationLabel,
  durationValue,
  mainImage,
  para,
  listItems = [],
  closingParagraph = "",
}) => {
  const parseDurationValue = (value) => {
    const match = value.match(/^(.+?)\s*\((.+?)\)$/);
    if (match) return { main: match[1].trim(), sub: `(${match[2]})` };
    return { main: value, sub: null };
  };

  const duration = parseDurationValue(durationValue);

  return (
    <AOSWrapper>
      <div
        className="container mx-auto  xl:px-10 xl:pt-16 pb-10 relative"
        data-aos="zoom-in"
        data-aos-duration="800"
      >
        {/* Mobile / Tablet */}
        <div className="flex flex-col bg-[#1B1B1B] text-white lg:hidden">
          <h4 className="text-center my-4">{title}</h4>
          {para && <p className="text-center font-semibold">{para}</p>}

          <div className="relative w-full h-[280px] sm:h-[360px] md:h-[420px]">
            <Image src={mainImage} alt={title} fill className="object-fill px-4" priority />
          </div>

          <div className="flex flex-col md:flex-row justify-center gap-4 p-5">
            {/* Industry Box */}
            <div className="backdrop-blur-xs bg-[#FFFFFFB5] text-black font-medium px-6 py-10 flex-1 text-center min-h-[120px] flex flex-col justify-center">
              <div className="text-[16px] font-[800] mb-2">{industryLabel}</div>
              <div className="text-xl text-primary font-[800] leading-tight break-words">{industryName}</div>
            </div>

            {/* Duration */}
            <div className="backdrop-blur-xs bg-[#FFFFFFB5] text-black font-medium px-6 py-6 flex-1 text-center min-h-[120px] flex flex-col justify-center">
              <div className="text-[16px] font-[800] mb-2">{durationLabel}</div>
              <div className="text-xl text-primary font-[800] leading-tight break-words">{duration.main}</div>
              {duration.sub && <div className="text-lg text-[#337BFF] font-semibold mt-1">{duration.sub}</div>}
            </div>
          </div>

          {/* Paragraphs */}
          <div className="max-w-[600px] mx-auto text-center">
            {paragraphs.map((para, idx) => (
              <p key={idx} className="mb-4 px-5">{para}</p>
            ))}

            {/* List Items */}
            {listItems.length > 0 && (
              <ul className="mt-3 space-y-3 text-left px-5 pb-4">
                {listItems.map((item, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <Icons.Check className="mt-1 text-primary w-5 h-5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}

            {closingParagraph && <p className="mt-3 px-5 pb-4">{closingParagraph}</p>}
          </div>
        </div>

        {/* Desktop */}
        <div className="hidden lg:grid lg:grid-cols-2 h-[600px]">
          <div className="bg-[#1a1a1a] p-8 xl:p-12 flex flex-col justify-center" data-aos="fade-right" data-aos-delay="100">
            <div className="text-white max-w-[500px]">
              <h4 className="mb-6">{title}</h4>
              {para && <h6 className="mb-4 font-semibold text-[18px]">{para}</h6>}

              {paragraphs.map((p, idx) => (
                <p key={idx} className="mt-3 text-gray-300 leading-relaxed">{p}</p>
              ))}

              {/* List inside desktop */}
              {listItems.length > 0 && (
                <ul className="mt-3 space-y-3">
                  {listItems.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <Icons.Check className="mt-1 text-primary w-5 h-5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {closingParagraph && <p className="mt-3">{closingParagraph}</p>}
            </div>
          </div>

          {/* Right Side */}
          <div>
            <div className="flex flex-col" data-aos="fade-left" data-aos-delay="200">
              <div className="relative w-full h-[600px] overflow-hidden">
                <Image src={mainImage} alt={title} fill className="object-cover" priority />
              </div>

              <div className="grid grid-cols-2 gap-4 absolute bottom-0 w-full" data-aos="fade-up" data-aos-delay="300">
                <div className="backdrop-blur-sm h-full flex flex-col">
                  <div className="bg-[#FFFFFFCC] px-8 py-6 min-h-[136px] flex flex-col justify-start flex-1">
                    <div className="text-[14px] font-[800] mb-2 uppercase tracking-wide text-black">{industryLabel}</div>
                    <div className="text-[24px] text-primary font-[800] leading-tight break-words">{industryName}</div>
                  </div>
                </div>

                <div className="backdrop-blur-sm h-full flex flex-col">
                  <div className="bg-[#FFFFFFCC] px-8 py-6 min-h-[136px] flex flex-col justify-start flex-1">
                    <div className="text-[14px] font-[800] mb-2 uppercase tracking-wide text-black">{durationLabel}</div>
                    <div className="text-[24px] text-primary font-[800] leading-tight break-words">{duration.main}</div>
                    {duration.sub && (
                      <div className="text-[16px] text-primary font-semibold mt-1">{duration.sub}</div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AOSWrapper>
  );
};

export default ProjectOverview2;
