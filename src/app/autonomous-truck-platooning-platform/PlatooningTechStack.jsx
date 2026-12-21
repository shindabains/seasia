"use client";

import { useState } from "react";
import { techStackData } from "./atppTechStack";

function TechColumn({ group, showDivider, centered }) {
  return (
    <div
      className={`flex flex-col gap-3 px-4 sm:px-6 min-w-0 ${
        centered ? "items-center" : "flex-1 items-start"
      } ${showDivider ? "md:border-r md:border-gray-300" : ""}`}
    >
      <h5
        className={`!font-[700] !text-[16px] xl:!text-[18px] !leading-tight text-black w-full min-h-[40px] ${
          centered ? "text-center" : "text-left"
        }`}
      >
        {group.category}
      </h5>
      <div className={`flex flex-col gap-2 w-full ${centered ? "items-center" : "items-start"}`}>
        {group.items.map((item) => (
          <div
            key={item.name}
            className="bg-white rounded-full shadow-sm border border-gray-100 flex items-center gap-2 px-4 py-3 w-fit max-w-full"
          >
            {item.icon ? (
              <img src={item.icon} alt="" className="h-5 w-auto shrink-0" />
            ) : null}
            <span className="min-w-0 text-left text-black text-sm font-medium leading-snug">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PlatooningTechStack() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? techStackData : techStackData.slice(0, 4);
  const rows =
    showAll && techStackData.length > 4
      ? [visible.slice(0, 4), visible.slice(4)]
      : [visible];

  return (
    <section className="2xl:py-20 md:py-12 py-10 md:px-10 px-5 bg-[url('/images/technologyWrapper.webp')] bg-no-repeat bg-cover">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-3">Our Tech Stack</h2>
        <div className="w-full 2xl:px-10 px-2 sm:px-5 2xl:py-8 py-5 flex flex-col gap-12">
          {rows.map((row, rowIndex) => (
            <div
              key={row.map((group) => group.category).join("-")}
              className={`flex w-full items-stretch flex-col md:flex-row ${
                row.length === 1 ? "md:justify-center" : ""
              }`}
            >
              {row.map((group, index) => (
                <TechColumn
                  key={group.category}
                  group={group}
                  centered={row.length === 1}
                  showDivider={index < row.length - 1 && rowIndex === 0}
                />
              ))}
            </div>
          ))}
        </div>
        {techStackData.length > 4 ? (
          <button
            type="button"
            onClick={() => setShowAll((open) => !open)}
            className="btn bg-primary text-white mt-4"
          >
            {showAll ? "View Less" : "View More"}
          </button>
        ) : null}
      </div>
    </section>
  );
}
