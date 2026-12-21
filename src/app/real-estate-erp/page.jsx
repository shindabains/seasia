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
//     title: "ERP System for Real Estate Rentals - Portfolio - Seasia Infotech",
//     description: "A custom-built ERP system for real estate firms that helps manage tenant applications, background checks, move-ins, cashflows, bank reconciliations, & more.",
// };

import {
    chipsData,
    caseStudiesData,
    healthcareData,


} from "../data/port-real-data"
import ProjectOverview from "../components/ui/ProjectOverview";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
export default function ArtificialIntelligenceConsulting() {
    const techStackRealEstateData = [
        {
            category: "Frontend",
            items: [
                { name: "HTML5", icon: "/images/icons/html.svg" },
                { name: "CSS3", icon: "/images/icons/css.svg" },
                { name: "jQuery", icon: "/images/icons/jquery.svg" },
                { name: "MVC4", icon: "/images/icons/mvc.svg" },
            ],
        },
        {
            category: "Backend",
            items: [
                { name: ".NET Framework 4.0", icon: "/images/icons/dotNet.svg" },
                { name: "ADO.Net", icon: "/images/icons/adoNet.svg" },
                { name: "Windows Services", icon: "/images/icons/windows.svg" },
                { name: "C#", icon: "/images/icons/cHash.svg" },
            ],
        },
        {
            category: "Database",
            items: [
                { name: "SQL Server 2012", icon: "/images/icons/sqlServer.svg" },
            ],
        },
        {
            category: "IDE",
            items: [
                { name: "Microsoft Visual Studio 2010", icon: "/images/icons/microsoftVisual.svg" },
            ],
        },
    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/port-real-new.jpg"
                split
                imageBleed
                title={`Transform<span class='text-primary'> Property Management </span> with Powerful Real Estate ERP`}
                paragraph="Real Estate ERP is a next-generation property management solution built to eliminate inefficiencies and bring simplicity to real estate operations. From tenant lifecycle automation to lease management and accounting, it unifies every aspect of property administration into one intelligent platform."
                buttonText="Connect with Experts"
                item="The result:"
                paragraph1=" faster operations, fewer errors, and smarter decision-making for property managers, landlords, and real estate firms of all sizes. "
                buttonLink="/contact"
                paddingY="2xl:py-7 py-16"
            />
            <div className={style.spacer.base}></div>
            <section className="px-2 xl:px-10">

                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Project Overview"
                    paragraphs={[
                        "Mainstreet Equity Corporation needed a comprehensive Rental Property Management Software to unify property, lease, and tenant operations. Manual workflows and fragmented tools slowed growth and efficiency.", "Seasia built a custom Real Estate ERP platform digitizing the entire tenant and lease lifecycle, covering property listings, applications, background checks, rent payments, inspections, vendor management, and accounting. The solution empowers managers with real-time reporting, automated reconciliation, and scalable modules. With integrated Real Estate Reporting and Analytics Software, stakeholders gain actionable insights into occupancy, collections, and portfolio performance.",

                    ]}
                    industryLabel="INDUSTRY"
                    industryName="PropTech /
Real Estate"
                    durationLabel="PROJECT DURATION"
                    durationValue={`2 Years`}
                    mainImage="/images/real-estate-port.png"
                />


            </section>



            <section className="bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Project Scope & Challenges</h2>
                    <p className="text-center mt-2">Before ERP adoption, Mainstreet faced multiple operational bottlenecks that blocked efficiency and growth:</p>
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
                        <p className="text-center text-white  sm:mx-auto" >Seasia partnered with stakeholders to reimagine operations and delivered an end-to-end Real Estate ERP system that:</p>
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            {" "}
                                            Automated lease management software workflows, including applications, approvals, and renewals.
                                        </>
                                    }
                                    icon={<Icons.Real1 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Embedded tenant management system features like credit/background checks via third-party APIs.
                                        </>
                                    }
                                    icon={<Icons.Real2 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Streamlined rent collection and EFT processing, reducing manual intervention.                                        </>
                                    }
                                    icon={<Icons.Real3 />}
                                />
                            </div>

                            <div className={`${style.grid.span(6)} text-white legacy-item`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Enabled role-based access and reporting dashboards for transparency and compliance.                                        </>
                                    }
                                    icon={<Icons.Real4 />}
                                />
                            </div>
                            <div className={`${style.grid.span(6)} text-white legacy-item`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Integrated property accounting software modules with vendor, purchase order, and invoicing support.                                        </>
                                    }
                                    icon={<Icons.Real5 />}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <AOSWrapper>
                <TechStackSection title='Our Technology Stack' techStackData={techStackRealEstateData} />
            </AOSWrapper>
            <section>
                <Bulletsection {...healthcareData} />;
            </section>
            <section className="bg-[url('/images/cta-bg.webp')] py-20 px-3 2xl:px-0">

                <h2 className="text-center sm:max-w-[90%]  sm:mx-auto">Reimagining<span className="text-primary"> Property Management </span> with Real-Time ERP</h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[70%] mx-auto">
                    Seasia empowered Mainstreet Equity Corporation to move from fragmented processes to a digitally integrated real estate ERP solution. The system improved tenant management, financial automation, and operational transparency, giving property managers a reliable and scalable tool for long-term growth.
                </p>
                <p className="sm:mt-4 mb-5 w-full sm:text-center font-bold mx-auto">
                    Looking for the best ERP system for property management companies?
                </p>

                <div className="text-center  mt-5">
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
