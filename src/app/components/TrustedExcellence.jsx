import * as style from "./primitives/common";
import PropTypes from "prop-types";
import AOSWrapper from "./AOSWrapper";
export const TrustedExcellence = ({ title, items = [] }) => {
    const hasTitle = Boolean(title);
    const leftColSpan = hasTitle ? style.grid.span(3) : "";
    const rightColSpan = hasTitle ? style.grid.span(9) : style.grid.span(12);

    return (
        <AOSWrapper>
            <section data-aos="fade-up"
                className={`${style.grid.base} ${style.TrustedExcellence.base} 2xl:-mt-20 -mt-8 items-center`}
            >
                {hasTitle && (
                    <div className={`${leftColSpan} justify-between sm:pl-10`}>
                        <h2 className={"!font-[700] xl:text-center text-left  mb-4 xl:mb-0"}>{title}</h2>
                    </div>
                )}

                <div className={rightColSpan}>
                    <div className="flex flex-wrap flex-col  xl:flex-row xl:gap-y-0">
                        {items.map((item, index) => (
                            <h5 key={index} className={`${style.TrustedExcellence.items} py-2 xl:py-5 text-left sm:text-center`} >
                                {item}
                            </h5>
                        ))}
                    </div>
                </div>
            </section>
        </AOSWrapper>
    );
};

TrustedExcellence.propTypes = {
    title: PropTypes.string,
    items: PropTypes.arrayOf(PropTypes.string),
};

export default TrustedExcellence;



// // With title
// <TrustedExcellence
//   title="Trusted Excellence"
//   items={[
//     "200+ AI Projects Delivered",
//     "Trusted by Global Leaders",
//     "ISO 27001",
//     "CMMI Level 5"
//   ]}
// />

// // Without title
// <TrustedExcellence
//   items={[
//     "200+ AI Projects Delivered",
//     "Trusted by Global Leaders",
//     "ISO 27001",
//     "CMMI Level 5"
//   ]}
// />
