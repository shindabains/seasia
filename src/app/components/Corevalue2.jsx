import PropTypes from "prop-types";
import * as style from "./primitives/common";

const Corevalue2 = ({ icon: Icon, title="", isTwoCards, description, maxwidth="max-w-420px" }) => {
  return (
    <div
      className={`${style.corevalue2.item} bg-[#2D67D3] text-white ${maxwidth} flex flex-col items-start p-6 ${
        isTwoCards ? "flex-grow" : ""
      }`}
    >
      <div className="flex-shrink-0 mb-4">
        <Icon className="w-[90px] h-[90px]" />
      </div>
      <h5 className="text-lg mb-3 font-bold">{title}</h5>
      
      <p className="text-base">{description}</p>
    </div>
  );
};

Corevalue2.propTypes = {
  icon: PropTypes.elementType.isRequired,
  title: PropTypes.string,
  description: PropTypes.string.isRequired,
  isTwoCards: PropTypes.bool,
  maxwidth: PropTypes.string,
};

export default Corevalue2;