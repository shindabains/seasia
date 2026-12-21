import PropTypes from "prop-types";
import * as Icons from "./icons";

const EveryNeed = ({
  title,
  title1,
  subtitle,
  desc,
  items,
  lgCols = 4, // default lg columns
}) => {
  return (
    <div className="container mx-auto px-4">
      {/* Headings */}
      <h2 className="!text-[32px] !leading-tight lg:!text-[52px] text-center sm:max-w-[90%] sm:mx-auto">
        {title}
      </h2>

      {title1 && (
        <h2 className="sm:text-center sm:mx-auto mt-2">{title1}</h2>
      )}

      {subtitle && (
        <p className="sm:text-center sm:max-w-[80%] sm:mx-auto mt-3">
          {subtitle}
        </p>
      )}

      {desc && (
        <p className="sm:text-center sm:mx-auto font-bold mt-2">{desc}</p>
      )}

      {/* Grid */}
      <div
        className={`grid grid-cols-1 md:grid-cols-2 gap-[30px] mt-5 sm:mt-10 sm:mx-auto mb-10 ${
          lgCols === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"
        }`}
      >
        {items.map((item, idx) => (
          <div
            key={idx}
            className="bg-[rgba(15,68,156,0.04)] backdrop-blur-[17.5px] p-10 py-16 shadow-sm"
          >
            <div className="text-center sm:max-w-full sm:mx-auto">
              {/* Card Heading */}
              <h4 className="text-xl font-bold text-gray-900 min-h-[36px]">
                {item.heading}
              </h4>

              <Icons.LongArrow className="mx-auto my-6 text-gray-400" />

              {/* Sections */}
              {item.sections?.map((section, secIdx) => (
                <div key={secIdx} className="mt-6">
                  {section.badge && (
                    <div className="inline-block bg-blue-500 text-white px-4 py-2 font-semibold">
                      {section.badge}
                    </div>
                  )}

                  {section.text && (
                    <p className="mt-3 text-gray-700 sm:max-w-[80%] mx-auto min-h-[40px] whitespace-pre-line">
                      {section.text}
                    </p>
                  )}

                  {secIdx < item.sections.length - 1 && (
                    <Icons.LongArrow className="mx-auto my-6 text-gray-400" />
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

EveryNeed.propTypes = {
  title: PropTypes.string.isRequired,
  title1: PropTypes.string,
  subtitle: PropTypes.string,
  desc: PropTypes.string,
  items: PropTypes.arrayOf(
    PropTypes.shape({
      heading: PropTypes.string,
      sections: PropTypes.arrayOf(
        PropTypes.shape({
          badge: PropTypes.string,
          text: PropTypes.string,
        })
      ),
    })
  ).isRequired,
  lgCols: PropTypes.number,
};

export default EveryNeed;
