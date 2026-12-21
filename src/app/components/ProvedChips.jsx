import React from "react";
import PropTypes from "prop-types";
import * as style from "./primitives/common";
import AOSWrapper from "./AOSWrapper";

const ProvedChips = ({ data, icon, iconPosition = "left" }) => {
  return (
    <AOSWrapper>
      <ul className={`${style.ProvedChips.baseWrap} px-10! 2xl:ps-[100px]!`}>
        {data.map((item, index) => (
          <li
            data-aos="fade-up"
            data-aos-delay={index * 100}
            key={`${item.title || "item"}-${index}`}
            className={style.ProvedChips.base}
          >
            {/* Title */}
            <h4
              className={`${style.ProvedChips.itemCount} sm:before:content-[counter(chip-counter)]! before:absolute before:content-none!`}
            >
              {icon && iconPosition === "left" && icon}
              {item.title}
              {icon && iconPosition === "right" && icon}
            </h4>

            {/* Description */}
          
            {Array.isArray(item.lists) && item.lists.length > 0 ? (
              <>
                {item.description && <p>{item.description}</p>}
                <ul className="list-disc pl-5 sm:pl-6 space-y-1 text-white/90 mt-1">
                  {item.lists.map((listItem, listIndex) => (
                    <li key={`${item.title}-list-${listIndex}`}>{listItem}</li>
                  ))}
                </ul>
                {item.description2 && <p>{item.description2}</p>}

              </>
            ) : (
              item.description && <p>{item.description}</p>
            )}
            {item.desc && <div className="text-2xl font-bold">{item.desc}</div>}

            {/* CHIPS */}
            {Array.isArray(item.chips) && item.chips.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {item.chips.map((chip, chipIndex) => (
                  <div key={`${item.title}-chip-${chipIndex}`} className={style.ProvedChips.itemsChips}>
                    <div className="rounded-full bg-[#282828] px-4 py-2 text-sm font-medium text-white shadow">
                      {chip}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* UL/LI LIST SUPPORT */}
            {Array.isArray(item.list) && item.list.length > 0 && (
              <ul className="mt-3 list-disc list-inside space-y-1 text-[15px] leading-relaxed">
                {item.list.map((point, pIndex) => (
                  <li key={`${item.title}-point-${pIndex}`}>{point}</li>
                ))}
              </ul>
            )}

          </li>
        ))}
      </ul>
    </AOSWrapper>
  );
};

ProvedChips.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
      description: PropTypes.string,
      lists: PropTypes.arrayOf(PropTypes.string),
      desc: PropTypes.string,
      chips: PropTypes.arrayOf(PropTypes.string),
      list: PropTypes.arrayOf(PropTypes.string), // <— NEW
    })
  ).isRequired,
  icon: PropTypes.node,
  iconPosition: PropTypes.oneOf(["left", "right"]),
};

export default ProvedChips;