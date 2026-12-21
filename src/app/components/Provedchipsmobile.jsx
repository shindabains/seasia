"use client";
import React, { useState } from "react";
import PropTypes from "prop-types";

const Provedchipsmobile = ({ data }) => {
    const [openIndex, setOpenIndex] = useState(0);

    const toggleAccordion = (index) => {
        setOpenIndex(openIndex === index ? -1 : index);
    };

    return (
        <div className="space-y-4 mt-8">
            {data.slice(0, 8).map((item, index) => {
                const isOpen = openIndex === index;
                const isLastItem = index === data.slice(0, 8).length - 1;

                return (
                    <div key={item.title || `item-${index}`} className={isLastItem ? "" : "border-b border-[#FFFFFF1A]"}>
                        <div
                            className="collapse-title font-semibold sm:font-bold text-[24px] cursor-pointer !py-0 !mb-2 !px-0 flex items-center justify-between"
                            onClick={() => toggleAccordion(index)}
                        >
                            <span className="text-lg  sm:text-[24px]">{item.title}</span>
                            <svg
                                aria-hidden="true"
                                className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : 'rotate-0'
                                    }`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 9l-7 7-7-7"
                                />
                            </svg>
                        </div>

                        <div
                            className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
                                }`}
                        >
                            <div className="pb-4 px-4">
                                <p className="mb-3 ">{item.description}</p>
                                {Array.isArray(item.chips) && item.chips.length > 0 && (
                                    <div className="flex flex-wrap gap-2 mt-3">
                                        {item.chips.map((chip, chipIndex) => (
                                            <div
                                                key={`${item.title}-chip-${chipIndex}`}
                                                className="rounded-full bg-[#282828] px-4 py-2 text-sm font-medium text-white shadow"
                                            >
                                                {chip}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

Provedchipsmobile.propTypes = {
    data: PropTypes.arrayOf(
        PropTypes.shape({
            title: PropTypes.string.isRequired,
            description: PropTypes.string,
            chips: PropTypes.arrayOf(PropTypes.string),
        })
    ).isRequired,
};

export default Provedchipsmobile;
