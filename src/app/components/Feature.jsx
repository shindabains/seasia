import React from "react";
import PropTypes from "prop-types";
import * as style from "./primitives/common";
import * as Icons from "./icons";
import Link from "next/link";

const cornerDots = (
  <>
    <span className="absolute left-0 top-[-5px] block w-[8px] h-[8px] bg-[#A1A1AA] rounded-full" />
    <span className="absolute right-0 top-[-5px] block w-[8px] h-[8px] bg-[#A1A1AA] rounded-full" />
    <span className="absolute left-0 bottom-[-5px] block w-[8px] h-[8px] bg-[#A1A1AA] rounded-full" />
    <span className="absolute right-0 bottom-[-5px] block w-[8px] h-[8px] bg-[#A1A1AA] rounded-full" />
  </>
);

const Feature = ({ title, linkText, linkHref, caseStudies, desc, horizontalScroll = false }) => {
  const total = caseStudies.length;
  const useScroll = horizontalScroll || total > 4;

  return (
    <div className="container mx-auto">
      <div className="2xl:mt-10 lg:mt-8 mt-4">

        {/* 1️⃣ SINGLE CARD */}
        {total === 1 && (
          <div
            className="flex items-center gap-6 md:gap-8"
            data-aos="fade-up"
            data-aos-duration="700"
          >
            {/* Left Line */}
            <div className="flex-1 flex items-center justify-end">
              <span className="block h-px w-full bg-[#A1A1AA]" />
              <span className="block w-[8px] h-[8px] bg-[#A1A1AA] rounded-full ms-4" />
            </div>

            {/* Card */}
            <div
              className={`${style.Feature.base} provenresultcard flex-shrink-0 text-center`}
            >
              {caseStudies[0].icon && (() => {
                const Icon = caseStudies[0].icon;
                return (
                  <div className="mb-3 flex justify-center text-3xl">
                    <Icon />
                  </div>
                );
              })()}

              <h5 className="!font-[700] mt-3 relative z-50">{caseStudies[0].title}</h5>

              <ul className="mt-3 relative z-50 max-w-[450px] mx-auto">
                {caseStudies[0].points.map((point, idx) => (
                  <li key={idx} data-aos="fade-up" data-aos-delay={idx * 150}>
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Line */}
            <div className="flex-1 flex items-center">
              <span className="block w-[8px] h-[8px] bg-[#A1A1AA] rounded-full me-4" />
              <span className="block h-px w-full bg-[#A1A1AA]" />
            </div>
          </div>
        )}

        {/* 2️⃣ MULTIPLE CARDS: <= 4, NO SCROLL */}
        {total > 1 && total <= 4 && !useScroll && (
          <div className="sm:border-t sm:border-b border-[#A1A1AA] relative sm:flex sm:flex-wrap gap-8 justify-center">
            <div className="hidden sm:block">{cornerDots}</div>

            {caseStudies.map((study, index) => {
              const Icon = study.icon;
              return (
                <div
                  key={index}
                  className={`${style.Feature.base} provenresultcard`}
                  data-aos="fade-up"
                  data-aos-delay={index * 200}
                  data-aos-duration="700"
                >
                  {Icon && (
                    <div className="relative z-50">
                      <Icon />
                    </div>
                  )}
                  <h5 className="!font-[700] relative z-50">{study.title}</h5>

                  <ul className="mt-3 relative z-50 max-w-[280px]">
                    {study.points.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        )}

      {/* 3️⃣ MORE THAN 4 CARDS → HORIZONTAL SCROLL ONLY */}
{useScroll && total > 1 && (
  <div className="sm:border-t sm:border-b border-[#A1A1AA] relative">
    <div className="hidden sm:block">{cornerDots}</div>

    <div
      className="
        flex 
        gap-8
        overflow-x-auto
        overflow-y-hidden   /* ← Y scroll disabled */
        py-8
        scrollbar-thin
        scrollbar-thumb-[#A1A1AA]
        scrollbar-track-transparent
        snap-x snap-mandatory
      "
    >
      {caseStudies.map((study, index) => {
        const Icon = study.icon;

        return (
          <div
            key={index}
            className={`
              ${style.Feature.base}
              provenresultcard
              flex-shrink-0
              card
              snap-start
            `}
            data-aos="fade-up"
            data-aos-delay={index * 150}
            data-aos-duration="700"
          >
            {Icon && (
              <div className="relative z-50">
                <Icon />
              </div>
            )}

            <h5 className="!font-[700] relative z-50">{study.title}</h5>

            <ul className="mt-3 relative z-50">
              {study.points.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  </div>
)}

      </div>
    </div>
  );
};

Feature.propTypes = {
  title: PropTypes.string.isRequired,
  desc: PropTypes.string,
  linkText: PropTypes.string,
  linkHref: PropTypes.string,
  caseStudies: PropTypes.arrayOf(
    PropTypes.shape({
      icon: PropTypes.elementType,
      title: PropTypes.string.isRequired,
      points: PropTypes.arrayOf(PropTypes.string).isRequired,
    })
  ).isRequired,
  horizontalScroll: PropTypes.bool,
};

export default Feature;