import React from "react";
import PropTypes from "prop-types";
import * as style from "./primitives/common";
import AOSWrapper from "./AOSWrapper";

const Bulleted = ({ data, iconPosition = "left" }) => {
    return (
        <AOSWrapper>
            <ul className={style.Bulleted.baseWrap}>
                {data.map((item, index) => (
                    <li
                        data-aos="fade-up"
                        data-aos-delay={index * 100}
                        key={index}
                        className={style.Bulleted.base}
                    >
                        <h4 className={style.Bulleted.itemCount}>{item.title}</h4>

                        {/* Check if description is a string and render a p tag */}
                        {typeof item.description === "string" && (
                            <p>{item.description}</p>
                        )}

                        {/* Check if description is an array and render a bulleted list */}
                        {Array.isArray(item.description) && (
                            <ul className="list-disc pl-5 text-[18px]">
                                {item.description.map((desc, i) => (
                                    <li key={i}>
                                        <strong>{desc.liHeading}</strong> {desc.point}
                                    </li>
                                ))}
                            </ul>
                        )}


                        {Array.isArray(item.chips) && item.chips.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                                {item.chips.map((chip, chipIndex) => (
                                    <div
                                        key={chipIndex}
                                        className={style.Bulleted.itemsChips}
                                    >
                                        {chip}
                                    </div>
                                ))}
                            </div>
                        )}
                    </li>
                ))}
            </ul>
        </AOSWrapper>
    );
};

// Update propTypes to allow 'description' to be a string OR an array of strings
Bulleted.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
      description: PropTypes.oneOfType([
        PropTypes.string,
        PropTypes.arrayOf(
          PropTypes.oneOfType([
            PropTypes.string,
            PropTypes.shape({
              liHeading: PropTypes.string,
              point: PropTypes.string,
            })
          ])
        ),
      ]),
      chips: PropTypes.arrayOf(PropTypes.string),
    })
  ).isRequired,
};


export default Bulleted;