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
//     title: "Election Management Software - Portfolio - Seasia Infotech",
//     description: "Trusted by 8 US States, Seasia's election management software is a robust & automated tool that provides a HAVA-compliant voter registration system.",
// };

import {
    chipsData,
    caseStudiesData,
    healthcareData,


} from "../data/elections"
import ProjectOverview from "../components/ui/ProjectOverview";

export default function ArtificialIntelligenceConsulting() {
    const techStackElectionData = [
        {
            category: "Frontend",
            items: [
                { name: "Windows Forms", icon: "/images/icons/windowsForms.svg" },
                { name: "DevExpress Controls", icon: "/images/icons/devExpress.svg" },
            ],
        },
        {
            category: "Backend",
            items: [
                { name: ".NET Framework 2.0", icon: "/images/icons/dotNet.svg" },
            ],
        },
        {
            category: "Database",
            items: [
                { name: "Sql server with databse Integration", icon: "/images/icons/sqlServer.svg" },
            ],
        },
        {
            category: "Integrations",
            items: [
                { name: "SOAP Web Services", icon: "/images/icons/soapWebService.svg" },
                { name: "XML Data Exchange", icon: "/images/icons/xmlData.svg" },
            ],
        },
        {
            category: "Security",
            items: [
                { name: "SSL", icon: "/images/icons/ssl1.svg" },
                { name: "TLS", icon: "/images/icons/tls.svg" },
                { name: "Multi-Factor Authentication", icon: "/images/icons/multiFactor.svg" },
                { name: "Role-Based Access Control", icon: "/images/icons/roleBased.svg" },
            ],
        },
        {
            category: "Infrastructure",
            items: [
                { name: "Windows Server", icon: "/images/icons/windows.svg" },
                { name: "Load Balancers", icon: "/images/icons/loadBalancer.svg" },
                { name: "Redundant Systems", icon: "/images/icons/redundant.svg" },
            ],
        },
    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/elections-new.jpg"
                split
                imageBleed
                title={`The<span class='text-primary'>  Election Management Software  </span>that Transforms Democracy Forever`}
                paragraph="Empowering secure, scalable, and compliant elections with a centralized platform built on real-time reporting, fraud prevention, and HAVA compliance. Step into the future of trustworthy democracy with Seasia’s Election Management Software."
                buttonText="Let’s Discuss your Project"
                // item="The result:"
                // paragraph1=" faster operations, fewer errors, and smarter decision-making for property managers, landlords, and real estate firms of all sizes. "
                buttonLink="/contact"
               paddingY="2xl:py-7 md:py-16 py-6"
            />
            {/* <div className={style.spacer.base}></div> */}
            <section className="2xl:px-2 lg:px-4 px-6 xl:px-10">

                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Project Overview"
                    paragraphs={[
                        "A U.S. state election authority needed a comprehensive election administration software that could eliminate outdated legacy systems, ensure regulatory compliance, and safeguard voter data. Manual workflows and fragmented electoral systems slowed efficiency, introduced risks of fraud, and made scaling nearly impossible. ", "Seasia designed an end-to-end election technology solution that digitized the entire electoral process covering voter registration, polling management, ballot submissions, fraud prevention, and real-time reporting. With its HAVA-compliant architecture, robust data security, and scalable election platform design, the system empowers authorities with transparency, accuracy, and reliability.",

                    ]}
                    industryLabel="INDUSTRY"
                    industryName="Public Sector / Electoral Systems "
                    durationLabel="PROJECT DURATION"
                    durationValue={`24 Months`}
                    mainImage="/images/elections2.png"
                />


            </section>



            <section className="bg-[url('/images/feature-bg.webp')] bg-no-repeat 2xl:py-20 lg:py-10 py-6 2xl:bg-cover bg-contain">
                <div className="2xl:py-20 lg:py-12 py-8 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Business Challenges</h2>
                    <p className="text-center mt-2 px-4 sm:px-0">Before EMS adoption, election authorities faced multiple bottlenecks:</p>
                    <Feature
                        title="Business Challenge"
                        linkText=""
                        linkHref=""
                        caseStudies={caseStudiesData}
                    />

                </div>
            </section>
            <section className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed 2xl:py-20 md:py-10 py-8">
                <div className="container mx-auto">
                    <div className=" backdrop-blur-lg shadow-2xl bg-black/10 px-3 2xl:p-20">
                        <h2 className="text-center text-white">
                            Seasia’s Solution
                        </h2>
                        <p className="text-center text-white  sm:mx-auto" >Seasia collaborated with state election authorities to deliver a secure, transparent, and compliant election management software that:</p>
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            {" "}
                                            Centralized voter registration systems with duplicate detection and fraud flags.
                                        </>
                                    }
                                    icon={<Icons.Election5 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Streamlined polling management systems with absentee, early, and in-person voting support.
                                        </>
                                    }
                                    icon={<Icons.Election6 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Ensured election data security software protocols with SSL/TLS encryption, multi-factor authentication, and role-based access."
                                    }
                                    icon={<Icons.Election7 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item  border-[#434343]`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Delivered real-time election reporting tools for transparency and faster result tabulation."
                                    }
                                    icon={<Icons.Election8 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item  border-[#434343]`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Integrated seamlessly with external government IT solutions for elections to ensure up-to-date voter lists."
                                    }
                                    icon={<Icons.Election9 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item  border-[#434343]`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Built a scalable election platform designed for both local and national elections."
                                    }
                                    icon={<Icons.Election10 />}
                                />
                            </div>


                        </div>
                    </div>
                </div>
            </section>

            <AOSWrapper>
                <TechStackSection techStackData={techStackElectionData} />
            </AOSWrapper>
            <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 2xl:px-3 lg:px-4 px-6">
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
            <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-6 2xl:px-0">

                <h2 className="sm:text-center sm:max-w-[90%] sm:mx-auto">Reimagining Democracy with<span className="text-primary"> End-to-End Election</span> Solutions</h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[70%] mx-auto">
                    Seasia empowered election authorities to replace outdated, fragmented systems with a digital election solution that ensures transparency, accuracy, and public trust. From secure voter registration platforms to fraud prevention technology and real-time reporting, our EMS has become the backbone of modern electoral systems.
                </p>
                <p className="sm:mt-4 mb-5 w-full sm:text-center font-bold mx-auto">
                    Looking for the best election management software for governments?
                </p>

                <div className="sm:text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Let’s Discuss <span className="text-primary">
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
