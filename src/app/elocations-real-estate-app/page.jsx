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
import ProjectOverview from "../components/ui/ProjectOverview";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
// export const metadata = {
//     title: "Data-driven Discovery of Locations Using Our Real Estate App",
//     description: "From discovering cities & combining filters to renting locations online & watching competitors get more things done with our comprehensive real estate app.",
// };
import ProjectOverview2 from "../components/ui/ProjectOverview2";
import {
    chipsData,
    caseStudiesData,
    healthcareData,
} from "../data/elocation-data"

export default function ArtificialIntelligenceConsulting() {
    const techStackElocationData = [
        {
            category: "Frontend",
            items: [
                { name: "Angular", icon: "/images/icons/angular.svg" },
                { name: "React", icon: "/images/icons/react-native.svg" },
            ],
        },
        {
            category: "Backend",
            items: [
                { name: "", icon: "/images/icons/nodejs.svg" },
                { name: "Python", icon: "/images/icons/python.svg" },
            ],
        },
        {
            category: "Database",
            items: [
                { name: "PostgreSQL", icon: "/images/icons/postgresql.svg" },
            ],
        },
        {
            category: "Mapping Integration",
            items: [
                { name: "OpenStreetMap", icon: "/images/icons/openStreet.svg" },
            ],
        },
        {
            category: "Cloud Infrastructure",
            items: [
                { name: "", icon: "/images/icons/aws.svg" },
            ],
        },

        {
            category: "Architecture",
            items: [
                { name: "Microservices", icon: "/images/icons/microServiceInsurance.svg" },
                { name: "REST APIs", icon: "/images/icons/restApi.svg" },
            ],
        },
    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/elocation-new.jpg"
                split
                imageBleed
                title={`E-Locations: Redefining Store Location Discovery Through<span class='text-primary'> End-to-End App Security </span> `}
                paragraph="At the forefront of real estate technology solutions, Seasia Infotech developed a powerful data-driven E-locations real estate app that empowers businesses to make smarter location decisions. Built for global property search and analytics, this intelligent store location discovery platform allows enterprises to explore, compare, and select properties with ease.
"
                //item="The result:"
                paragraph1="Featuring advanced real estate data analytics, interactive mapping, and robust filters, E-Locations helps users analyze 80,000+ stores across 3,000+ cities, transforming data into actionable real estate insights."
                buttonLink="/contact"
                buttonText={"Talk to Our Experts Now"}
                 paddingY="2xl:py-7 py-16"
            />
            {/* <div className={style.spacer.base}></div> */}

            <section className="px-2 xl:px-10">

                <ProjectOverview2
                    title="Project Overview"
                    paragraphs={[
                        "Our client envisioned a global property search platform that brings together real-time property data, visual mapping, and analytics into one place.",
                        "Seasia Infotech developed a powerful real estate SaaS solution that empowers users to:"
                    ]}
                    industryLabel="INDUSTRY"
                    industryName="Real Estate"
                    durationLabel="PROJECT DURATION"
                    durationValue="1 Year"
                    mainImage="/images/elocation2.png"
                    listItems={[
                        "Search and filter properties across cities, streets, and brands worldwide.",
                        "View detailed insights, including current tenants, size, status, and historic data. ",
                        "Visualize store locations using dynamic, zoom-enabled maps.",
                        "Track competitor activity and brand expansions with ease."
                    ]}
                    closingParagraph="The result is a custom property listing and mapping app that turns complex real estate data into actionable intelligence. "
                />
            </section>
            <section className="bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Project Scope & Challenges</h2>
                    <p className="text-center mt-2 sm:mx-auto sm:max-w-[60%]">E-Locations wanted to revolutionize how real estate data is discovered and used. However, achieving global coverage and real-time insights came with significant challenges:</p>
                    <Feature
                        title="Business Challenge"
                        linkText=""
                        linkHref=""
                        caseStudies={caseStudiesData}
                    />
                    <p className="text-center mt-2 sm:mx-auto ">These challenges demanded more than a typical real estate app development approach. They required a robust data intelligence framework capable of managing scale and complexity.</p>
                </div>
            </section>
            <section className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
                <div className="container mx-auto">
                    <div className=" backdrop-blur-lg shadow-2xl bg-black/10 px-3 2xl:p-20">
                        <h2 className="text-center text-white">
                            Seasia’s Solution
                        </h2>
                        <p className="text-center text-white  sm:mx-auto" >Seasia Infotech engineered a comprehensive real estate software solution that combines scalability, precision, and usability. Our approach focused on delivering a seamless user experience backed by deep analytics and strong architecture. </p>
                        <p className="fonot-bold text-center sm:mx-auto text-white"> Here’s how we did it: </p>
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Global Search & Smart Filters"}
                                    description={
                                        <>
                                            {" "}
                                            We built a unified search engine allowing users to explore properties by country, city, street, or brand - with the ability to combine filters for tailored results.                                       </>
                                    }
                                    icon={<Icons.Elocation5 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Rich Property Data Dashboard"}
                                    description={
                                        <>
                                            Each listing comes with detailed information, including address, size, tenants (current and former), rent status, and footfall metrics, providing a complete context for decision-making.                                  </>
                                    }
                                    icon={<Icons.Elocation6 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Interactive Map Visualization"}
                                    description={
                                        <>
                                            Integrated with OpenStreetMap, the map enables users to zoom across countries, regions, and cities, supporting high-level strategy and local insights simultaneously.                          </>
                                    }
                                    icon={<Icons.Elocation7 />}
                                />
                            </div>

                            <div className={`${style.grid.span(6)} text-white legacy-item  border-[#434343]`}>
                                <FlexiCard
                                    title={"Large-Scale Data Management"}
                                    description={
                                        <>
                                            We designed a scalable backend framework to efficiently process and manage millions of property data points, ensuring real-time updates and reliable performance across the platform.                             </>
                                    }
                                    icon={<Icons.Elocation8 />}
                                />
                            </div>
                            <div className={`${style.grid.span(6)} text-white legacy-item  border-[#434343]`}>
                                <FlexiCard
                                    title={"Real-Time Analytics & Reporting"}
                                    description={
                                        <>
                                            The app generates insightful reports and trend analyses to help marketing and real estate teams make informed, data-driven decisions.                                   </>
                                    }
                                    icon={<Icons.Elocation9 />}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            <AOSWrapper>
                <TechStackSection title='Our Technology Stack' techStackData={techStackElocationData} />
            </AOSWrapper>

            <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
                <div className="container mx-auto">
                    <div
                        className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                            }`}
                    >
                        <div className={`${style.grid.span(5)} text-white self-stretch`}>
                            <div className="sticky top-[200px]">
                                <h2>
                                    Key outcomes include
                                </h2>
                                <p className="sm:max-w-[80%]">In short, what once took weeks of research can now be accomplished in minutes, all thanks to a data-driven real estate platform built for scale and intelligence.</p>
                            </div>

                        </div>
                        <div className={`${style.grid.span(7)} text-white`}>
                            <ProvedChips data={chipsData} />
                        </div>
                    </div>
                </div>
            </section>
            <section>
                <Bulletsection {...healthcareData} />
            </section>
            <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-3 2xl:px-0">

                <h2 className="sm:text-center sm:max-w-[90%] sm:mx-auto">Building a Smarter Future in Real Estate</h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[80%] mx-auto">
                    The E-Locations project is a testament to Seasia’s capability as one of the best real estate app development companies in India. By blending real estate data analytics, visualization, and intelligent automation, we’ve built a solution that empowers global enterprises to make confident, data-backed location choices.
                </p>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[70%] mx-auto">
                    At Seasia, we continue to push the boundaries of real estate software solutions, developing intelligent, scalable, and secure systems that redefine how property decisions are made.
                </p>

                <p className="sm:mt-4 mb-5 w-full sm:text-center font-bold mx-auto">
                    Ready to create your own data-driven real estate platform?
                </p>

                <div className="sm:text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Talk to Our Experts Today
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
