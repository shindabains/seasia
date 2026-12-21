import React from "react";
import PropTypes from "prop-types";
import * as Icons from "./icons";
import Link from "next/link";

const Provenbullets = ({ title, linkText, linkHref, caseStudies, desc, head }) => {
  const ListPoints = ({ points, center = false }) => (
    <ul className={`mt-3 list-disc list-outside pl-5  space-y-2`}>
      {points.map((point, idx) => (
        <li key={idx} className="text-sm">
          <div>
            <strong className="font-semibold text-gray-900">{point.liHeading}</strong> {point.point}
          </div>
        </li>
      ))}
    </ul>
  );

  // Dynamically determine grid columns based on number of case studies
  const getGridColumns = () => {
    const count = caseStudies.length;
    if (count === 1) return 'grid-cols-1';
    if (count === 2) return 'grid-cols-1 md:grid-cols-2';
    if (count === 3) return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';
    if (count === 4) return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4';
    // For 5+ items, max 4 columns
    return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4';
  };

  return (
    <div className="container mx-auto  px-4 xl:px-0">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-6">
        <div className="flex-1">
          <h2 className="!text-3xl md:!text-4xl font-bold !leading-tight xl:!leading-normal mb-2 text-gray-900">{title}</h2>
          {head && <h3 className="text-2xl md:text-3xl font-semibold mb-3 text-gray-800">{head}</h3>}
          {desc && <p className="text-gray-600 mt-4 max-w-2xl">{desc}</p>}
        </div>
        {linkHref && linkText && (
          <Link className="btn btn-lg bg-white  btn-outline text-[#2C2C2C] " href={"/case-study"}>
              {" "}
              View More
              <Icons.BtnArrowBlue className={"ms-2 [&_path]:fill-[#337BFF]"} />
            </Link>
        )}
      </div>

      {/* Dynamic Grid of Cards */}
      <div className={`grid ${getGridColumns()} gap-6 lg:gap-8`}>
        {caseStudies.map((study, index) => (
          <div
            key={index}
            className="bg-white  shadow-md hover:shadow-xl transition-shadow duration-300 p-6 sm:px-8 sm:py-10"
          >
            <h5 className=" !font-extrabold mb-4 ">
              {study.title}
            </h5>
            <ListPoints points={study.points} center={false} />
          </div>
        ))}
      </div>
    </div>
  );
};

Provenbullets.propTypes = {
  title: PropTypes.string.isRequired,
  head: PropTypes.string,
  desc: PropTypes.string,
  linkText: PropTypes.string,
  linkHref: PropTypes.string,
  caseStudies: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
      points: PropTypes.arrayOf(
        PropTypes.shape({
          liHeading: PropTypes.string.isRequired,
          point: PropTypes.string.isRequired,
        })
      ).isRequired,
    })
  ).isRequired,
};

export default Provenbullets;