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
//     title: "ERP Application for Coordinating Emergency Response - Portfolio",
//     description: "Response vision ERP application by Seasia that optimizes speed and volume of critical assistance delivered immediately whenever required. Learn more.",
// };

import {
    chipsData,
    caseStudiesData,
    healthcareData,


} from "../data/disaster-data"
import ProjectOverview from "../components/ui/ProjectOverview";

export default function ArtificialIntelligenceConsulting() {
    const techStackDisasterData = [
        {
            category: "Hosting",
            items: [
                { name: "Windows Azure Server", icon: "/images/icons/windowsAzureServer.svg" },
            ],
        },
        {
            category: "Framework",
            items: [
                { name: "ASP.NET", icon: "/images/icons/aspDotNet.svg" },
                { name: "C#", icon: "/images/icons/cHash.svg" },
            ],
        },
        {
            category: "Frontend",
            items: [
                { name: "HTML", icon: "/images/icons/html.svg" },
                { name: "", icon: "/images/icons/ajax.svg" },
                { name: "jQuery", icon: "/images/icons/jquery.svg" },
                { name: "CSS", icon: "/images/icons/css.svg" },
            ],
        },
        {
            category: "Database",
            items: [
                { name: "SQL Azure", icon: "/images/icons/sql.svg" },
                { name: "SQL Server", icon: "/images/icons/sqlServer.svg" },
            ],
        },


    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/disaster-new.jpg"
                split
                imageBleed
                title={`Smart Disaster Management Software 
for <span class='text-primary'> Life-Saving Response</span>`}
                paragraph="With disasters rising globally, organizations struggle to manage resources, coordinate agencies, and act quickly when every second counts. Response Vision was built to solve this a SaaS disaster management platform that empowers humanitarian agencies, NGOs, and governments to respond faster, smarter, and more effectively during crises."
                buttonText="Talk to Our Experts"
                buttonLink="/contact"
                paddingY="2xl:py-7 py-16"
            />
            {/* <div className={style.spacer.base}></div> */}
            <section className="px-2 xl:px-10">

                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Project Overview"
                    paragraphs={[
                        "A US-based humanitarian organization needed a comprehensive disaster resource management solution to unify assessment, preparedness, and mitigation efforts. Rising calamities and fragmented systems slowed relief operations, resource tracking, and agency collaboration.", "Seasia developed Response Vision, a SaaS disaster management application that digitizes the entire emergency lifecycle. From real-time assessments and procurement to distribution, GIS mapping, and financial tracking, the platform empowers stakeholders with actionable insights and coordination tools. With integrated disaster reporting and analytics software, agencies gain transparency across resource allocation, relief programs, and multi-agency collaboration.",

                    ]}
                    industryLabel="INDUSTRY"
                    industryName="Disaster Relief / Humanitarian Tech"
                    durationLabel="PROJECT DURATION"
                    durationValue={`2 Years`}
                    mainImage="/images/disaster2.png"
                />


            </section>



            <section className="bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Business Challenges</h2>
                    <p className="text-center mt-2">Before adoption of Response Vision, organizations faced critical gaps in disaster relief:</p>
                    <Feature
                        title="Business Challenge"
                        linkText=""
                        linkHref=""
                        caseStudies={caseStudiesData}
                    />

                </div>
            </section>
            <section className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed py-20" data-aos="fade-up">
                <div className="container mx-auto">
                    <div className=" backdrop-blur-lg shadow-2xl bg-black/10 px-3 2xl:p-20" data-aos="zoom-in"
                        data-aos-duration="700">
                        <h2 className="text-center text-white" data-aos="fade-down"
                            data-aos-delay="100">
                            Seasia’s Solution
                        </h2>
                        <p className="text-center text-white  sm:mx-auto" data-aos="fade-up"
                            data-aos-delay="200">Seasia collaborated with the client to deliver an emergency management system that:</p>
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="200">
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            {" "}
                                            Automated risk, impact, and resource assessment
                                        </>
                                    }
                                    icon={<Icons.D1 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="300">
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Integrated procurement, logistics, and supply chain workflows
                                        </>
                                    }
                                    icon={<Icons.D2 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="400">
                                <FlexiCard
                                    title={""}
                                    description={
                                        "RFID/barcode-enabled inventory management"
                                    }
                                    icon={<Icons.D3 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item`} data-aos="fade-up"
                                data-aos-delay="500">
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Donor and disaster relief financial tracking"
                                    }
                                    icon={<Icons.D4 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item`} data-aos="fade-up"
                                data-aos-delay="500">
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Real-time multi-agency coordination tools  "
                                    }
                                    icon={<Icons.D5 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item`} data-aos="fade-up"
                                data-aos-delay="600">
                                <FlexiCard
                                    title={""}
                                    description={
                                        "GIS-powered mapping, evacuation, and routing  "
                                    }
                                    icon={<Icons.D6 />}
                                />
                            </div>



                        </div>
                    </div>
                </div>
            </section>

            <AOSWrapper>
                <TechStackSection techStackData={techStackDisasterData} />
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
            <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-3 2xl:px-0" data-aos="fade-up">

                <h2 className="sm:text-center sm:max-w-[90%]  sm:mx-auto" data-aos="fade-up"
                    data-aos-delay="300">Reimagining Disaster<span className="text-primary"> Preparedness and Response </span> with ERP </h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:w-[80%] mx-auto" data-aos="fade-up"
                    data-aos-delay="600">
                    Seasia empowered the client to move from fragmented processes to a fully digital, disaster preparedness and response platform. The ERP for disaster management improved efficiency, collaboration, and scalability, giving humanitarian agencies and NGOs a reliable platform for long-term impact.
                </p>
                <p className="sm:mt-4 mb-5 w-full sm:text-center font-bold mx-auto" data-aos="fade-up"
                    data-aos-delay="900">
                    Looking for the best software for disaster resource management?
                </p>

                <div className="sm:text-center mt-5" data-aos="zoom-in" data-aos-delay="1100">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Let’s Discuss<span className="text-primary">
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
