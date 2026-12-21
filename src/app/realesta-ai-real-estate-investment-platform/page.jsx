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
import ProjectOverview from "../components/ui/ProjectOverview";
// export const metadata = {
//     title: "Digital Transformation Services | Smart Automation Solutions",
//     description: "Empower your business with Digital Transformation Services and Smart Automation Solutions designed to streamline operations and enhance agility.",
// };

import {
    chipsData,
    caseStudiesData,
    healthcareData,


} from "../data/smarter-data";
import Bulletsection from "../components/Bulletsection";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";


export default function ArtificialIntelligenceConsulting() {
    const techStackLlmChatBotData = [
        {
            category: "Frontend",
            items: [
                { name: "ReactJs", icon: "/images/icons/react-native.svg" },
            ],
        },
        {
            category: "Backend",
            items: [
                { name: "", icon: "/images/icons/nodejs.svg" },
                { name: ".NET Core", icon: "/images/icons/dotNet.svg" },
            ],
        },
        {
            category: "Database",
            items: [
                { name: "PostgreSQL", icon: "/images/icons/postgresql.svg" },
                { name: "MongoDB", icon: "/images/icons/mongodb.svg" },
            ],
        },

    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/smarter-new.jpg"
                split
                imageBleed
                title={`Transforming<span class='text-primary'> Real Estate Investing </span> with an
AI-Powered Platform`}
                paragraph="Unlock smarter property investment decisions with Realesta, an AI real estate investment platform that blends advanced AI, automation, and predictive analytics. Designed for investors, agents, and financial institutions, Realesta provides real-time insights, risk analysis, and portfolio management making property investing faster, data-driven, and more profitable."

                // item="The result:"
                // paragraph1="A dynamic Online Spelling Platform offering engaging spelling games and tests for children and adults through a progressive, student-led curriculum. "
                buttonText="Partner with us"
                buttonLink="/contact"
               paddingY="2xl:py-7 py-16"
            />
            
            {/* <div className={style.spacer.base}></div> */}
            <section className="px-2 xl:px-10">
                {/* ===== Desktop/Laptop View (Your original layout) ===== */}
                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="About the Realesta AI Platform"
                    paragraphs={[
                        "Realesta is a next-generation AI-powered real estate investment platform that empowers investors to make intelligent decisions backed by data. Utilizing real estate software development solutions and automation, it transforms raw market data into actionable insights, helping users analyze trends, evaluate property potential, and optimize investment returns.",
                        "   The platform features intuitive dashboards, predictive analytics, and customizable reports, giving stakeholders the tools to make confident, ROI-focused decisions.",
                    ]}
                    industryLabel="INDUSTRY"
                    industryName="Real Estate Investment & Analytics"
                    durationLabel="PROJECT DURATION"
                    durationValue={`1 Year`}
                    mainImage="/images/smarter2.png"
                />


            </section>





            <section className="bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Challenges in Real Estate Investment</h2>
                    <p className="text-center mt-2">Real estate investing comes with several operational and analytical challenges:</p>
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
                        <p className="text-center text-white  sm:mx-auto sm:max-w-[70%]" >Seasia Infotech developed a custom real estate software development solution to overcome these challenges, combining AI, automation, and predictive analytics. Key solutions included:</p>
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Conducting deep discovery sessions to identify investor pain points and compliance needs.
                                        </>
                                    }
                                    icon={<Icons.Smarter5 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Building an AI-powered real estate solution with a recommendation engine to forecast property growth and ROI.                                        </>
                                    }
                                    icon={<Icons.Smarter6 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Integrating real estate data analytics tools for real-time market monitoring and property comparisons.
                                        </>
                                    }
                                    icon={<Icons.Smarter7 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Designing an interactive dashboard for portfolio tracking, insights, and reporting.                                        </>
                                    }
                                    icon={<Icons.Smarter8 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Implementing secure payment and contract management modules for safe transactions.                                        </>
                                    }
                                    icon={<Icons.Smarter9 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Developing scalable architecture with potential for blockchain integration and AI-based fraud detection.           </>}
                                    icon={<Icons.Smarter10 />}
                                />
                            </div>



                        </div>
                    </div>
                </div>
            </section>

            <AOSWrapper>
                <TechStackSection title="Tech Stack Leveraged for Real Estate Platform Development" techStackData={techStackLlmChatBotData} />
            </AOSWrapper>

            <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
                <div className="container mx-auto">
                    <div
                        className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                            }`}
                    >
                        <div className={`${style.grid.span(5)} text-white self-stretch`}>
                            <div className="sticky top-[200px]">
                                <h2 >
                                    Key Features Delivered
                                </h2>

                            </div>

                        </div>
                        <div className={`${style.grid.span(7)} text-white`}>
                            <ProvedChips data={chipsData} />
                        </div>
                    </div>
                </div>
            </section>
            <section>
                <Bulletsection {...healthcareData} />
            </section>
            <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-3 2xl:px-0">

                <h2 className="sm:text-center sm:max-w-[70%] sm:mx-auto">Reimagining<span className="text-primary"> Property Investments</span> with Seasia </h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[70%] mx-auto">
                    Seasia transformed the real estate investment landscape by combining automation, predictive analytics, and AI-powered real estate solutions. Realesta demonstrates how businesses can build AI real estate platforms and develop PropTech solutions for investors, enabling faster, smarter, and more profitable investment decisions.
                </p>
                <p className="sm:mt-4 mb-5 w-full sm:text-center font-bold mx-auto">
                    Looking for a Similar Real Estate Solution?
                </p>

                <div className="sm:text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Chat with Us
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
