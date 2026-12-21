import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import * as EnterpriseIcons from "../enterprise-tiger/enterpriseIcons";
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
//     title: "ERP System for Real Estate Rentals - Portfolio - Seasia Infotech",
//     description: "A custom-built ERP system for real estate firms that helps manage tenant applications, background checks, move-ins, cashflows, bank reconciliations, & more.",
// };

import {
    chipsData,
    caseStudiesData,
    healthcareData,


} from "../data/enterprise-tiger"
import ProjectOverview from "../components/ui/ProjectOverview";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
export default function ArtificialIntelligenceConsulting() {
    const techStackRealEstateData = [
        
            {
                category: "Frontend",
                items: [
                    { name: "React.js", icon: "/images/icons/react-native.svg" },
                    { name: "Angular", icon: "/images/icons/angular17.svg" },
                    { name: "MS SQL", icon: "/images/icons/mySql.svg" }
                ]
            },
            {
                category: "Backend",
                items: [
                    { name: "Flutter", icon: "/images/icons/flutter.svg" },
                    { name: "Java (Spring Boot)", icon: "/images/icons/springboot.svg" }
                ]
            },
            {
                category: "Database",
                items: [
                    { name: ".NET Core", icon: "/images/icons/dotNet.svg" },
                    { name: "PostgreSQL", icon: "/images/icons/postgresql.svg" },
                    { name: "Redis (for caching)", icon: "/images/icons/redis.svg" },
                    { name: "", icon: "/images/icons/oracle.svg" }
                ]
            },
            {
                category: "Integrations",
                items: [
                    { name: "Banking APIs", icon: "/images/icons/banking.svg" },
                    { name: "Payment gateways (UPI/NEFT/RTGS)", icon: "/images/icons/payment.svg" },
                    { name: "Document storage (AWS S3 / Azure Blob)", icon: "/images/icons/cloudStorage.svg" }
                ]
            },
            {
                category: "Security",
                items: [
                    { name: "AES-256 encryption", icon: "/images/icons/aes.svg" },
                    { name: "OAuth 2.0", icon: "/images/icons/oauth.svg" },
                    { name: "IMEI & biometric authentication", icon: "/images/icons/biometric.svg" }
                ]
            },
            {
                category: "Infrastructure",
                items: [
                    { name: "Docker", icon: "/images/icons/docker.svg" },
                    { name: "Kubernetes", icon: "/images/icons/kubernetes.svg" },
                    { name: "", icon: "/images/icons/aws.svg" },
                    { name: "Azure cloud services", icon: "/images/icons/azure.svg" }
                ]
            },
            {
                category: "Analytics & Reporting",
                items: [
                    { name: "Apache Kafka", icon: "/images/icons/kafka.svg" },
                    { name: "Power BI", icon: "/images/icons/powerBi.svg" },
                    { name: "Tableau", icon: "/images/icons/tableau.svg" }
                ]
            }
        

    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/enterprise-bnr.png"
                title={`Digital<span class='text-primary'> Transformation in Debt Collections </span> with ENCollect`}
                paragraph="Seasia Infotech partnered with Enterprise Tiger to deliver ENCollect Phoenix, a next-gen debt collection software that redefines recovery processes for the BFSI industry. By embedding automation, real-time analytics, and secure workflows, this digital transformation in debt collection project streamlined operations, reduced costs, and improved compliance. With intelligent segmentation, multi-channel communication, and secure data handling, Seasia created a future-ready platform for BFSI digital solutions."
                buttonText="Transform Debt Collection"
                item=""
                paragraph1=""
                buttonLink="/contact"
                paddingY="2xl:py-7 py-16"
            />
            {/* <div className={style.spacer.base}></div> */}
            <section className="px-2 xl:px-10">

                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Overview"
                    paragraphs={[
                        "Our client, Sumeru Enterprise Tiger Business Solutions Pvt. Ltd., a BFSI-focused digital solutions provider, needed an advanced debt collection software to overcome inefficiencies in recovery processes. The goal was to create a platform that not only improved collection efficiency but also elevated compliance, security, and customer satisfaction. ",

                    ]}
                    industryLabel="INDUSTRY"
                    industryName="BFSI / FinTech"
                    durationLabel="PROJECT DURATION"
                    durationValue={`1 Year`}
                    mainImage="/images/enterprise-tiger.png"
                />
            </section>

            <section className="bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Business Challenges</h2>
                    <p className="text-center mt-2 px-4 sm:px-0">Traditional debt collection systems posed significant roadblocks:</p>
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
                        <p className="text-center text-white  sm:mx-auto" >Seasia designed and implemented ENCollect Phoenix, a state-of-the-art digital transformation in debt collection platform, offering:</p>
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            {" "}
                                            Automated Segmentation & Loan Treatment Plans for efficient recovery.
                                        </>
                                    }
                                    icon={<EnterpriseIcons.Real1 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Mobile App Integration for real-time agent tracking, payments, and notifications.
                                        </>
                                    }
                                    icon={<EnterpriseIcons.Real2 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Role-Based Access Control in Collections with biometric login and IMEI-based authentication.                                        </>
                                    }
                                    icon={<EnterpriseIcons.Real3 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Data Encryption in Financial Services for secure transactions.                                       </>
                                    }
                                    icon={<EnterpriseIcons.Real4 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Seamless Legacy System Integration with APIs for banking operations.                                       </>
                                    }
                                    icon={<EnterpriseIcons.Real5 />}
                                />

                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Multi-Channel Communication in Debt Management to enhance borrower engagement.                                  </>
                                    }
                                    icon={<EnterpriseIcons.Real6 />}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <AOSWrapper>
                <TechStackSection title='Our Technology Stack' techStackData={techStackRealEstateData} />
            </AOSWrapper>

            <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
                <div className="container mx-auto">
                    <div
                        className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                            }`}
                    >
                        <div className={`${style.grid.span(5)} text-white self-stretch`}>
                            <div className="sticky top-[200px]">
                                <h2 className="">
                                    Features Delivered
                                </h2>
                                <p>
                                    These advanced capabilities were powered by Seasia’s custom software development services, ensuring scalability, compliance, and seamless user experience
                                </p>
                            </div>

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

                <h2 className="sm:text-center sm:max-w-[90%]  sm:mx-auto">Transforming Collections with <span className="text-primary"> Seasia’s Expertise</span></h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[70%] mx-auto">
                    With ENCollect Phoenix, Seasia Infotech successfully demonstrated how digital transformation in debt collection can revolutionize BFSI recovery systems. From loan segmentation and treatment plans to role-based access control in collections, our solution empowered Enterprise Tiger with secure, scalable, and intelligent debt recovery.
                </p>
                <p className="sm:mt-4 mb-5 w-full sm:text-center font-bold mx-auto">
                    Looking for the best software for tracking overdue payments?
                </p>

                <div className="sm:text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Let’s Connect Further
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
