import * as style from "./primitives/common";
import PropTypes from "prop-types";


const FeatureList = ({ title, description, icon, iconPosition = "left", children }) => {
    return (
        <div className="border-b border-white mb-5 pb-5 px-10 last:border-b-0 last:mb-0 2xl:last:pb-0 last:pb-5 pt-5 pb-[30px]">
            <div className="mb-3">
                {icon && <div className="text-white text-3xl">{icon} </div>}
            </div>
            <h5 className="text-white my-5 !font-[700]">{title}</h5>
            <p className="text-white mt-3">
                {description}
            </p>
        </div>
    );
};


FeatureList.propTypes = {
    title: PropTypes.string.isRequired,
    description: PropTypes.string,
    icon: PropTypes.node,
    iconPosition: PropTypes.oneOf(["left", "right"]),
};

export default FeatureList;