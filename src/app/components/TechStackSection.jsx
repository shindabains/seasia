"use client";
import { useState } from "react";

const TechStackSection = ({
  title = "Tech Stack We Utilized",
  techStackData = [],
  titleDescription = "",
  fiveColumnExpanded = false,
  expandLabel = "View All",
  collapseLabel = "View Less",
  remainingInOneRow = false,
  expanded = false,
  fixedColumns = 0,
}) => {
  const [showAll, setShowAll] = useState(expanded);
  const visibleData = showAll ? techStackData : techStackData.slice(0, 4);
  const showToggle = !expanded && techStackData.length > 4;

  const chunkIntoRows = (data, size = 4) => {
    const rows = [];
    for (let i = 0; i < data.length; i += size) {
      rows.push(data.slice(i, i + size));
    }
    return rows;
  };

  const renderSolarCategory = (group, colIndex, row, rowIndex, globalIndex, showDivider = true, fillRow = false) => (
    <div
      key={`${group.category}-${rowIndex}-${colIndex}`}
      className={`${fillRow ? "flex-1" : "w-full md:w-1/4 md:max-w-[25%]"} flex flex-col items-start gap-3 px-4 sm:px-6 min-w-0 self-stretch
        ${showDivider && colIndex < row.length - 1 ? "border-r border-gray-300" : ""}`}
      {...(globalIndex < 4
        ? { "data-aos": "fade-up", "data-aos-delay": 200 + globalIndex * 100 }
        : {})}
    >
      <h5
        className={`font-bold! text-black text-lg w-full text-left
          ${group.category ? "min-h-[40px]" : "min-h-0"}`}
      >
        {group.category}
      </h5>

      <div
        className={
          group.layout === "grid"
            ? "grid grid-cols-2 gap-2 w-full items-start"
            : "flex flex-col gap-2 w-full items-start"
        }
      >
        {group.items.map((item, j) => (
          <div
            key={j}
            className="bg-white rounded-full shadow-sm border border-gray-100
              flex items-center 2xl:gap-2 gap-1 2xl:px-6 px-3 py-3 w-fit max-w-full"
          >
            {item.icon && (
              <img src={item.icon} alt={item.name} className="h-5 w-auto shrink-0" />
            )}
            <span className="text-left text-black 2xl:text-sm text-xs font-medium">
              {item.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );

  if (fiveColumnExpanded) {
    const rows =
      remainingInOneRow && showAll && visibleData.length > 4
        ? [visibleData.slice(0, 4), visibleData.slice(4)]
        : chunkIntoRows(visibleData, 4);

    return (
      <section
        className="2xl:py-20 md:py-12 py-10 md:px-10 px-5 bg-[url('/images/technologyWrapper.webp')] bg-no-repeat bg-cover"
        data-aos="fade-up"
      >
        <div className="container mx-auto text-center">
          <h2
            className="text-3xl sm:text-4xl font-bold mb-3"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            {title}
          </h2>

          {titleDescription && (
            <p className="text-lg xl:max-w-5xl md:max-w-2xl text-center mx-auto mb-12">
              {titleDescription}
            </p>
          )}

          <div className="w-full 2xl:px-10 px-2 sm:px-5 2xl:py-8 py-5">
            {/* Desktop: 4 columns per row; last partial row centered */}
            <div className="hidden md:flex flex-col gap-12 w-full overflow-visible">
              {rows.map((row, rowIndex) => (
                <div
                  key={rowIndex}
                  className={`flex w-full items-stretch overflow-visible ${
                    row.length < 4 ? "justify-center" : ""
                  }`}
                >
                  {row.map((group, colIndex) =>
                    renderSolarCategory(
                      group,
                      colIndex,
                      row,
                      rowIndex,
                      rowIndex === 0 ? colIndex : 4 + colIndex,
                      true,
                      remainingInOneRow && rowIndex > 0
                    )
                  )}
                </div>
              ))}
            </div>

            {/* Mobile: 2 columns */}
            <div className="md:hidden grid grid-cols-2 gap-y-8 w-full">
              {visibleData.map((group, i) => {
                const rowStart = Math.floor(i / 2) * 2;
                const rowItems = visibleData.slice(rowStart, rowStart + 2);
                const colIndex = i - rowStart;
                return renderSolarCategory(
                  group,
                  colIndex,
                  rowItems,
                  Math.floor(i / 2),
                  i,
                  true
                );
              })}
            </div>

            {showToggle && (
              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAll(!showAll)}
                  className="px-6 py-2 bg-blue-500 text-white rounded-full cursor-pointer font-medium hover:bg-blue-600 transition"
                >
                  {showAll ? collapseLabel : expandLabel}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      className="2xl:py-20 md:py-12 py-10 md:px-10 px-5 bg-[url('/images/technologyWrapper.webp')] bg-no-repeat bg-cover"
      data-aos="fade-up"
    >
      <div className="container mx-auto text-center">
        <h2
          className="text-3xl sm:text-4xl font-bold mb-3"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {title}
        </h2>

        <p
          className={`text-lg xl:max-w-5xl md:max-w-2xl text-center mx-auto 
          ${titleDescription ? "mb-12" : "mb-0"}`}
        >
          {titleDescription}
        </p>

        {/* Desktop Layout */}
        <div className="hidden lg:flex flex-col w-full 2xl:px-10 px-5 2xl:py-8 2xl:pb-0 py-5">
          <div
            className={`flex w-full flex-wrap transition-all duration-300
              ${fixedColumns ? "justify-start gap-y-12" : ""}
              ${
                !fixedColumns && visibleData.length === 1
                  ? "justify-center"
                  : !fixedColumns
                    ? "justify-between"
                    : ""
              }`}
          >
            {visibleData.map((group, i) => (
              <div
                key={i}
                className={`flex flex-col items-start gap-3 px-4 relative min-w-0 ${
                  fixedColumns
                    ? "w-1/4 max-w-[25%] shrink-0"
                    : "flex-1"
                }`}
                {...(fixedColumns
                  ? {}
                  : {
                      "data-aos": "fade-up",
                      "data-aos-delay": 200 + i * 100,
                    })}
              >
                <h5
                  className={`font-bold text-black text-lg 
                    ${group.category ? "min-h-[40px]" : "min-h-0"}   
                    ${
                      visibleData.length === 1
                        ? "w-full text-center"
                        : "w-auto text-left"
                    }`}
                >
                  {group.category}
                </h5>

                <div
                  className={`flex flex-wrap gap-2 
                    ${techStackData.length === 1 ? "w-full justify-center" : ""}`}
                >
                  {group.items.map((item, j) => (
                    <div
                      key={j}
                      className="bg-white rounded-full shadow-sm
                        flex items-center 2xl:gap-2 gap-1 2xl:px-6 px-3 py-3 w-fit"
                    >
                      {item.icon && (
                        <img src={item.icon} alt={item.name} className="h-5 w-auto" />
                      )}
                      <span className="text-left text-black 2xl:text-sm text-xs font-medium">
                        {item.name}
                      </span>
                    </div>
                  ))}
                </div>

                {i !== visibleData.length - 1 &&
                  !(fixedColumns && (i + 1) % fixedColumns === 0) && (
                  <div className="absolute right-0 top-0 h-full w-px bg-gray-300" />
                )}
              </div>
            ))}
          </div>

          {showToggle && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAll(!showAll)}
                className="px-6 py-2 bg-blue-500 text-white rounded-full cursor-pointer font-medium hover:bg-blue-600 transition"
              >
                {showAll ? collapseLabel : expandLabel}
              </button>
            </div>
          )}
        </div>

        {/* Mobile Layout */}
        <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-10 px-4 py-6">
          {techStackData.map((group, i) => (
            <div key={i} className="flex flex-col gap-4">
              <h4 className="text-lg font-semibold text-black">
                {group.category}
              </h4>

              <div
                className={`grid gap-3 ${
                  group.items.length > 1
                    ? "sm:grid-cols-2 grid-cols-1"
                    : "grid-cols-1"
                }`}
              >
                {group.items.map((item, j) => (
                  <div
                    key={j}
                    className="bg-white rounded-full shadow-sm border border-gray-200 
                      flex items-center gap-2 px-5 py-3 lg:w-full w-fit"
                  >
                    {item.icon && (
                      <img src={item.icon} alt={item.name} className="h-7 w-8" />
                    )}
                    <span className="text-left text-black text-sm font-medium">
                      {item.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;
