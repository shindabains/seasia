// Keyhighlight.jsx
import PropTypes from "prop-types";
import * as style from "./primitives/common";
import * as Icons from "../components/icons";

const Keyhighlight = ({ icon: Icon, title, isTwoCards }) => {
  return (
    <div
      className={`${style.flexGridKey.item} bg-[#2D67D3] text-white flex flex-col items-center justify-center text-center p-8 ${isTwoCards ? "flex-grow" : ""
        }`}
    >
      <div className="flex-shrink-0 mb-4">
        <Icon className="w-[90px] h-[90px]" />
      </div>
      <h5 className="font-bold text-[24px] text-center ">
        {title}
      </h5>
    </div>
  );
};

Keyhighlight.propTypes = {
  icon: PropTypes.elementType.isRequired,
  title: PropTypes.string.isRequired,
  isTwoCards: PropTypes.bool,
};

export default Keyhighlight;