import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import * as SolarIcons from "./solarIcons";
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

import {
    chipsData,
    caseStudiesData,


} from "../data/truck-parking-management-software";
import ProjectOverview from "../components/ui/ProjectOverview";

export default function Trucklots() {
    const techStackData = [
    {
        category: "Web Frontend",
        items: [
        { name: "Angular", icon: "/images/icons/angular.svg" },
        ],
    },
    {
        category: "Backend APIs",
        items: [
        { name: ".NET Core / Mongo", icon: "/images/icons/dotNet.svg" },
        ],
    },
    {
        category: "iOS Application",
        items: [
        { name: "Swift 5.x", icon: "/images/icons/swift.svg" },
        { name: "Xcode 16.x", icon: "/images/icons/xCode.svg" },
        { name: "iOS 16 SDK compatibility", icon: "/images/icons/ios.svg" },
        ],
    },
    {
        category: "Android Application",
        items: [
        { name: "Kotlin 1.9.0", icon: "/images/icons/kotlin.svg" },
        { name: "Android Studio", icon: "/images/icons/android.svg" },
        ],
    },
    {
        category: "Database",
        items: [
        { name: "Bitnami MySQL", icon: "/images/icons/mySql.svg" },
        ],
    },
    {
        category: "Version Control",
        items: [
        { name: "Git", icon: "/images/icons/git.svg" },
        ],
    },
    {
        category: "CI/CD",
        items: [
        { name: "Automated build and deployment pipelines", icon: "/images/icons/cicd.svg" },
        ],
    },
    {
        category: "Project Management",
        items: [
        { name: "Jira", icon: "/images/icons/jiraService.svg" },
        ],
    },
    {
        category: "Documentation & Knowledge Management",
        items: [
        { name: "Confluence", icon: "/images/icons/confluence.svg" },
        ],
    },
    {
        category: "Quality Assurance",
        items: [
        { name: "Manual Testing", icon: "/images/icons/manualTesting.svg" },
        { name: "Automated Testing", icon: "/images/icons/automatedTesting.svg" },
        ],
    },
    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/casestudies/trucklots-banner.png"
                title={`Truck Parking Management Software for Multi-Location Booking & Operations`}
                paragraph="Seasia developed Trucklots, a centralized web and mobile platform designed to streamline truck parking reservations, occupancy management, and booking operations across 60+ parking locations. The solution replaced fragmented, location-specific processes with standardized digital workflows for drivers, group operators, and administrators."
                buttonText="Build Truck Parking Software"
                buttonLink="/contact"
                paddingY="2xl:py-7 py-16"
                blurEffect=""
            />
            {/* <div className={style.spacer.base}></div> */}
            <style>{`
              .trucklots-overview img,
              .trucklots-overview img[class*="object-contain"] {
                object-fit: cover !important;
                object-position: top center !important;
                padding-left: 0 !important;
                padding-right: 0 !important;
              }
              .trucklots-overview img.Ai-learn-overviewimg {
                height: calc(100% - 136px) !important;
                bottom: auto !important;
                width: 100% !important;
                object-fit: cover !important;
                object-position: top center !important;
              }
              .trucklots-overview .p-5 {
                padding-top: 0;
              }
              .trucklots-challenges .provenresultcard.card {
                min-width: 340px;
                width: 340px;
              }
              @media (min-width: 768px) {
                .trucklots-challenges .provenresultcard.card {
                  min-width: 400px;
                  width: 400px;
                }
              }
              @media (min-width: 1024px) {
                .trucklots-challenges .provenresultcard.card {
                  min-width: 420px;
                  width: 420px;
                }
              }
              @media (min-width: 1280px) {
                .trucklots-challenges .provenresultcard.card {
                  min-width: 440px;
                  width: 440px;
                }
              }
              @media (min-width: 1536px) {
                .trucklots-challenges .provenresultcard.card {
                  min-width: 480px;
                  width: 480px;
                }
              }
            `}</style>
            <section className="trucklots-overview px-2 xl:px-10">
                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Project Overview"
                    paragraphs={[
                      "Trucklots is a multi-location truck parking management software platform developed to simplify how truck parking facilities manage reservations, availability, occupancy, users, and reporting.",
                      "The client operated an expanding network of parking locations, each with growing booking volumes and operational requirements. Seasia developed a unified system that brought daily and monthly bookings, driver access, group operator workflows, administration, reporting, and centralized data management into one digital platform.",
                      "The solution was designed to support increasing transaction volumes and new parking locations without recreating separate operational processes for each site.",
                    ]}
                    industryLabel="INDUSTRY"
                    industryName="Logistics / Transportation"
                    durationLabel="PROJECT DURATION"
                    durationValue={`2 Years`}
                    mainImage="/images/casestudies/trucklots-img1.png"
                    imgClass="bg-[#1a1a1a] object-cover object-top"
                />

            </section>


            <section className="trucklots-challenges bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Project Scope & Business Challenges</h2>
 <p className="text-center mt-2 max-w-6xl mx-auto font-semibold">As the parking network expanded, location-specific booking processes became increasingly difficult to manage. The project required more than basic parking management software; the client needed a consistent operating model across dozens of locations.</p>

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
                           Solution Offered by Seasia
                        </h2>
                        <p className="text-center text-white  sm:mx-auto">Seasia designed and developed Trucklots as a centralized truck booking management system spanning web and native mobile experiences. The solution standardized booking workflows while giving operational teams real-time control over parking inventory across more than 60 locations.</p>
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Centralized Booking Management"}
                                    description={
                                        <>
                                            The platform provides one system for managing daily and monthly truck parking reservations across the client's complete parking network. Administrators can monitor and manage bookings without switching between disconnected location-specific processes.
                                        </>
                                    }
                                    icon={<SolarIcons.TrucklotsIcon8 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Standardized Booking Workflows"}
                                    description={
                                        <>
                                            Seasia implemented structured processes for new bookings, booking confirmations, daily reservations, monthly reservations, cancellations, and booking status management. This helped establish a consistent operational process across locations.
                                        </>
                                    }
                                    icon={<SolarIcons.TrucklotsIcon9 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Centralized Data Management"}
                                    description={
                                        <>
                                            Booking, availability, location, and operational records are maintained within a centralized MS SQL database, improving consistency across the platform.
                                        </>
                                    }
                                    icon={<SolarIcons.TrucklotsIcon10 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Real-Time Parking Availability"}
                                    description={
                                        <>
                                            The system provides current visibility into parking availability, occupancy, and booking status, enabling operational teams and users to make faster booking decisions.
                                        </>
                                    }
                                    icon={<SolarIcons.TrucklotsIcon11 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Driver & Group Operator Applications"}
                                    description={
                                        <>
                                            Dedicated mobile experiences were developed for truck drivers and group operators, allowing users to interact with the booking system without relying on administrative staff for every transaction.
                                        </>
                                    }
                                    icon={<SolarIcons.TrucklotsIcon12 />}
                                />
                            </div>
                             <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Reporting & Operational Insights"}
                                    description={
                                        <>
                                            The platform provides reporting capabilities covering bookings, parking occupancy, operational performance, and revenue-related information. These reports give teams better visibility into parking utilization and network performance.
                                        </>
                                    }
                                    icon={<SolarIcons.TrucklotsIcon13 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Role-Based Access"}
                                    description={
                                        <>
                                            Different user roles receive access to relevant functions based on operational responsibility, supporting separation between drivers, operators, and administrators.
                                        </>
                                    }
                                    icon={<SolarIcons.TrucklotsIcon14 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Scalable Multi-Location Architecture"}
                                    description={
                                        <>
                                            The platform architecture was designed to support additional parking facilities and increasing booking volumes without requiring separate systems for new locations.
                                        </>
                                    }
                                    icon={<SolarIcons.TrucklotsIcon15 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Continuous Quality Assurance"}
                                    description={
                                        <>
                                            Manual and automated testing were incorporated throughout the project lifecycle to validate booking workflows, platform stability, and functionality across web and mobile applications.
                                        </>
                                    }
                                    icon={<SolarIcons.TrucklotsIcon16 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item`}>
                                <FlexiCard
                                    title={"Agile Delivery & Change Management"}
                                    description={
                                        <>
                                            Because business requirements evolved throughout the engagement, Seasia followed an iterative development model supported by sprint-based delivery, regular demonstrations, continuous stakeholder feedback, structured backlog management, and change-impact assessment.
                                        </>
                                    }
                                    icon={<SolarIcons.TrucklotsIcon17 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item`}>
                                <FlexiCard
                                    title={"CI/CD-Enabled Deployment"}
                                    description={
                                        <>
                                            Automated build and deployment pipelines supported faster and more consistent releases across the development lifecycle.
                                        </>
                                    }
                                    icon={<SolarIcons.TrucklotsIcon18 />}
                                />
                            </div>
                            <div className="hidden"></div>
                        </div>
                    </div>
                </div>
            </section>

            <AOSWrapper>
                <TechStackSection
                    title="Our Tech Stack"
                    techStackData={techStackData}
                    fiveColumnExpanded
                    remainingInOneRow
                    expandLabel="View More"
                    collapseLabel="View Less"
                />
            </AOSWrapper>yu u
            <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/section-bg.png')] bg-no-repeat bg-cover bg-fixed py-20 px-3">
                <div className="container mx-auto">
                    <div
                        className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                            }`}
                    >
                        <div className={`${style.grid.span(5)} text-white   self-stretch`}>
                            <div className="sticky top-[200px] max-w-[80%]">
                                <h2 className="">
                                Features & Outcomes Delivered
                            </h2>
                            <p>
                             Through the Trucklots truck parking app development engagement, Seasia helped the client standardize booking operations across a growing parking network while reducing operational dependency on manual processes.
                            </p>
                            </div>
                            
                        </div>
                        <div className={`${style.grid.span(7)} text-white `}>
                            <ProvedChips data={chipsData} />
                        </div>
                    </div>
                </div>
            </section>
           
            <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-3 2xl:px-0">
                <h2 className="sm:text-center max-w-[90%] sm:max-w-[50%] sm:mx-auto">Looking to Digitize Multi-Location Truck Parking or Logistics Operations?</h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[55%]  mx-auto">
                Whether you need a truck parking reservation system, logistics booking platform, fleet parking solution, or multi-location operations platform, Seasia can help you centralize workflows and build the architecture required for scalable growth.
                </p>
               

                <div className="sm:text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                    Discuss Your Project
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
