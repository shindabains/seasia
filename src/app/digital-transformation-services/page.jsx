import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import Link from "next/link";
import Image from "next/image";
import Digitalcard from "../components/Digitalcard"
import InnerBanner from "../components/InnerBanner";
import FeatureList from "../components/FeatureList";
import FlexiCard from "../components/FlexiCard";
import ProvedChips from "../components/ProvedChips";
import ProvenResults from "../components/ProvenResults";
import TrustedExcellence from "../components/TrustedExcellence";
import Process from '../components/Process';
import FAQAccordion from "../components/FAQAccordion";
import HomePortfolioSection from "../components/HomePortfolioSection";
import EveryNeed from "../components/EveryNeed";
import * as styleHome from "../components/primitives/home";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
// export const metadata = {
//     title: "Digital Transformation Services | Smart Automation Solutions",
//     description: "Empower your business with Digital Transformation Services and Smart Automation Solutions designed to streamline operations and enhance agility.",
// };

import {
    chipsData,
    caseStudiesData,
    stepsData,
    features,
    features2,
    offerings,
    faqs,
    needsData,
} from "../data/digital-transformation-services-smart-automation"


export default function ArtificialIntelligenceConsulting() {
    return (
        <main>

            <section className={style.bannerBack.base}>
                <div className="container mx-auto h-full flex items-center">
                    <InnerBanner
                        highlight=""
                        title={
                            <>Accelerate Enterprise Growth with
                                <span className="text-primary"> Digital Transformation Services & Smart Automation </span>
                                Solutions
                            </>
                        }
                        description="Reimagine your operations with intelligent automation, AI-powered processes, and cloud-native ecosystems tailored for enterprise scalability, agility, and long-term impact."
                        buttonText="Talk to Consultant"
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
                            "ISO 27001 & SOC2 Certified",
                            "CMMI Level 5 ",
                            "20+ Years Serving Global Enterprises",

                        ]}
                    />
                </div>
            </section>


            {/* Offerings */}
            <section className={`${styleHome.base}`}>
                <Digitalcard />
            </section>



            <div className={style.spacer.base}></div>



            <section className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
                <div className="container mx-auto">
                    <div className=" backdrop-blur-lg shadow-2xl bg-black/10 px-3 2xl:p-20">
                        <h2 className="text-center text-white">
                            Proprietary Platforms & Accelerators
                        </h2>

                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(3)} text-white font-bold legacy-item`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            {" "}
                                            Enterprise RPA Libraries for rapid deployment.
                                        </>
                                    }
                                    icon={<Icons.EnterpriseRPA />}
                                />
                            </div>

                            <div className={`${style.grid.span(3)} text-white legacy-item`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Industry 4.0 Dashboards tail ored for manufacturing and logistics.
                                        </>
                                    }
                                    icon={<Icons.Industry />}
                                />
                            </div>

                            <div className={`${style.grid.span(3)} text-white legacy-item legacy-item-right`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Cloud Workflow Orchestration frameworks for seamless connectivity."
                                    }
                                    icon={<Icons.CloudProcess />}
                                />
                            </div>

                            <div className={`${style.grid.span(3)} text-white legacy-item`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        "AI-Driven Document Processing Solutions for real-time data capture and compliance."
                                    }
                                    icon={<Icons.DocumentProcessing />}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover bg-fixed py-20">
                <ProvenResults
                    title="Recent Success Stories"
                    linkText="Explore All Case Studies"
                    linkHref="/case-studies"
                    caseStudies={caseStudiesData}
                />
            </section>


            <HomePortfolioSection />


            <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
                <div className="container mx-auto">
                    <div
                        className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                            }`}
                    >
                        <div className={`${style.grid.span(5)} text-white   self-stretch`}>

                            <div className="sticky top-[200px]">
                                <h2 className="mb-2">
                                    Empowering Every Industry with Automation for Business Growth
                                </h2>

                                <Link
                                    className="btn btn-lg bg-white btn-outline text-[#2C2C2C]"
                                    href="/industries"
                                >
                                    View All Industries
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
                    title="Our Development Process"
                    steps={stepsData}
                />
            </section>

            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
                <EveryNeed
                    title="Flexible Engagement & Consulting Options"
                    items={needsData}
                />
                <div className="text-center mt-12">
                    <Link className="btn btn-lg bg-white btn-outline" href="/contact">
                        Book a Digital Consult
                        <Icons.BtnArrowBlue className="ms-2" />
                    </Link>
                </div>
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
                </div>
            </section>

            <section className="bg-[url('/images/bg-white.webp')] bg-no-repeat bg-cover bg-fixed py-16 px-3 2xl:px-0">
                <h2 className="text-center text-dark">Let’s Build Your <span className="text-primary">Smart Digital Ecosystem</span></h2>
                <p className=" mb-5 w-full sm:text-center sm:w-[60%] mx-auto">
                    Partner with the leader in Enterprise Digital Transformation and Intelligent Automation Services. Drive growth, enhance agility, and future-proof your business with a trusted team dedicated to your success.
                </p>
                <div className="text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Start Free Audit{" "}
                        <span className="text-primary">
                            <Icons.BtnArrow />
                        </span>
                    </Link>
                </div>
            </section>

        </main>
    );
}
