import PropTypes from "prop-types";
import * as style from "./primitives/common";

const Challenges = ({ title, items, vector, imgWidth, imgHeight }) => {
    return (
        <div className="relative w-full mt-12 ">
            {vector && (
                <img
                    src={vector}
                    alt="connector"
                    className={`absolute top-[90px] 2xl:left-[120px] left-15 z-0 hidden md:block 
                        ${imgWidth || ""} ${imgHeight || ""}`}
                />
            )}
            <div
                className={`${style.challenges.item} bg-[#4284F4] w-full max-w-[394px] h-[163px] relative z-10 flex items-center justify-center `}
            >
                <h4 className="font-bold text-center text-white px-8">{title}</h4>
            </div>
            {items?.map((item, i) => (
                <div
                    key={i}
                    className={`relative w-full max-w-[370px] pl-10 sm:pl-0 ${
                        i === 0
                            ? "2xl:ml-24 sm:ml-4 sm:mt-18 mt-10"
                            : "2xl:ml-24 sm:ml-8 sm:mt-20 mt-10"
                    } z-10`}
                >
                    <div className="bg-white px-10 py-8 border border-[#CDCDCD] ">
                        <h6 className="font-bold text-lg mb-2">{item.heading}</h6>
                        <p className="text-lg">{item.text}</p>
                    </div>
                    <div className="absolute left-9 sm:left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-6 h-6 bg-[#4284F4] rounded-full"></div>
                </div>
            ))}
        </div>
    );
};

Challenges.propTypes = {
    title: PropTypes.string.isRequired,
    vector: PropTypes.string,
    imgWidth: PropTypes.string, 
    imgHeight: PropTypes.string,
    items: PropTypes.arrayOf(
        PropTypes.shape({
            heading: PropTypes.string.isRequired,
            text: PropTypes.string.isRequired,
        })
    ),
};

export default Challenges;
