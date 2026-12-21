import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import Link from "next/link";
import TrustedExcellence from "../components/TrustedExcellence";
import ProvenResults from "../components/ProvenResults";
import FeatureList from "../components/FeatureList";
import HomePortfolioSection from "../components/HomePortfolioSection";
import InnerBanner from "../components/InnerBanner";
import EngagementCard from "../components/EngagementCard";
import FAQAccordion from "../components/FAQAccordion";
import ProvedChips from "../components/ProvedChips";
import EveryNeed from "../components/EveryNeed";
import FlexiCard from "../components/FlexiCard";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
// export const metadata = {
//     title: "Business Intelligence | Data Analytics Services - Seasia",
//     description: "Business Intelligence , Data Analytics Services, Business Intelligence Solutions, Data Analytics and Business Intelligence, Enterprise Business Intelligence Services.",
// };

// 6

import {
    chipsData,
    caseStudiesData,
    features,
    features2,
    needsData,
    engagementData,
    offerings,
    faqs,
} from "../data/data-analytics-business-intelligence"


export default function ArtificialIntelligenceConsulting() {
    return (
        <main>

            <section className={style.bannerBack.base}>
                <div className="container mx-auto h-full flex items-center">
                    <InnerBanner

                        highlight=""
                        title={
                            <>
                                Powerful
                                <span className="text-primary mx-3">Data Analytics & Business Intelligence</span>
                                for Enterprises
                            </>
                        }
                        description="Empower data-driven decisions with tailored BI and data analytics consulting, advanced analytics, and intuitive dashboards – designed, deployed, and scaled by experts."
                        buttonText="Talk To BI Experts"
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
                            "ISO 27001",
                            "CMMI Level 5",
                            "Recognized by GoodFirms",
                            "20+ Years of Analytics Expertise",
                        ]}
                    />
                </div>
            </section>

            <section className="container mx-auto backdrop-blur-lg bg-white/10 py-4 offering-sec my-[80px] relative overflow-visible" style={{ boxShadow: '0px 4px 14px 0px #0000000A' }}>

                <div className="relative z-10">
                    <h2 className="text-center mt-8 px-3 2xl:p-0">Our Core Data Analytics & BI Offerings </h2>

                    <div
                        className={`${style.grid.base}  items-start mt-10 offerings-custom mb-10`}
                        style={{ gap: "0" }}
                    >
                        {offerings.map((offering, index) => {
                            const IconComponent = Icons[offering.iconName];
                            return (
                                <div className={`${style.grid.span(3)} items`} key={offering.id}>
                                    <FlexiCard
                                        title={offering.title}
                                        description={offering.description}
                                        icon={<IconComponent />}
                                        iconPosition="left"
                                    >
                                        <Link href={offering.href} className="text-primary font-[600] flex">
                                            Read More <Icons.BtnArrow className={"ms-4"} />
                                        </Link>
                                    </FlexiCard>

                                </div>
                            );
                        })}
                    </div>
                    <div className="text-center  mt-2 mb-10">
                        <Link href="/contact" className="btn bg-white  btn-outline">
                            Analyze Your Data
                            <span className="text-primary">
                                <Icons.BtnArrow />
                            </span>
                        </Link>
                    </div>
                </div>
            </section>

            <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
                <div className="container mx-auto">
                    <div
                        className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                            }`}
                    >
                        <div className={`${style.grid.span(5)} text-white   self-stretch`}>
                            <h2 className="sticky top-[200px]">
                                Industries <br></br>We Transform
                                <div className="text-black">
                                    <Link className="btn btn-lg bg-white btn-outline gap-7" href={"/industries"}>
                                        {" "}
                                        See all Industries
                                        <Icons.BtnArrowBlue className={"ms-2"} />
                                    </Link>
                                </div>
                            </h2>

                        </div>
                        <div className={`${style.grid.span(7)} text-white `}>
                            <ProvedChips data={chipsData} />
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-16 px-3 2xl:px-0">
                <div className="container mx-auto">
                    <h2 className="text-center text-dark">
                        How We Deliver – The Seasia Agile Model
                    </h2>
                    <p className="text-dark text-center mx-auto">Dedicated BI Pods : Domain SMEs, data engineers, BI developers, visualization experts, QA, and delivery managers. Weekly demos, transparent burndowns, zero surprises.</p>

                    <div className="engagemodel">
                        <div className={`${style.flexGrid.base} mt-10`}>
                            {engagementData.map((item, index) => (
                                <EngagementCard key={index} {...item} />
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-[url('/images/engagement-bg.webp')] bg-no-repeat bg-cover py-14 px-3 2xl:px-0">
                <EveryNeed
                    title="Choose an Engagement Option that Suits Your Unique Needs"

                    items={needsData}
                />
                <div className="text-center mt-12">
                    <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                        {" "}
                        Discuss Your Needs
                        <Icons.BtnArrowBlue className={"ms-2"} />
                    </Link>
                </div>
            </section>
            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover bg-fixed py-20 pb-16">
                <ProvenResults
                    title="Client Results & Case Studies"
                    desc={
                        <>

                            <span className="font-bold">“Seasia helped us build a unified data warehouse and executive dashboard, reducing reporting delays from weeks to hours.”</span>
                            — VP Operations, Global Retailer
                        </>
                    }
                    linkText="Explore All Case Studies"
                    linkHref="/case-studies"
                    caseStudies={caseStudiesData}
                />
            </section>

            <HomePortfolioSection />


            <section className="cotainer mx-auto ">
                <WhatTheySay />
            </section>
            <section className="container mx-auto ">
                <InsightsResources />
            </section>

            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
                <div className="container mx-auto">
                    <h2 className="text-center mb-6">Frequently asked questions</h2>

                    <FAQAccordion faqs={faqs} accordionName="my-accordion-3" />
                </div>
            </section>

            <section className=" py-10 px-3 2xl:px-0">
                <div className="container mx-auto text-center">
                    <h2>
                        Build the Future with <span className="text-primary me-3">Data-Driven</span>
                        Intelligence
                    </h2>
                    <p className="mt-5 mb-5 w-full 2xl:w-[60%] mx-auto">
                        From raw data to actionable insights, Seasia’s Business Intelligence Solution  power the decisions that move markets. Seasia Infotech -your partner in turning data into decisive action through world-class Data Analytics and Business Intelligence.
                    </p>
                    <div className="text-center mt-12">
                        <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                            {" "}
                            Contact Our BI Experts{" "}
                            <Icons.BtnArrowBlue className={"ms-2"} />
                        </Link>
                    </div>
                </div>
            </section>


        </main>
    );
}