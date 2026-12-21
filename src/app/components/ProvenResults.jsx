import React from "react";
import PropTypes from "prop-types";
import * as Icons from "./icons";
import Link from "next/link";

const ProvenResults = ({ title, linkText, linkHref, caseStudies, desc }) => {
  const ListPoints = ({ points }) => (
    <ul className="mt-3 space-y-2">
      {points.map((point, idx) => (
        <li key={idx} className="text-[16px]">
          {point}
        </li>
      ))}
    </ul>
  );

  // Dynamically determine grid columns based on number of case studies
  const getGridColumns = () => {
    const count = caseStudies.length;
    if (count === 1) return "grid-cols-1";
    if (count === 2) return "grid-cols-1 md:grid-cols-2";
    if (count === 3) return "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";
    if (count === 4) return "grid-cols-1 md:grid-cols-2 lg:grid-cols-4";
     if (count === 5) return "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";
    return "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";
  };

  return (
    <div className="container mx-auto px-4 sm:px-0">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-6">
        <div className="flex-1">
          <h2 className="!leading-tight font-bold mb-2 text-gray-900">
            {title}
          </h2>
          {desc && (
            <p className="text-gray-600 !text-[16px] mt-4 max-w-2xl">
              {desc}
            </p>
          )}
        </div>

        {linkHref && linkText && (
          <Link
            href="/case-study"
            className="btn btn-lg bg-white btn-outline text-[#2C2C2C]"
          >
            View More
            <Icons.BtnArrowBlue className="ms-2 [&_path]:fill-[#337BFF]" />
          </Link>
        )}
      </div>

      {/* Dynamic Grid of Cards */}
      <div className={`grid ${getGridColumns()} gap-6 lg:gap-8`}>
        {caseStudies.map((study, index) => {
          const Icon = study.icon;

          return (
            <div
              key={index}
              className="bg-white shadow-md hover:shadow-xl transition-shadow duration-300 p-6 sm:px-8 sm:py-15"
            >
              {/* Icon */}
              {Icon && (
                <div className="mb-4">
                  <Icon className="w-10 h-10 [&_path]:fill-[#337BFF]" />
                </div>
              )}

              {/* Title */}
              <h5 className="!font-bold mb-4">
                {study.title}
              </h5>

              <ListPoints points={study.points} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

ProvenResults.propTypes = {
  title: PropTypes.string.isRequired,
  desc: PropTypes.string,
  linkText: PropTypes.string,
  linkHref: PropTypes.string,
  caseStudies: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
      icon: PropTypes.elementType, // 👈 added
      points: PropTypes.arrayOf(PropTypes.string).isRequired,
    })
  ).isRequired,
};

export default ProvenResults;
