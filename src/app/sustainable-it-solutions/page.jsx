import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import * as Icon from "../data/icons";
import Link from "next/link";
import Image from "next/image";
import Bulletsection from "../components/Bulletsection";
import TrustedExcellence from "../components/TrustedExcellence";
import InnerBanner from "../components/InnerBanner";
import FlexiCard from "../components/FlexiCard";
import FAQAccordion from "../components/FAQAccordion";
import ProvenResults from "../components/ProvenResults";
import HomePortfolioSection from "../components/HomePortfolioSection";
import InsightsResources from "../components/InsightsResources";
import WhatTheySay from "../components/WhatTheySay";
import Process from "../components/Process";
import Engagement from "../components/Engagement";
import SustainabilityImpact from "../components/SustainabilityImpact";
import {
    caseStudiesData,
    stepsData,
    needsData,
    offerings,
    faqs,healthcareData,
} from "../data/sustainable-it-solutions"
// export const metadata = {
//     title: "Sustainable IT Solutions | Green & Scalable Tech by Seasia",
//     description: "Seasia offers sustainable IT solutions that reduce carbon footprint and boost efficiency. Build scalable, eco-friendly tech for a smarter, greener future.",
// };

export default function aiCognitiveTechnologies() {
    return (
        <main>
            <section className={style.bannerBack.base}>
                <div className="container mx-auto h-full flex items-center">
                    <InnerBanner
                        highlight=""
                        title={
                            <>Sustainable Solutions <br />that
                                <span className="text-primary mx-3">Drive Business <br></br> Growth</span>
                            </>
                        }
                        description="Empower your business to reduce its carbon footprint, lower operational costs, and pave the way for a greener tomorrow across every industry and scope of emissions through sustainable development."
                        buttonText="Talk to an Expert"
                        buttonIcon={<Icons.BtnArrowBlue />}
                        redirectTo="/contact"
                    />
                </div>
            </section>

            <section
                className="container mx-auto backdrop-blur-lg bg-white/10 py-16"
                style={{ backdropFilter: "blur(17.5px" }}
            >
                <h2 className="sm:text-center mt-8 px-3 2xl:p-0">
                    We Offer Comprehensive Solutions for Sustainable Development
                </h2>
                <p className="sm:text-center  px-3 2xl:p-0">Our comprehensive range of sustainability solutions is inclusive of: </p>
                <div
                    className={`${style.grid.base} items-start mt-10 offerings-custom 2xl:px-16`}
                    style={{ gap: "0" }}
                >
                    {offerings.map((offering, index) => {
                        const IconComponent = Icons[offering.iconName];
                        return (
                            <div
                                className={`${style.grid.span(4)} items`}
                                key={offering.id}
                            >
                                <FlexiCard
                                    title={offering.title}
                                    description={offering.description}
                                    icon={<IconComponent />}
                                    iconPosition="left"
                                >

                                </FlexiCard>
                            </div>
                        );
                    })}
                </div>
            </section>
            <section>
                <SustainabilityImpact />
            </section>

            <div className={style.spacer.base}></div>
            <section className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
                <div className="container mx-auto">
                    <div className=" backdrop-blur-lg shadow-2xl bg-black/10 px-3 2xl:p-20">
                        <h3 className="text-center text-white">
                            Investing in Sustainability Initiatives is the Way Forward
                        </h3>
                        <p className="text-center text-white  sm:mx-auto mt-2 sm:mt-4" >Remember, your environmental footprint is a reflection of your brand’s commitment to a healthier planet.</p>
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    description={
                                        <>
                                            Intelligent monitoring and energy-saving strategies contribute to fleet sustainability by decreasing reliance on fossil fuels.
                                        </>
                                    }
                                    icon={<Icons.Carbon6 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    description={
                                        <>
                                            Sustainable measures often go hand-in-hand with process optimizations that cut overhead.
                                        </>
                                    }
                                    icon={<Icons.Carbon7 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    description={
                                        "Get a 360° view of your carbon footprint, enabling data-backed decisions."
                                    }
                                    icon={<Icons.Carbon8 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item`}>
                                <FlexiCard
                                    description={
                                        "Seamlessly adopt and scale renewable energy solutions across your facilities."
                                    }
                                    icon={<Icons.Carbon9 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item`}>
                                <FlexiCard
                                    description={
                                        "Achieve your short- and long-term emission reduction goals more efficiently."
                                    }
                                    icon={<Icons.Carbon10 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item`}>
                                <FlexiCard
                                    description={
                                        "Stand out in your industry as an eco-conscious and forward-thinking organization."
                                    }
                                    icon={<Icons.Carbon11 />}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            <section className="  bg-fixed py-20">
                  <h2 className="text-center">Pioneering a Greener Future with Holistic Carbon Accounting </h2>
                <ProvenResults 
                    title=" "
                    caseStudies={caseStudiesData}
                />

               
            </section>
            <section className="bg-[url('/images/gradient.webp')] ">
                    <Bulletsection {...healthcareData} />;
                  </section>
              <HomePortfolioSection />
           
            

            <div className={style.spacer.base}></div>
            <section className="cotainer mx-auto ">
                <WhatTheySay />
            </section>
            <section className="container mx-auto ">
                <InsightsResources />
            </section>

            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover   py-20 px-3 2xl:px-0">
                <div className="container mx-auto">
                    <h2 className="text-center">Frequently asked questions</h2>
                    <FAQAccordion faqs={faqs} accordionName="my-accordion-3" />
                </div>
                {/* <div className="text-center mt-24">
                    <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                        Contact Experts
                        <Icons.BtnArrowBlue className={"ms-2"} />
                    </Link>
                </div> */}
            </section>
            {/* <section className=" bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
                <div className="container mx-auto text-center">
                    <h2 className="sm:max-w-[90%] sm:mx-auto">
                        Ready to Make Your Systems
                        <span className="text-primary">
                            {" "}
                            Future-Ready?
                        </span>

                    </h2>
                    <p className="mt-5 mb-5 w-full sm:w-[60%] mx-auto">
                        Let’s keep your applications running smooth, secure, and scalable with expert-led support every step of the way. Get expert advice tailored to your infrastructure, apps, and goals.
                    </p>
                    <div className="text-center mt-12">
                        <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>

                            Speak to a Maintenance Specialist
                            <Icons.BtnArrowBlue className={"ms-2"} />
                        </Link>
                    </div>
                </div>
            </section> */}

        </main>
    );
}