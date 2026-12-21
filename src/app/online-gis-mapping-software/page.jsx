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
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
// export const metadata = {
//     title: "GIS Mapping & Data Management For Gas Pipelines - Seasia",
//     description: "An interactive GIS mapping platform using big data analytics to provide geo-spatial data, pipeline info, service zones, and more for enhanced user insights.",
// };

import {
    chipsData,
    caseStudiesData,
    healthcareData,


} from "../data/gas-data"
import ProjectOverview from "../components/ui/ProjectOverview";

export default function ArtificialIntelligenceConsulting() {
    const techStackOnlineGisData = [

        {
            category: "Backend",
            items: [
                { name: "Laravel", icon: "/images/icons/laravel.svg" },
                { name: "", icon: "/images/icons/nodejs.svg" },
            ],
        },
        {
            category: "Frontend / Visualization",
            items: [
                { name: "Tableau (prototyping)", icon: "/images/icons/tableau.svg" },
            ],
        },
        {
            category: "Database",
            items: [
                { name: "MySQL", icon: "/images/icons/mySql.svg" },
                { name: "PostgreSQL (GIS datasets)", icon: "/images/icons/postgresql.svg" },

            ],
        },
        {
            category: "Architecture",
            items: [
                { name: "Microservices with REST APIs", icon: "/images/icons/microServices.svg" },
            ],
        },
        {
            category: "Deployment",
            items: [
                { name: "CI/CD pipelines", icon: "/images/icons/ciCdPipline.svg" },
            ],
        },
        {
            category: "Methodology",
            items: [
                { name: "Agile", icon: "/images/icons/agile.svg" },
            ],
        },
    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/gas-new.jpg"
                split
                imageBleed
                title={`The Online GIS Platform <span class='text-primary'>Transforming Energy Infrastructure </span>`}
                paragraph="Third Eye is a next-gen GIS mapping software for gas pipelines, developed by Seasia Infotech for Adani Gas. This geospatial mapping platform for energy infrastructure empowers stakeholders with real-time LNG terminal monitoring, nationwide pipeline visualization, and scalable architecture to support future growth. By combining robust GIS solutions for pipeline operators with intuitive design, the platform delivers actionable insights for safety compliance and infrastructure management."
                buttonText="Connect with Us"
                buttonLink="/contact"
               paddingY="2xl:py-7 py-16"
            />
            {/* <div className={style.spacer.base}></div> */}
            <section className="px-2 xl:px-10">
                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Project Overview"
                    paragraphs={[
                        "Adani Gas sought to strengthen oversight of its extensive pipeline network across industrial, commercial, and domestic sectors. The company needed a centralized system that could transform vast geospatial datasets into clear, interactive insights. ", "Their priority was to improve infrastructure transparency, ensure strict compliance with safety and regulatory standards, and equip decision-makers with reliable data. This platform was envisioned not just as an operational tool but also as a strategic asset to support smarter resource allocation, long-term planning, and sustainable growth.",

                    ]}
                    industryLabel="INDUSTRY"
                    industryName="Gas & Petroleum"
                    durationLabel="PROJECT DURATION"
                    durationValue={`8 months`}
                    mainImage="/images/gas2.png"
                />
            </section>


            <section className="bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Project Scope & Challenges</h2>
                    <p className="text-center mt-2">Seasia developed Third Eye, a GIS-based asset management system for oil & gas companies, by:</p>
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
                        <p className="text-center text-white  sm:mx-auto" >Seasia collaborated with the client to deliver an emergency management system that:</p>
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            {" "}
                                            Following an Agile methodology with sprints, feedback loops, and refinements.
                                        </>
                                    }
                                    icon={<Icons.Gass1 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Creating early prototypes in Tableau to validate concepts with stakeholders.
                                        </>
                                    }
                                    icon={<Icons.Gass2 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Building a scalable microservices architecture powered by Laravel and Node.js. "
                                    }
                                    icon={<Icons.Gass3 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Ensuring cloud deployment with CI/CD pipelines for reliability and performance. "
                                    }
                                    icon={<Icons.Gass4 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Integrating GIS datasets for seamless geospatial visualization.   "
                                    }
                                    icon={<Icons.Gass5 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Embedding role-based access controls to safeguard data at multiple levels.  "
                                    }
                                    icon={<Icons.Gass6 />}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <AOSWrapper>
                <TechStackSection techStackData={techStackOnlineGisData} />
            </AOSWrapper>
            <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
                <div className="container mx-auto">
                    <div
                        className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                            }`}
                    >
                        <div className={`${style.grid.span(5)} text-white   self-stretch`}>
                            <h2 className="sticky top-[200px]">
                                Features Delivered
                            </h2>
                        </div>
                        <div className={`${style.grid.span(7)} text-white `}>
                            <ProvedChips data={chipsData} />
                        </div>
                    </div>
                </div>
            </section>
            <section>
                <Bulletsection {...healthcareData} />
            </section>
            <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-3 2xl:px-0">

                <h2 className="sm:text-center sm:max-w-[90%]  sm:mx-auto">Transforming<span className="text-primary"> Gas Distribution </span>with GIS-Powered Insights </h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:w-[80%] mx-auto">
                    Seasia’s expertise in geospatial visualization for the energy sector enabled Adani Gas to reimagine how pipelines are monitored, compared, and planned. With this GIS mapping software for gas pipelines, stakeholders now have real-time insights for safety compliance, expansion, and competitor benchmarking.
                </p>
                <p className="sm:mt-4 mb-5 w-full sm:text-center font-bold mx-auto">
                    Looking for a GIS platform for oil & gas infrastructure planning?
                </p>

                <div className="sm:text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Let’s Take the Discussion Forward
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
