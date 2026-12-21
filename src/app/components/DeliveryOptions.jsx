"use client"
import React, { useState } from "react";
import PropTypes from "prop-types";
import * as style from "./primitives/common";
import { BtnArrowBlueStatic as BtnArrowBlue } from "./icons/home";
import Link from "next/link";
import { FaArrowRightLong } from "react-icons/fa6";

const cornerDots = (
  <>
    <span className="absolute left-0 top-[-5px] block w-[8px] h-[8px] bg-[#A1A1AA] hidden lg:block" />
    <span className="absolute right-0 top-[-5px] block w-[8px] h-[8px] bg-[#A1A1AA] hidden lg:block" />
    <span className="absolute left-0 bottom-[-5px] block w-[8px] h-[8px] bg-[#A1A1AA] hidden lg:block" />
    <span className="absolute right-0 bottom-[-5px] block w-[8px] h-[8px] bg-[#A1A1AA] hidden lg:block" />
  </>
);

const DeliveryOptions = ({ title, linkText, linkHref, caseStudies = [] }) => {
  const [activeCard, setActiveCard] = useState(null);
  const centerIndex = Math.floor(caseStudies.length / 2);

  return (
    <div className="container mx-auto px-4 lg:px-0 py-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-center">
        <h2 className="mb-3 lg:mb-0">{title}</h2>
        {linkHref && linkText && (
          <Link href={linkHref} className="btn bg-white btn-outline">
            {linkText}{" "}
            <span aria-hidden="true">
              <BtnArrowBlue className="ms-6" />
            </span>
          </Link>
        )}
      </div>

      {/* Case Studies */}
      <div className="lg:border-t lg:border-b border-[#A1A1AA] relative flex flex-col lg:flex-row lg:flex-nowrap lg:items-stretch gap-6 lg:gap-0 items-center lg:overflow-visible overflow-visible lg:mt-10">
        {cornerDots}

        {caseStudies.map((study, index) => {
          const { icon, title, description, points, url, buttonText } = study || {};
          const isActive =
            activeCard === null ? index === centerIndex : activeCard === index;

          return (
            <div
              key={title || `study-${index}`}
              className={`${style.ProvenResults.base} delivery-card relative shadow-[0_24px_60px_rgba(15,23,42,0.18)]  transition-all duration-300 ${isActive
                ? "card-elevated bg-white shadow-[0_24px_60px_rgba(15,23,42,0.18)]"
                : "card-normal bg-transparent"
                }`}
              onMouseEnter={() => setActiveCard(index)}
              onMouseLeave={() => setActiveCard(null)}
            >
              <div className="relative z-50 ">
                {/* Icon optional */}
                <div className="mb-5 flex flex-row items-center gap-3 sm:gap-4  xl:flex-col xl:items-start xl:gap-5">
                  {icon ? (
                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center [&>svg]:h-full [&>svg]:w-full"
                      role="img"
                      aria-label={`${title} engagement model`}
                    >
                      {icon}
                    </div>
                  ) : (
                    <div className="h-5 w-5 shrink-0 sm:h-6 sm:w-6 xl:h-7 xl:w-7" />
                  )}

                  {/* Title optional */}
                  {title && (
                    <div className="self-center  text-xl font-bold leading-tight xl:self-start xl:mt-4 xl:text-left xl:text-4xl">
                      {title}
                    </div>
                  )}
                </div>

                {/* Description optional */}
                {description && (
                  <p className="!text-[14px] sm:!text-[18px] mt-2 !leading-[20px]">
                    {description}
                  </p>
                )}

                {/* Points optional */}
                {Array.isArray(points) && points.length > 0 && (
                  <ul className="ms-0 mt-3 space-y-2">
                    {points.map((point, idx) => (
                      <li key={`${title}-point-${idx}`} className="flex items-start gap-2">
                        <FaArrowRightLong aria-hidden="true" className="mt-[5px] text-[14px] shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* URL Button — visible only if both url + buttonText exist */}
                {url && buttonText && (
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center border-2 border-[#2C2C2C] rounded-full px-4 py-2 gap-6 mt-4 text-[#2C2C2C] font-semibold hover:underline"
                  >
                    {buttonText}{" "}
                    <span aria-hidden="true">
                      <BtnArrowBlue className="h-4 w-4" />
                    </span>
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

DeliveryOptions.propTypes = {
  title: PropTypes.string.isRequired,
  linkText: PropTypes.string,
  linkHref: PropTypes.string,
  caseStudies: PropTypes.arrayOf(
    PropTypes.shape({
      icon: PropTypes.node,
      title: PropTypes.string,
      description: PropTypes.node,
      points: PropTypes.arrayOf(PropTypes.string),
      url: PropTypes.string,
      buttonText: PropTypes.string,
    })
  ),
};

export default DeliveryOptions;
