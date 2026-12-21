import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import Link from "next/link";
import Image from "next/image";
import * as styleHome from "../components/primitives/home";
import FlexiCard from "../components/FlexiCard";
import ProvedChips from "../components/ProvedChips";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import Feature from "../components/Feature";
import HeroSection from "../components/HeroSection";
import Bulletsection from "../components/Bulletsection";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
import ComplianceSection from "../components/ComplianceSection";

import {
    chipsData,
    caseStudiesData,
    healthcareData,


} from "../data/quick-data"
import ProjectOverview from "../components/ui/ProjectOverview";

export default function ArtificialIntelligenceConsulting() {
    const techStackHealthBenifitData = [
        {
            category: "Frontend",
            items: [
                { name: "Angular", icon: "/images/icons/angular.svg" },
            ],
        },
        {
            category: "Backend",
            items: [
                { name: "Java", icon: "/images/icons/java.svg" },
                { name: "Spring", icon: "/images/icons/spring.svg" },
            ],
        },
        {
            category: "Database",
            items: [
                { name: "Oracle", icon: "/images/icons/oracle-icon.svg" },
                { name: "Sql", icon: "/images/icons/sql.svg" },
            ],
        },
        {
            category: "Architecture",
            items: [
                { name: "Microservices-based insurance software", icon: "/images/icons/microServiceInsurance.svg" },
            ],
        },
    ];
    const listItems = [
        "100% tax‑deductible employer contributions, delivering measurable cost savings in line with Canadian regulations ",
        "Centralized application portal for reporting, enrolment, funding, and financial management ",
        "Support for both “cheque‑based” and electronic payment processing ",
        "Seamless claims submission via web application and mobile app ",
        "Unified dashboards with extensive details for business stakeholders ",

    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/quick.webp"
                title={`Streamline Insurance Workflows with<span class='text-primary'> Health Management System</span>`}
                paragraph="The Health Management System (HMS) is a next-generation insurance claims management software designed to digitize the entire insurance lifecycle. From claim initiation to adjudication, reimbursements, and reporting, HMS simplifies every backend process into one secure, intelligent platform."
                item={'The result:'}
                paragraph1={'faster claim settlements, automated insurance workflows, and greater transparency for insurers, companies, and cardholders.'}
                buttonText="Talk to ERP Experts"
                buttonLink="/contact"
                paddingY="2xl:py-7 py-16"
            />
            {/* <div className={style.spacer.base}></div> */}
            <section className="px-2 xl:px-10">
                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Project Overview"
                    paragraphs={[
                        "Quikcard, Canada’s leading health benefits provider, required a comprehensive claim settlement system for settlement of claims about health, dental, vision, and wellness to unify claim management, policy plans, and cardholder oversight. Their legacy desktop-based Oracle system slowed efficiency and scalability.", "Seasia developed a modern healthcare CRM platform that digitized end-to-end claim processing. From customizable insurance plans to real-time adjudication and complex reimbursement calculations, the platform delivers automation, transparency, and scalability. The migration was from a legacy Desktop application to a platform built on the Java Spring Angular architecture, using a microservices-based ERP solution.",

                    ]}
                    industryLabel="INDUSTRY"
                    industryName="InsurTech / Health & Wellness"
                    durationLabel="PROJECT DURATION"
                    durationValue={`7 Years`}
                    mainImage="/images/quickcard.png"
                />


            </section>

            <section className="bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Project Scope & Challenges</h2>
                    <p className="text-center mt-2">Before HMS adoption, Quikcard faced several pain points:</p>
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
                            data-aos-delay="200">Seasia collaborated closely with Quikcard to deliver an enterprise health insurance ERP solution that:</p>
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="200">
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            {" "}
                                            Automated claim initiation, adjudication, and settlement workflows.
                                        </>
                                    }
                                    icon={<Icons.Q1 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="300">
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Enabled custom insurance software development for flexible, tailored insurance plans.
                                        </>
                                    }
                                    icon={<Icons.Q2 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="400">
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Integrated real-time claims processing software with accuracy-driven adjudication."
                                    }
                                    icon={<Icons.Artha3 />}
                                />
                            </div>

                            <div className={`${style.grid.span(6)} text-white legacy-item`} data-aos="fade-up"
                                data-aos-delay="500">
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Embedded role-based access and secure workflows for transparency."
                                    }
                                    icon={<Icons.Q4 />}
                                />
                            </div>
                            <div className={`${style.grid.span(6)} text-white legacy-item`} data-aos="fade-up"
                                data-aos-delay="600">
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Modernized the system by moving away from the legacy Desktop app to an enterprise portal using Java, Spring, and Angular"
                                    }
                                    icon={<Icons.Q5 />}
                                />
                            </div>


                        </div>
                    </div>
                </div>
            </section>
            <section data-scroll-section className={`2xl:bg-[url('/images/bgCompliance.svg')] bg-center bg-no-repeat bg-contain backgroundPosition-[center]`}>
                <div className="-mt-10">
                    <ComplianceSection />
                </div>
                <section className="py-14 ">
                    <div
                        className={`container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center 2xl:px-10 md:px-12 px-6`}
                    >

                        <div className="border-12 border-[#337BFF1A] bg-white 2xl:p-7 p-5 shadow-sm lg:-mr-24 relative z-10">
                            <h3 className="text-2xl md:text-3xl font-bold leading-snug mb-6">
                                Business & User Benefits
                            </h3>

                            <ul className="list-disc space-y-2 text-gray-700 text-sm mb-6 ">
                                {listItems.map((item, index) => (
                                    <li key={index} className="flex gap-2 items-center">

                                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path fillRule="evenodd" clip-rule="evenodd" d="M6.75 13.5C7.63642 13.5 8.51417 13.3254 9.33311 12.9862C10.1521 12.647 10.8962 12.1498 11.523 11.523C12.1498 10.8962 12.647 10.1521 12.9862 9.33311C13.3254 8.51417 13.5 7.63642 13.5 6.75C13.5 5.86358 13.3254 4.98583 12.9862 4.16689C12.647 3.34794 12.1498 2.60382 11.523 1.97703C10.8962 1.35023 10.1521 0.853032 9.33311 0.513813C8.51417 0.174594 7.63642 -1.32087e-08 6.75 0C4.95979 2.66762e-08 3.2429 0.711159 1.97703 1.97703C0.711159 3.2429 0 4.95979 0 6.75C0 8.54021 0.711159 10.2571 1.97703 11.523C3.2429 12.7888 4.95979 13.5 6.75 13.5ZM6.576 9.48L10.326 4.98L9.174 4.02L5.949 7.88925L4.28025 6.21975L3.21975 7.28025L5.46975 9.53025L6.05025 10.1108L6.576 9.48Z" fill="#4284F4" />
                                        </svg>

                                        {item}
                                    </li>
                                ))}
                            </ul>

                        </div>

                        <div className="w-full h-full z-0">
                            <Image
                                src="/images/healthArchitech.png"
                                alt="Agile section image"
                                width={400}
                                height={400}
                                className="w-full h-auto object-cover"
                            />
                        </div>


                    </div>
                </section>
            </section>




            <AOSWrapper>
                <TechStackSection title="Tech Stack We Utilized" techStackData={techStackHealthBenifitData} />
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
                    data-aos-delay="300">Reimagining<span className="text-primary">  Insurance Claim </span> Settlement with Real-Time HMS </h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:w-[80%] mx-auto" data-aos="fade-up"
                    data-aos-delay="600">
                    Seasia empowered Quikcard to move from legacy inefficiencies to a modern digital claims management solution for insurers. The HMS improved claim automation, policy flexibility, and operational transparency, giving insurers a reliable and scalable platform for long-term growth.
                </p>

                <div className="sm:text-center  mt-5" data-aos="fade-up"
                    data-aos-delay="900"
                >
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
