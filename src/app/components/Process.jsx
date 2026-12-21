import React from "react";
import PropTypes from "prop-types";

const ProcessStep = ({
  icon: Icon,
  title,
  description,
  listItems,
  widthClass,
  aosDelay,
}) => (
  <li
    className={`${widthClass} border border-[#CDCDCD] bg-[rgba(255,255,255,0.40)] backdrop-blur-[17.5px] px-[30px] py-[50px] relative process-counter-item transition-shadow duration-300 hover:shadow-xl active:shadow-light-xl`}
    tabIndex={0}
    data-aos="fade-down"
    data-aos-delay={aosDelay}
    data-aos-duration="800"
  >
    {Icon && <Icon />}
    <h5 className="!font-bold my-3">{title}</h5>
    <p>{description}</p>

    {/* Optional UL list rendering */}
    {listItems && listItems.length > 0 && (
      <ul className="list-disc pl-5 mt-3 space-y-1">
        {listItems.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    )}
  </li>
);

ProcessStep.propTypes = {
  icon: PropTypes.elementType.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  listItems: PropTypes.arrayOf(PropTypes.string),
  widthClass: PropTypes.string.isRequired,
  aosDelay: PropTypes.number,
};

const Process = ({ title, subtitle, sub, steps }) => {
  return (
    <div className="container mx-auto px-3 2xl:px-0">
      <h2 className="sm:text-center">{title}</h2>
      <p className="sm:text-center sm:max-w-4xl mx-auto">{subtitle}</p>
      <p className="sm:text-center sm:max-w-7xl mx-auto">{sub}</p>
      <ul className="flex flex-wrap justify-center gap-[30px] mt-8 process-counter-wrap">
        {steps.map((step, idx) => (
          <ProcessStep
            key={idx}
            icon={step.icon}
            title={step.title}
            description={step.description}
            listItems={step.listItems}
            widthClass={
              steps.length < 4
                ? "w-full xl:w-[calc(33.333%-30px)]"
                : "w-full xl:w-[calc(33.333%-30px)]"
            }
            aosDelay={idx * 500}
          />
        ))}
      </ul>
    </div>
  );
};

Process.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  sub: PropTypes.string,
  steps: PropTypes.arrayOf(
    PropTypes.shape({
      icon: PropTypes.elementType.isRequired,
      title: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
      listItems: PropTypes.arrayOf(PropTypes.string),
    })
  ).isRequired,
};

export default Process;
