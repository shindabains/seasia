"use client";

import Link from "next/link";
import * as Icons from "../../icons.jsx";
import { motion } from "framer-motion";

const Proprietary2 = ({ sectionTitle, offerings1 }) => {
  // Check if only one card exists
  const isSingleOffering = offerings1?.length === 1;

  // Container layout based on data
  const cardContainerClasses = isSingleOffering
    ? "lg:w-2/3 flex justify-center"
    : "lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6";

  // Width control for single card
  const singleCardClasses = isSingleOffering
    ? "md:max-w-md lg:max-w-lg w-full"
    : "";

  return (
    <section>
      <div className="container mx-auto py-16 my-[80px] relative flex flex-col lg:flex-row items-start gap-12">
        
        {/* Left: Title */}
        <div className="lg:w-1/3 px-4">
          <img
            className="h-[82px] w-[82px]"
            src="/images/pentool.png"
            alt="Pentool"
          />
          <h2 className="text-3xl font-bold mb-4">{sectionTitle}</h2>
        </div>

        {/* Right: Cards */}
        <div className={cardContainerClasses}>
          {offerings1?.map((offering) => {
            const IconComponent = Icons[offering.iconName];

            return (
              <Link
                key={offering.id}
                href={offering.href || "#"}
                className="block focus:outline-none focus:ring-2 focus:ring-[#4284F4]"
              >
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                  className={`cursor-pointer flex flex-col justify-between 
                    bg-white shadow-md border border-gray-200 
                    transition-all duration-300 
                    hover:bg-[#4284F4] hover:text-white
                    p-6 sm:p-8 lg:p-10
                    min-h-[260px] sm:min-h-[280px] lg:min-h-[300px]
                    ${singleCardClasses}
                    ${isSingleOffering ? "" : "md:col-span-1"}
                  `}
                >
                  <div className="flex justify-between items-start h-full">
                    <div className="max-w-[80%] mt-20">
                      <h4 className="font-semibold text-lg">
                        {offering.title}
                      </h4>
                      <p className="mt-2 leading-relaxed">
                        {offering.description}
                      </p>
                    </div>

                    {IconComponent && (
                      <div className="ml-4 text-2xl sm:text-3xl">
                        <IconComponent />
                      </div>
                    )}
                  </div>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Proprietary2;
