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
//     title: "Digital Transformation Services | Smart Automation Solutions",
//     description: "Empower your business with Digital Transformation Services and Smart Automation Solutions designed to streamline operations and enhance agility.",
// };

import {
    chipsData,
    caseStudiesData,
    healthcareData,


} from "../data/Prfirsthealthcare";
import SecurityContentBlock2 from "../components/SecurityContentBlock2";
import ProjectOverview from "../components/ui/ProjectOverview";
export default function ArtificialIntelligenceConsulting() {
    const techStackHealthCareData = [
        {
            category: "Automation & Testing Tools",
            items: [
                { name: "Selenium", icon: "/images/icons/selenium.svg" },
                { name: "Serenity", icon: "/images/icons/serenity.svg" },
                { name: "Rest Assured", icon: "/images/icons/restAssured.svg" },
                { name: "", icon: "/images/icons/jMeter.svg" },
            ],
        },
        {
            category: "CI/CD & Frameworks",
            items: [
                { name: "Jenkins", icon: "/images/icons/jenkins.svg" },
                { name: "", icon: "/images/icons/maven.svg" },
                { name: "Ant", icon: "/images/icons/ant.svg" },
                { name: "JUnit", icon: "/images/icons/jUnit.svg" },
            ],
        },
        {
            category: "Infrastructure & Cloud",
            items: [
                { name: "", icon: "/images/icons/cisco.svg" },
                { name: "VMware", icon: "/images/icons/vmWare.svg" },
                { name: "", icon: "/images/icons/oracle.svg" },
                { name: "NetApp", icon: "/images/icons/netApp.svg" },
            ],
        },
        {
            category: "Programming Languages",
            items: [
                { name: "Java", icon: "/images/icons/java.svg" },
            ],
        },

    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/drfirst.webp"
                title={`Digital Transformation & Test Automation for <span class='text-primary'>DrFirst Healthcare </span>Software`}
                paragraph="DrFirst is a pioneer in prescription and medication management solutions, serving physicians, hospitals, pharmacies, and healthcare providers across the US and Canada. Their suite of products helps streamline medication workflows, strengthen patient-doctor collaboration, and ensure compliance."
                item="The goal:"
                paragraph1=" modernize infrastructure, automate healthcare software testing, and enhance scalability while delivering zero-downtime prescription management solutions."
                buttonText="Talk to an Expert"
                buttonLink="/contact"
                paddingY="2xl:py-7 py-16"
            />
             {/* <div className={style.spacer.base}></div> */}
            <section className="px-2 xl:px-10">

                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Project Overview"
                    paragraphs={[
                        "As DrFirst expanded its medication management software and prescription solutions, the growing user base exposed challenges in scalability, downtime, and testing efficiency. Manual processes limited regression speed, while outdated infrastructure caused delays and higher costs. Implementing solutions to reduce downtime in healthcare IT systems became a critical requirement to ensure reliability and patient safety.", "Seasia Infotech partnered with DrFirst to provide healthcare software testing services, infrastructure modernization, and healthcare automation solutions, enabling them to deliver faster, more reliable, and secure services to healthcare providers."

                    ]}
                    industryLabel="INDUSTRY"
                    industryName="Healthcare IT /
Digital Health"
                    durationLabel="PROJECT DURATION"
                    durationValue={`15+ Years
(Ongoing Partnership)`}
                    mainImage="/images/dr-overview.png"
                />


            </section>



            <section className="bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Challenges faced by DrFirst included</h2>
                    {/* <p className="text-center mt-2">Harley-Davidson India required a motorcycle community app that could digitally transform HOG rider experiences.</p> */}
                    <Feature
                        title="Business Challenge"
                        linkText=""
                        linkHref=""
                        caseStudies={caseStudiesData}
                    />

                </div>
            </section>
            <SecurityContentBlock2 />
            <AOSWrapper>
                <TechStackSection title="Technology Stack" techStackData={techStackHealthCareData} />
            </AOSWrapper>
            {/* <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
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
            </section> */}
            <section>
                <Bulletsection {...healthcareData} />
            </section>
            <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-3 2xl:px-0" data-aos="fade-up">
                <h2 className="sm:text-center sm:max-w-[70%] sm:mx-auto" data-aos="fade-up"
                    data-aos-delay="300">Redefining <span className="text-primary">Prescription & Medication  </span> Management</h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[70%] mx-auto" data-aos="fade-up"
                    data-aos-delay="600">
                    Seasia’s collaboration with DrFirst highlights how healthcare automation solutions, cloud infrastructure, and testing services can transform digital health. By combining enterprise data warehouse for healthcare, interoperability solutions, and secure messaging platforms, Seasia helped DrFirst achieve reliability, scalability, and compliance at scale.
                </p>


                <div className="sm:text-center  mt-5" data-aos="fade-up"
                    data-aos-delay="900">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Get Expert Support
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
