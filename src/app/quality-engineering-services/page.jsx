import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import Link from "next/link";
import Image from "next/image";
import Proprietary2 from "../components/index/Proprietary2"
import InnerBanner from "../components/InnerBanner";
import FlexiCard from "../components/FlexiCard";
import TrustedExcellence from "../components/TrustedExcellence";
import FAQAccordion from "../components/FAQAccordion";
import ProvedChips from "../components/ProvedChips";
import ProvenResults from "../components/ProvenResults";
import HomePortfolioSection from "../components/HomePortfolioSection";
import Process from '../components/Process';
import EveryNeed from "../components/EveryNeed";
import Keyhighlight from "../components/Keyhighlight"
import WhatTheySay from "../components/WhatTheySay";
import Awards from "../components/Awards";
import InsightsResources from "../components/InsightsResources";
// 36
// export const metadata = {
//     title: "AI Powered Quality Engineering Services - Seasia Infotech",
//     description: "Quality Engineering Services, AI-Powered Testing Services, Intelligent Test Automation Solutions.",
// };

import {
    chipsData,
    caseStudiesData,
    stepsData,
    features,
    features2, proprietary2Data,
    offerings,
    newofferings, keyHighlight,
    faqs,
    needsData,
} from "../data/webpage-quality-engineering"

export default function ArtificialIntelligenceConsulting() {
    return (
        <main>

            <section className={style.bannerBack.base}>
                <div className="container mx-auto h-full flex items-center">
                    <InnerBanner
                        highlight=""
                        title={
                            <>
                                Drive Digital Reliability with
                                <span className="text-primary mx-3">Quality Engineering &<br></br> AI-Powered</span>
                                Testing
                            </>
                        }
                        description="Ensure digital excellence with Seasia’s quality engineering services, AI-powered testing and intelligent automation for faster releases, stronger security, and complete user confidence."
                        buttonText="Talk to a QA Consultant"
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
                            "ISO 27001 Certified",
                            "500+ Enterprise QA Projects",
                            "CMMI Level 5",
                            "20+ Years of Software QA Excellence",
                        ]}
                    />
                </div>
            </section>

            <section className="container mx-auto backdrop-blur-lg bg-white/10 py-4 offering-sec my-[80px] relative overflow-visible" style={{ boxShadow: '0px 4px 14px 0px #0000000A' }}>

                <div className="relative z-10">
                    <h2 className="2xl:text-center mt-8 px-3 2xl:p-0">Our Core Quality Engineering & Testing Capabilities</h2>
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



            <div className="text-center  mt-2 mb-[80px]">
                <Link href="/contact" className="btn bg-white  btn-outline">
                    Ensure Quality Now{" "}
                    <span className="text-primary">
                        <Icons.BtnArrow />
                    </span>
                </Link>
            </div>

            <Proprietary2
                sectionTitle={proprietary2Data.sectionTitle}
                offerings1={proprietary2Data.offerings1}
            />


            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover bg-fixed py-20">
                <ProvenResults
                    title="Client Results & Case Studies"
                    linkText="Explore All Case Studies"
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
                            <h2 className="sticky top-[200px]">
                                Industries We Serve<br></br> with AI-Driven<br></br> Software Testing
                                <Link
                                    className="btn btn-lg bg-white btn-outline text-[#2C2C2C] mt-4"
                                    href="/industries"
                                >
                                    Explore Industries solutions
                                    <Icons.BtnArrowBlue className="ms-2" />
                                </Link>
                            </h2>
                        </div>
                        <div className={`${style.grid.span(7)} text-white `}>
                            <ProvedChips data={chipsData} />
                        </div>
                    </div>
                </div>
            </section>

            <section className="container mx-auto backdrop-blur-lg bg-white/10 py-5 offering-sec my-[80px] relative overflow-visible mt-[-40px]" style={{ boxShadow: '0px 4px 14px 0px #0000000A' }}>

                <div className="relative z-10">
                    <h2 className="mt-20 2xl:text-center px-3 2xl:p-0">Our Delivery Approach: SAM-QE</h2>
                    <p className="2xl:text-center mt-8 px-3 2xl:p-0 w-[70%] 2xl:mx-auto"> Our SAM-QE (Seasia Agile Methodology for Quality Engineering) framework delivers lasting results, transparency, and seamless collaboration, ensuring every release meets the highest enterprise standards.</p>
                    <div
                        className={`${style.grid.base}  items-start mt-10 offerings-custom mb-29`}
                        style={{ gap: "0" }}
                    >
                        {newofferings.map((newofferings, index) => {
                            const IconComponent = Icons[newofferings.iconName];
                            return (
                                <div className={`${style.grid.span(4)} items`} key={newofferings.id}>
                                    <FlexiCard
                                        title={newofferings.title}
                                        description={newofferings.description}
                                        icon={<IconComponent />}
                                        iconPosition="left"
                                    />
                                    {/* <Link href={""}>Read more</Link> */}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>
            {/* Key Highlights Section */}
            <section className="py-20 px-3  2xl:px-0">
                <div className="container mx-auto flex flex-col md:flex-row md:items-center">
                    <h2 className="font-bold md:w-1/4 mb-8 md:mb-0">
                        Key Highlights
                    </h2>
                    <div className="md:w-3/4">
                        <div className={`${style.flexGridKey.base}`}>
                            {keyHighlight.map((item, index) => (
                                <Keyhighlight isTwoCards={true} key={index} {...item} />
                            ))}
                        </div>
                    </div>
                </div>
            </section>
            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
                <EveryNeed
                    title="Find Your Perfect QA Engagement Model"
                    subtitle="What’s your current quality assurance priority? Start below to discover your best-fit solution:"

                    items={needsData}
                />
            </section>
            <section className="bg-[url('/images/cta-bg.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
                <div className="container mx-auto text-center">
                    <h2>

                        Not sure which path fits your <span className="text-primary"> enterprise?</span>
                    </h2>

                    <div className="text-center mt-12">
                        <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                            {" "}
                            Connect With Us
                            <Icons.BtnArrowBlue className={"ms-2"} />
                        </Link>
                    </div>
                </div>
            </section>
            {/* <section className="container mx-auto py-30">
                <div>
                    <div className=" sm:text-center sm:mx-auto sm:mb-10" >
                        <h2>Our Awards, Partnerships & Recognitions</h2>
                        <p>Our commitment to excellence is recognized globally:</p>
                    </div>
                    <div>
                        <Awards
                            title={""}
                            items={[
                                "ISO 27001 Certified & ISTQB-Certified Testers",
                                "Named in Gartner Emerging QA Tools Report",
                                "NASSCOM AI Testing Leader",
                                "Technology Partners: Selenium | LambdaTest | Azure QA Tools | TestRail",
                            ]}
                        />
                    </div>
                </div>
            </section> */}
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

            <section className=" bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
                <div className="container mx-auto text-center">
                    <h2>
                        Let’s Redefine <span className="text-primary me-2">Quality with AI</span>
                    </h2>
                    <p className="mt-5 mb-2 w-full 2xl:w-[60%] mx-auto fw-bold">
                        Build software that scales and survives enterprise demands. Let’s partner to elevate your quality engineering with AI-powered testing that delivers reliability, speed, and confidence.
                    </p>
                    <div className="text-center mt-12">
                        <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                            {" "}
                            Connect with QA Experts{" "}
                            <Icons.BtnArrowBlue className={"ms-2"} />
                        </Link>
                    </div>
                </div>
            </section>

        </main>
    );
}
