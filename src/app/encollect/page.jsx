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
import Boldresult from "../components/Boldresult";
// export const metadata = {
//     title: "Digital Transformation Services | Smart Automation Solutions",
//     description: "Empower your business with Digital Transformation Services and Smart Automation Solutions designed to streamline operations and enhance agility.",
// };
import ProjectOverview from "../components/ui/ProjectOverview";
import {
    chipsData,
    caseStudiesData,
    healthcareData,


} from "../data/encollect-data";


export default function ArtificialIntelligenceConsulting() {
    return (
        <main>
            <HeroSection
                imageSrc="/images/encollect-new.jpg"
                split
                imageBleed
                title={`Digital<span class='text-primary'> Transformation in Debt Collections</span> with ENCollect `}
                paragraph="Seasia Infotech partnered with Enterprise Tiger to deliver ENCollect Phoenix, a next-gen debt collection software that redefines recovery processes for the BFSI industry. By embedding automation, real-time analytics, and secure workflows, this digital transformation in debt collection project streamlined operations, reduced costs, and improved compliance. With intelligent segmentation, multi-channel communication, and secure data handling, Seasia created a future-ready platform for BFSI digital solutions. "
                // item="The result:"
                // paragraph1=" faster design cycles, reduced costs, brand consistency, and a scalable branding design software trusted by organizations to deliver unique team identities. "
                buttonText="Book a Consultation"
                buttonLink="/contact"
                paddingY="2xl:py-7 py-16"
            />
            <div className={style.spacer.base}></div>
            <section className="px-2 xl:px-10">

                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Project Overview"
                    paragraphs={[
                        "Our client, Sumeru Enterprise Tiger Business Solutions Pvt. Ltd., a BFSI-focused digital solutions provider, needed an advanced debt collection software to overcome inefficiencies in recovery processes. The goal was to create a platform that not only improved collection efficiency but also elevated compliance, security, and customer satisfaction. ",

                    ]}
                    industryLabel="INDUSTRY"
                    industryName="BFSI / FinTech "
                    durationLabel="PROJECT DURATION"
                    durationValue={`1 Year`}
                    mainImage="/images/encollect2.png"
                />


            </section>



            <section className="bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Business Challenges</h2>
                    <p className="text-center mt-2">Traditional debt collection systems posed significant roadblocks:</p>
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
                                            Automated Segmentation & Loan Treatment Plans for efficient recovery.
                                        </>
                                    }
                                    icon={<Icons.En5 />}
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
                                    icon={<Icons.En6 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Role-Based Access Control in Collections with biometric login and IMEI-based authentication."
                                    }
                                    icon={<Icons.En7 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item  border-[#434343]`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Data Encryption in Financial Services for secure transactions."
                                    }
                                    icon={<Icons.En8 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item  border-[#434343]`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Seamless Legacy System Integration with APIs for banking operations."
                                    }
                                    icon={<Icons.En9 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item  border-[#434343]`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Multi-Channel Communication in Debt Management to enhance borrower engagement."
                                    }
                                    icon={<Icons.En10 />}
                                />
                            </div>


                        </div>
                    </div>
                </div>
            </section>
            <section className="py-20 ">
                <div className="container mx-auto text-center">
                    <h2>Tech Stack We Utilized</h2>
                    {/* <p>We use a modern, powerful tech stack to build best-in-class Node.js applications.</p> */}
                    <div className="mt-5 sm:mt-10 px-3 2xl:px-0">
                        <Image
                            src="/images/en-tech.svg"
                            alt="Tech Ecosystem"
                            className="mx-auto w-full"
                            width={1200}
                            height={600}
                        />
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
                            <div className="sticky top-[200px]">
                                <h2 >
                                    Features Delivered
                                </h2>
                                <p className="sm:max-w-[80%]">Our client, Sumeru Enterprise Tiger Business Solutions Pvt. Ltd., a BFSI-focused digital solutions provider, needed an advanced debt collection software to overcome inefficiencies in recovery processes. The goal was to create a platform that not only improved collection efficiency but also elevated compliance, security, and customer satisfaction.</p>
                            </div>

                        </div>
                        <div className={`${style.grid.span(7)} text-white `}>
                            <ProvedChips data={chipsData} />
                        </div>
                    </div>
                </div>
            </section>
            <section>
                <Boldresult {...healthcareData} />
            </section>
            <section className="bg-[url('/images/cta-bg.webp')] py-20 px-3 2xl:px-0">

                <h2 className="text-center sm:max-w-[70%]  sm:mx-auto">Transforming Collections with <span className="text-primary">Seasia’s Expertise</span> </h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[70%] mx-auto">
                    With ENCollect Phoenix, Seasia Infotech successfully demonstrated how digital transformation in debt collection can revolutionize BFSI recovery systems. From loan segmentation and treatment plans to role-based access control in collections, our solution empowered Enterprise Tiger with secure, scalable, and intelligent debt recovery.
                </p>
                <p className="sm:mt-4 mb-5 w-full sm:text-center font-bold mx-auto">
                    Looking for the best software for tracking overdue payments?
                </p>

                <div className="text-center  mt-5">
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
