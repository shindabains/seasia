import React from "react";
import PropTypes from "prop-types";
import * as style from "./primitives/common";
import AOSWrapper from "./AOSWrapper";

const Industrieschips = ({ data, icon, iconPosition = "left" }) => {
  return (
    <AOSWrapper>
      <ul className={style.Industrieschips.baseWrap}>
        {data.map((item, index) => (
          <li data-aos="fade-up"

            data-aos-delay={index * 100} key={index} className={style.Industrieschips.base}>
            <h4 className={style.Industrieschips.itemCount}>
              {icon && iconPosition === "left" && icon}
              {item.title}
              {icon && iconPosition === "right" && icon}
            </h4>

            {item.description && <p>{item.description}</p>}

            {Array.isArray(item.chips) && item.chips.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {item.chips.map((chip, chipIndex) => (
                  <div
                    key={chipIndex}
                    className={style.Industrieschips.itemsChips}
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

Industrieschips.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
      description: PropTypes.string,
      chips: PropTypes.arrayOf(PropTypes.string), 
    })
  ).isRequired,
  icon: PropTypes.node,
  iconPosition: PropTypes.oneOf(["left", "right"]),
};

export default Industrieschips;
