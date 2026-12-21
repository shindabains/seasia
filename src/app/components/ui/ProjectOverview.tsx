  "use client";

  import React from "react";
  import Image from "next/image";
  import AOSWrapper from "../AOSWrapper";

  interface ProjectOverviewProps {
    title: string;
    paragraphs: string[];
    industryLabel: string;
    industryName: string;
    durationLabel: string;
    durationValue: string;
    mainImage: string;
    unoptimized?: boolean;
    para?: string;
    imgClass?: string; // Optional class for the image
  }

  const ProjectOverview: React.FC<ProjectOverviewProps> = ({
    title,
    paragraphs,
    industryLabel,
    industryName,
    durationLabel,
    durationValue,
    mainImage,
    unoptimized = false,
    para,
    imgClass = "", // Default to an empty string if not provided
  }) => {
    // Split duration value into main text and parenthetical text
    const parseDurationValue = (value: string) => {
      const match = value.match(/^(.+?)\s*\((.+?)\)$/);
      if (match) {
        return { main: match[1].trim(), sub: `(${match[2]})` };
      }
      return { main: value, sub: null };
    };

    const duration = parseDurationValue(durationValue);
    return (
      <AOSWrapper>
        <div className=" container mx-auto  xl:px-10  xl:pt-16 pb-10 relative" data-aos="zoom-in" data-aos-duration="800">
          {/* ===== Mobile / Tablet layout (below lg) ===== */}
          <div className="flex flex-col bg-[#1B1B1B]   text-white lg:hidden">
            {/* Title */}
            <h4 className="text-center my-4">{title}</h4>
            <p className="text-center font-semibold mb-4 sm:mb-0">{para}</p>

            {/* Image */}
            <div className="relative w-full h-[280px] sm:h-[360px] md:h-[420px]  ">
              <Image
                src={mainImage}
                alt={title}
                fill
                unoptimized={unoptimized}
                className="object-contain! px-4 h-full! w-full!"
                priority
              />
            </div>

            {/* Cards */}
            <div className="flex flex-col md:flex-row justify-center gap-4 p-5">
              {/* Industry Box */}
              <div className="backdrop-blur-xs   bg-[#FFFFFFB5] text-black font-medium px-6 py-10 flex-1 text-center min-h-[120px] flex flex-col justify-center">
                <div className="text-[16px] font-[800] mb-2">{industryLabel}</div>
                <div className="text-xl text-primary font-[800] leading-tight break-words">
                  {industryName}
                </div>
              </div>

              {/* Duration Box */}
              <div className="backdrop-blur-xs   bg-[#FFFFFFB5] text-black font-medium px-6 py-6 flex-1 text-center min-h-[120px] flex flex-col justify-center">
                <div className="text-[16px] font-[800] mb-2">{durationLabel}</div>
                <div className="text-xl text-primary font-[800] leading-tight break-words">
                  {duration.main}
                </div>
                {duration.sub && (
                  <div className="text-lg text-[#337BFF] font-semibold mt-1">
                    {duration.sub}
                  </div>
                )}
              </div>
            </div>

            {/* Paragraphs */}
            <div className="max-w-[600px] mx-auto text-center">
              {paragraphs.map((para, index) => (
                <p key={index} className="mb-4 px-5 ">
                  {para}
                </p>
              ))}
            </div>
          </div>

          {/* ===== Desktop Layout (lg and above) ===== */}
          <div className="hidden lg:grid lg:grid-cols-2 h-[500px] ">
            {/* Left Section - Dark Background with Overview Text */}
            <div className="bg-[#1a1a1a]  p-8 xl:p-12 flex flex-col justify-center" data-aos="fade-right" data-aos-delay="100">
              <div className="text-white">
                <h4 className="mb-6">{title}</h4>
                {para && <h6 className="mb-4 font-semibold text-[18px]">{para}</h6>}
                {paragraphs.map((para, index) => (
                  <p key={index} className="mt-3 text-gray-300 leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>
            </div>

            {/* Right Section - Image and Info Boxes */}
            <div className="relative h-full" data-aos="fade-left" data-aos-delay="200">
              {/* Main Image — bloom CSS can clip height above bottom cards */}
              <div className="relative w-full h-full min-h-[500px] overflow-hidden bg-white">
                <Image
                  src={mainImage}
                  alt={title}
                  fill
                  unoptimized={unoptimized}
                  className={`${imgClass} Ai-learn-overviewimg`}
                  priority
                />

                {/* Info Boxes overlaid on image bottom */}
                <div className="grid grid-cols-2 gap-4 absolute bottom-0 inset-x-0 z-10" data-aos="fade-up" data-aos-delay="300">
                  {/* Industry Box */}
                  <div className="backdrop-blur-sm h-full flex flex-col">
                    <div className="bg-[#FFFFFFCC] px-8 py-6 min-h-[136px] flex flex-col justify-start flex-1">
                      <div className="text-[14px] font-[800] mb-2 uppercase tracking-wide text-black">
                        {industryLabel}
                      </div>
                      <div className="text-[24px] text-primary font-[800] leading-tight break-words">
                        {industryName}
                      </div>
                    </div>
                  </div>

                  {/* Duration Box */}
                  <div className="backdrop-blur-sm h-full flex flex-col">
                    <div className="bg-[#FFFFFFCC] px-8 py-6 min-h-[136px] flex flex-col justify-start flex-1">
                      <div className="text-[14px] font-[800] mb-2 uppercase tracking-wide text-black">
                        {durationLabel}
                      </div>
                      <div className="text-[24px] text-primary font-[800] leading-tight break-words">
                        {duration.main}
                      </div>
                      {duration.sub && (
                        <div className="text-[16px] text-primary font-semibold mt-1">
                          {duration.sub}
                        </div>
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

  export default ProjectOverview;
