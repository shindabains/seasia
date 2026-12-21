import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import Link from "next/link";
import Image from "next/image";
import FeatureList from "../components/FeatureList";
import FlexiCard from "../components/FlexiCard";
import ProvedChips from "../components/ProvedChips";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import Feature from "../components/Feature";
import HeroSection from "../components/HeroSection";
import Bulletsection from "../components/Bulletsection";
// export const metadata = {
//     title: "BetterFleet - Fleet Management Software - Seasia Portfolio",
//     description: "Learn how Seasia built BetterFleet which is the best fleet management software for fleets of all sizes. It provides an integrated view of the entire fleet to monitor.",
// };

import {
    chipsData,
    caseStudiesData,
    healthcareData,


} from "../data/better"
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
import ProjectOverview from "../components/ui/ProjectOverview";
export default function ArtificialIntelligenceConsulting() {
    const techStackBetterFleetData = [
        {
            category: "Frontend",
            items: [
                { name: "Angular 16", icon: "/images/icons/angular.svg" },
            ],
        },
        {
            category: "Backend",
            items: [
                { name: ".Net Core 6.0+", icon: "/images/icons/dotNet.svg" },
            ],
        },
        {
            category: "Database",
            items: [
                { name: "MS-SQL", icon: "/images/icons/sqlServer.svg" },
            ],
        },
    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/better.png"
                title={`Transforming<span class='text-primary'> Fleet Management with BetterFleet</span> – EV Adoption & Comparison Platform`}
                paragraph="BetterFleet enables reliable vehicle comparison, ownership cost analysis, and sustainable fleet transition through a next-gen fleet electrification solution. Built with Angular 16, .Net Core 6.0, and MS-SQL, the platform empowers transportation and logistics companies with data-driven fleet planning, graphical insights, and EV adoption strategies for a greener future. "
                buttonText="Book a Call"
                buttonLink="/contact"
                paddingY="2xl:py-7 py-16"
            />
            {/* <div className={style.spacer.base}></div> */}
            <section className="px-2 xl:px-10">

                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Project Overview"
                    paragraphs={[
                        "Fleet operators and logistics companies needed a reliable tool to compare electric vehicles with petrol, diesel, hybrid, and plug-in hybrid vehicles across parameters such as efficiency, range, and cost of ownership.", "Seasia partnered with Charge Together – Australia’s first EV transition platform – to develop BetterFleet, a powerful EV fleet management system designed for fleet owners, consultants, and logistics operators.", "The platform evolved into a vehicle comparison tool with detailed cost estimations, performance analysis, and graphical reports, enabling companies to make informed decisions and plan for sustainable fleet transitions.",

                    ]}
                    industryLabel="INDUSTRY"
                    industryName="Logistics and Fleet Management"
                    durationLabel="PROJECT DURATION"
                    durationValue={`9–11 Months`}
                    mainImage="/images/fleet.png"
                />


            </section>



            <section className="bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Project Scope & Challenges</h2>
                    <p className="text-center mt-2">The challenge was to deliver a system that could: </p>
                    <Feature
                        title="Business Challenge"
                        linkText=""
                        linkHref=""
                        caseStudies={caseStudiesData}
                    />

                </div>
            </section>
            <section className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
                <div className="container mx-auto">
                    <div className=" backdrop-blur-lg shadow-2xl bg-black/10 px-3 2xl:p-20">
                        <h2 className="text-center text-white">
                            Seasia’s Solution
                        </h2>
                        <p className="text-center text-white  sm:mx-auto" >Seasia built BetterFleet as a holistic electric vehicle fleet management software to address these needs. The platform was designed to enable multi-vehicle comparison, fleet electrification planning, and sustainability insights. </p>
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Multi-Vehicle Comparison"}
                                    description={
                                        <>
                                            {" "}
                                            EV vs petrol, diesel, and hybrid across locations.
                                        </>
                                    }
                                    icon={<Icons.Better5 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Parameter-Basbetter Analysis"}
                                    description={
                                        <>
                                            Compare by engine type, mileage, and efficiency.
                                        </>
                                    }
                                    icon={<Icons.Better21 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Ownership Cost Estimation"}
                                    description={
                                        "Covers depreciation, maintenance, insurance, and tax."
                                    }
                                    icon={<Icons.Better22 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item`}>
                                <FlexiCard
                                    title={"Graphical Reports"}
                                    description={
                                        "Visual comparisons with PDF export."
                                    }
                                    icon={<Icons.Better23 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item`}>
                                <FlexiCard
                                    title={"Fleet Migration Planning"}
                                    description={
                                        "Tools for EV transition and roadmap creation. "
                                    }
                                    icon={<Icons.Better9 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item`}>
                                <FlexiCard
                                    title={"Data-Driven Decisions"}
                                    description={
                                        "Advancbetter analytics for fleet operators and consultants."
                                    }
                                    icon={<Icons.Better10 />}
                                />
                            </div>

                        </div>
                    </div>
                </div>
            </section>

            <AOSWrapper>
                <TechStackSection techStackData={techStackBetterFleetData} />
            </AOSWrapper>
            <section>
                <Bulletsection {...healthcareData} />
            </section>
            <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-3 2xl:px-0">

                <h2 className="sm:text-center sm:max-w-[90%]  sm:mx-auto"><span className="text-primary">Fleet Management Solutions </span>for the Future</h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[70%] mx-auto">
                    Seasia Infotech specializes in delivering fleet management case studies into real-world solutions that empower companies in transportation and logistics to embrace EV adoption. From vehicle comparison tools to fleet electrification solutions, we build intelligent platforms that deliver ownership cost analysis, real-time insights, and sustainability dashboards for modern fleet operations.
                </p>
                <p className="sm:mt-4 mb-5 w-full sm:text-center font-bold mx-auto">
                    Ready to transform your fleet with sustainable and cost-efficient solutions?
                </p>

                <div className="sm:text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Talk to Our Experts
                        <span className="text-primary">
                            <Icons.BtnArrow />
                        </span>
                    </Link>
                </div>
            </section>
            <section className="cotainer mx-auto ">
                <WhatTheySay />
            </section>
            <section className="container mx-auto ">
                <InsightsResources />
            </section>
        </main>
    );
}
