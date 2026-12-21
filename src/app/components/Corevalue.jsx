import PropTypes from "prop-types";
import * as style from "./primitives/common";

const Corevalue = ({ icon: Icon, title, isTwoCards, description }) => {
  const isList = Array.isArray(description);

  return (
    <div
      className={`${style.corevalue.item} bg-[#2D67D3] text-white flex flex-col items-start p-10 ${
        isTwoCards ? "grow" : ""
      }`}
    >
      <div className="shrink-0 mb-4">
        <Icon className="w-[90px] h-[90px]" />
      </div>
      <h5 className="font-bold text-[24px] mb-2">{title}</h5>

      {/* Conditional Rendering for Paragraph or Bulleted List */}
      {isList ? (
        <ul className="list-disc pl-5 text-base space-y-1">
          {description.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      ) : (
        <p className="text-base">{description}</p>
      )}
    </div>
  );
};

Corevalue.propTypes = {
  icon: PropTypes.elementType.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.arrayOf(PropTypes.string),
  ]).isRequired,
  isTwoCards: PropTypes.bool,
};

export default Corevalue;