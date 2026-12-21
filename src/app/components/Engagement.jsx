import PropTypes from "prop-types";
import * as style from "./primitives/common";
import * as Icons from "./icons";

const Engagement = ({ title, subtitle, itemClass, items,desc }) => {
  return (
    <div className="container mx-auto px-4">
      <h2 className="sm:text-center sm:max-w-[80%] sm:mx-auto">{title}</h2>
      <p className="sm:text-center sm:max-w-[80%] sm:mx-auto">{subtitle}</p>
      <p className="sm:text-center sm:mx-auto font-bold">{desc}</p>
      <div
        className={
          "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[64px] mt-10 sm:mx-auto px-30"
        }
      >
        {items.map((item, idx) => (
          <div
            key={idx}
            className={" bg-[rgba(15,68,156,0.04)] backdrop-blur-[17.5px] p-8 py-16  shadow-sm"}
          >
            <div className="text-center sm:max-w-[70%] sm:mx-auto">
              {/* Heading */}
              <h4 className="text-xl font-bold text-gray-900">
                {item.heading}
              </h4>
              <Icons.LongArrow className="mx-auto my-6 text-gray-400" />
              {/* Sections in vertical flow */}
              {item.sections.map((section, secIdx) => (
                <div key={secIdx} className="mt-6">
                  {/* Badge */}
                  {section.badge && (
                    <div className="inline-block bg-blue-500 text-white px-4 py-2 font-semibold">
                      {section.badge}
                    </div>
                  )}

                  {/* Text */}
                  <p className="mt-3 text-gray-700">{section.text}</p>

                  {/* Arrow between, not after last */}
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

Engagement.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  itemClass: PropTypes.string,
  items: PropTypes.array.isRequired,
};

export default Engagement;
