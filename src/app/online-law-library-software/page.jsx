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
//     title: "AI Legal Document Management Software | Case Study - Seasia Infotech",
//     description: "Discover how Seasia Infotech used AI to build a legal document management software that automated workflows, enhanced security, and reduced legal processing time.",
// };

import {
    chipsData,
    caseStudiesData,
    healthcareData,


} from "../data/online-law"
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
import ProjectOverview from "../components/ui/ProjectOverview";
export default function ArtificialIntelligenceConsulting() {
    const techStackOnlineLawData = [
        {
            category: "Frontend",
            items: [
                { name: "ReactJs", icon: "/images/icons/react-native.svg" },
                { name: "Angular", icon: "/images/icons/angular.svg" },
            ]
        },
        {
            category: "Backend",
            items: [
                { name: "Laravel", icon: "/images/icons/laravel.svg" },
                { name: ".NET Core", icon: "/images/icons/dotNet.svg" },
            ],
        },
        {
            category: "Database",
            items: [
                { name: "PostgreSQL", icon: "/images/icons/postgresql.svg" },
                { name: "MySQL", icon: "/images/icons/mySql.svg" },
            ],
        },
        {
            category: "Integrations",
            items: [
                { name: "AI Search Engines", icon: "/images/icons/aiSearchEngine.svg" },
                { name: "Notification Systems", icon: "/images/icons/notificationSystem.svg" },
                { name: "Cloud Storage", icon: "/images/icons/cloudStorage.svg" },
            ],
        },
    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/onlinelaw-new.jpg"
                split
                imageBleed
                title={`The Online Law Library Software<span class='text-primary'> Transforming Legal Research</span>`}
                paragraph="Seasia Infotech developed a digital law library solution that reimagines how law firms, researchers, and students access statutes, case laws, and legal references. This next-gen online law library software centralizes resources, enables advanced search, and reduces research time by up to 50%. By combining scalability, AI-driven insights, and secure access, this legal research software empowers professionals to make faster, smarter, and more accurate decisions."
                buttonText="Innovate Legal Tech"
                buttonLink="/contact"
               paddingY="2xl:py-7 md:py-16 py-6"
            />
            {/* <div className={style.spacer.base}></div> */}
            <section className="2xl:px-2 lg:px-4 px-6 xl:px-10">

                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Project Overview"
                    paragraphs={[
                        "Jay Kay Infotech needed a cloud-based legal research platform for law firms that could unify case laws, statutes, and documents in one system. Traditional methods were manual, inconsistent, and time-consuming, limiting productivity and accessibility.", "The project was envisioned not just as a resource portal but as a custom law library software development service that would modernize how professionals, researchers, and students interact with legal information.",

                    ]}
                    industryLabel="INDUSTRY"
                    industryName="Law firms"
                    durationLabel="PROJECT DURATION"
                    durationValue={`6 months
                        `}
                    mainImage="/images/law.png"
                />
            </section>
            <section className="bg-[url('/images/feature-bg.webp')] bg-no-repeat 2xl:py-20 lg:py-10 py-6 2xl:bg-cover bg-contain">
                <div className="2xl:py-20 lg:py-12 py-8 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Business Challenge</h2>
                    <p className="text-center mt-2 px-4 sm:px-0">Before Seasia’s intervention, legal professionals faced:</p>
                    <Feature
                        title="Business Challenge"
                        linkText=""
                        linkHref=""
                        caseStudies={caseStudiesData}
                    />
                </div>
            </section>
            <section className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed 2xl:py-20 md:py-10 py-8" data-aos="fade-up">
                <div className="container mx-auto">
                    <div className=" backdrop-blur-lg shadow-2xl bg-black/10 px-3 2xl:p-20" data-aos="zoom-in"
                        data-aos-duration="700">
                        <h2 className="text-center text-white" data-aos="fade-down"
                            data-aos-delay="100">
                            Seasia’s Solution
                        </h2>
                        <p className="text-center text-white sm:w-[70%] sm:mx-auto" data-aos="fade-up"
                            data-aos-delay="200">Seasia applied its LegalTech solutions expertise to design a modern law firm software solution by:</p>
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="200">
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            {" "}
                                            Conducting requirement workshops with lawyers and researchers.
                                        </>
                                    }
                                    icon={<Icons.Law5 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="300">
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Designing a digital law library with AI-powered search and indexing.
                                        </>
                                    }
                                    icon={<Icons.Law6 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="400">
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Developing legal document management tools with tagging, annotation, and versioning."
                                    }
                                    icon={<Icons.Law7 />}
                                />
                            </div>

                            <div className={`${style.grid.span(6)} text-white legacy-item`} data-aos="fade-up"
                                data-aos-delay="500">
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Enabling role-based access controls for lawyers, students, and administrators."
                                    }
                                    icon={<Icons.Law8 />}
                                />
                            </div>
                            <div className={`${style.grid.span(6)} text-white legacy-item`} data-aos="fade-up"
                                data-aos-delay="600">
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Adding analytics dashboards to track usage, trends, and efficiency."
                                    }
                                    icon={<Icons.Law9 />}
                                />
                            </div>

                        </div>
                    </div>
                </div>
            </section>

            <AOSWrapper>
                <TechStackSection techStackData={techStackOnlineLawData} />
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
            <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-6 2xl:px-0" data-aos="fade-up">
                <h2 className="sm:text-center " data-aos="fade-up"
                    data-aos-delay="300">Transforming <span className="text-primary">Legal Research</span> with Seasia’s Expertise</h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:w-[80%] mx-auto" data-aos="fade-up"
                    data-aos-delay="600">
                    Seasia’s consultative approach turned outdated manual research into a digital law library experience that combines advanced AI, secure legal document management, and intuitive UX. With our legal research software, professionals now work smarter, faster, and more efficiently.

                </p>
                <p className="sm:text-center font-bold" data-aos="fade-up"
                    data-aos-delay="900">Looking for a secure online platform for accessing legal references?</p>
                <div className="sm:text-center  mt-5" data-aos="zoom-in" data-aos-delay="1100">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Connect with Seasia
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
