import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import Link from "next/link";
import WhatTheySay from "../components/WhatTheySay";
import InnerBanner from "../components/InnerBanner";
import FlexiCard from "../components/FlexiCard";
import TrustedExcellence from "../components/TrustedExcellence";
import FAQAccordion from "../components/FAQAccordion";
import ProvedChips from "../components/ProvedChips";
import ProvenResults from "../components/ProvenResults";
import HomePortfolioSection from "../components/HomePortfolioSection";
import Process from '../components/Process';
import Proprietary2 from "../components/index/Proprietary2";
import InsightsResources from "../components/InsightsResources";
// 37
// export const metadata = {
//     title: "AI-Powered Testing Solutions | AI Quality Assurance - Seasia",
//     description: "Seasia offers AI-Powered Testing Solutions and AI Quality Assurance to ensure speed, accuracy, and reliability with smart automation and defect prediction.",
// };

import {
    chipsData,
    caseStudiesData,
    stepsData,
    offerings,
    faqs,
    offerings1,
} from "../data/ai-software-testing-services"

export default function ArtificialIntelligenceConsulting() {
    return (
        <main>

            <section className={style.bannerBack.base}>
                <div className="container mx-auto h-full flex items-center">
                    <InnerBanner
                        highlight=""
                        title={
                            <>
                                Accelerate QA Efficiency with
                                <span className="text-primary mx-3">AI-Powered Testing<br></br> Solutions </span>
                            </>
                        }
                        description="Leverage intelligent automation, predictive defect analytics, and self-healing test scripts to raise software quality, slash release cycles, and keep enterprise applications resilient at scale."
                        buttonText="Request a Testing Audit"
                        buttonIcon={<Icons.BtnArrowBlue />}
                        redirectTo="/contact"
                    />
                </div>
            </section>

            <section className=" bg-[url('/images/glimpse.webp')] bg-no-repeat bg-position">
                <div className="container mx-auto">
                    <TrustedExcellence
                        title={"Trusted Excellence"}
                        items={[
                            "ISTQB-Certified QA Engineers",
                            "20+ Years of QA Delivery",
                            "Named a Gartner “Cool Vendor” for AI in Testing",
                        ]}
                    />
                </div>
            </section>

            <section className="container mx-auto backdrop-blur-lg bg-white/10 py-4 offering-sec sm:my-[80px] relative overflow-visible" style={{ boxShadow: '0px 4px 14px 0px #0000000A' }}>
                <div className="relative z-10">
                    <h2 className="sm:text-center mt-8 px-3 2xl:p-0">Our Core AI-Powered Testing Services</h2>
                    <div
                        className={`${style.grid.base}  items-start mt-10 offerings-custom mb-29`}
                        style={{ gap: "0" }}
                    >
                        {offerings.map((offering, index) => {
                            const IconComponent = Icons[offering.iconName];
                            return (
                                <div className={`${style.grid.span(4)} items`} key={offering.id}>
                                    <FlexiCard
                                        title={offering.title}
                                        description={offering.description}
                                        icon={<IconComponent />}
                                        iconPosition="left"
                                    />
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <div className="text-center  my-[80px]">
                <Link href="/contact" className="btn bg-white  btn-outline">
                    Book QA Call
                    <span className="text-primary">
                        <Icons.BtnArrow />
                    </span>
                </Link>
            </div>

            <section className="bg-white">
                <div className="container mx-auto h-full">
                    <Proprietary2 sectionTitle="Our Proprietary AI Testing Accelerators" offerings1={offerings1} />
                </div>
            </section>

            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover bg-fixed py-20">
                <ProvenResults
                    title="Case Studies & Measurable Outcomes"
                    desc="See how enterprises cut deployment times by 60%, achieved 99.99% uptime, and boosted conversions with headless CMS with microservices. "
                    linkText="View Case Studies"
                    linkHref="/case-studies"
                    caseStudies={caseStudiesData}
                />
            </section>

            <HomePortfolioSection />



            <div className={style.spacer.base}></div>
            <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
                <div className="container mx-auto">
                    <div
                        className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                            }`}
                    >
                        <div className={`${style.grid.span(5)} text-white   self-stretch`}>
                            <div className="sticky top-[200px]">
                                <h2>  Industries We<br></br> Transform with <br></br>AI-Driven Software QA</h2>

                                <Link
                                    className="btn btn-lg mt-10 bg-white btn-outline text-[#2C2C2C]"
                                    href="/industries"
                                >
                                    See all Industries
                                    <Icons.BtnArrowBlue className="ms-2" />
                                </Link>

                            </div>

                        </div>
                        <div className={`${style.grid.span(7)} text-white `}>
                            <ProvedChips data={chipsData} />
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
                <Process
                    title="How We Deliver - AI Testing Delivery Flow"
                    subtitle="Dedicated, domain-aligned QA Pods iterate in AI-Augmented Sprints, feeding live telemetry back to the models for ever-smarter testing."
                    steps={stepsData}
                />
            </section>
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
                    {/* <div className="text-center mt-12">
                        <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                            {" "}
                            Talk to Experts
                            <Icons.BtnArrowBlue className={"ms-2"} />
                        </Link>
                    </div> */}
                </div>
            </section>

            <section className=" bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
                <div className="container mx-auto text-center">
                    <h2>
                        Unlock QA at the<span className="text-primary ms-2">Speed of Innovation</span>
                    </h2>
                    <p className="mt-5 mb-2 w-full 2xl:w-[60%] mx-auto fw-bold">
                        Build resilient, future-proof software with AI-Driven Software QA you can trust.
                    </p>
                    <div className="text-center mt-12">
                        <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                            {" "}
                            Book QA Roadmap
                            <Icons.BtnArrowBlue className={"ms-2"} />
                        </Link>
                    </div>
                </div>
            </section>


        </main>
    );
}
