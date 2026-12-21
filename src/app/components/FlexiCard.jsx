import React from "react";
import PropTypes from "prop-types";

const FlexiCard = ({
  title,
  description,
  icon,
  iconPosition = "left",
  options = [],
  children,
  titleClassName = "",
}) => {
  return (
    <div className="flex flex-col gap-2 sm:gap-3 p-3 sm:p-0">
      
      {/* ICON */}
      <div
        className={`flex items-center mb-2 gap-2 sm:gap-3 min-h-[60px] max-h-[60px] ${
          iconPosition === "right" ? "flex-row-reverse" : "flex-row"
        }`}
      >
        {icon && <div className="text-3xl">{icon}</div>}
      </div>

      {/* TITLE */}
      {title && <h5 className={`!font-semibold text-lg ${titleClassName}`.trim()}>{title}</h5>}

      {/* DESCRIPTION */}
      {description && <p className="text-dark">{description}</p>}

      {/* BULLET LIST */}
      {options.length > 0 && (
        <ul className="list-disc pl-5 text-white text-sm space-y-1">
          {options.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      )}

      {/* EXTRA CHILD COMPONENTS */}
      {children}
    </div>
  );
};

FlexiCard.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string,
  icon: PropTypes.node,
  iconPosition: PropTypes.oneOf(["left", "right"]),
  options: PropTypes.arrayOf(PropTypes.string), // <--- NEW
  children: PropTypes.node,
  titleClassName: PropTypes.string,
};

export default FlexiCard;
