import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import * as Teachercoolicons from "../custom-jdbc-driver-development/simba";
import Link from "next/link";
import Image from "next/image";
import FeatureList from "../components/FeatureList";
import FlexiCard from "../components/FlexiCard";
import ProvedChips from "../components/ProvedChips";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import Feature from "../components/Feature";
import HeroSection from "../components/HeroSection";
import ProjectOverview from "../components/ui/ProjectOverview";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";


import {
    chipsData,
    caseStudiesData,
    healthcareData,


} from "../data/simba";
import Bulletsection from "../components/Bulletsection";
import { Heading3 } from "lucide-react";


export default function ArtificialIntelligenceConsulting() {
    const techStackNlpConputerVisionData = [
        {
            category: "",
            items: [
                { name: "Java", icon: "/images/icons/java.svg" },
                { name: "SDK", icon: "/images/icons/sdk.svg" },
                { name: "JSON parsing", icon: "/images/icons/jsonParsing.svg" },
                { name: "JDBC", icon: "/images/icons/jdbc.svg" },
                { name: "SQL", icon: "/images/icons/sql.svg" },
                { name: "Logging frameworks", icon: "" },
            ],
        },
    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/simba-new.jpg"
                split
                imageBleed
                title={`Custom JDBC Driver for Seamless<span class='text-primary'> API Data Connectivity</span>`}
                paragraph="Even though most enterprises increasingly rely on API-driven ecosystems, most BI tools cannot natively interpret JSON-based REST outputs. For one of our clients, this gap resulted in inconsistent analytics workflows, heavy manual intervention, and performance bottlenecks. Seasia Infotech engineered a high-performance custom JDBC driver using the Simba SDK to enable BI tools to query API data just like a relational database. "

                buttonText="Explore Enterprise Solutions"
                buttonLink="/contact"
                paddingY="2xl:py-7 py-16"
            />
            {/* <div className={style.spacer.base}></div> */}
            <section className="px-2 xl:px-10">

                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Overview"
                    paragraphs={[
                        "Simba JDBC is a custom-built data connector designed to bridge the gap between REST APIs and analytics platforms. The client required a unified, secure, and scalable JDBC driver capable of reading API-generated JSON and exposing it as schema, tables, and columns that make API data behave like a fully query-able database.  ",
                        "The solution was engineered to load data only when required, ensuring high performance, reduced memory consumption, and smooth connectivity with popular BI tools. "
                    ]}
                    industryLabel="INDUSTRY"
                    industryName="Data Connectivity / Software Tools"
                    durationLabel="PROJECT DURATION"
                    durationValue={`1 year`}
                    mainImage="/images/simba2.png"
                />
            </section>

            <section className="bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Project Scope & Challenges </h2>
                    
                    <Feature
                        title="Challenges Encountered"
                        linkText=""
                        linkHref=""
                        caseStudies={caseStudiesData}
                    />
                    <p className="text-center mt-5 sm:max-w-[65%] sm:mx-auto"> <span className="font-bold">User requirement:</span> connect BI tools to REST APIs with the same ease as connecting to MySQL or Postgres. </p>
                </div>
            </section>
            <section className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
                <div className="container mx-auto">
                    <div className=" backdrop-blur-lg shadow-2xl bg-black/10 px-3 2xl:p-20">
                        <h2 className="text-center text-white">
                        Seasia’s Solution
                        </h2>
                       
                        <p className="text-center text-white  sm:mx-auto" >Seasia engineered a robust and optimized JDBC driver using the Simba SDK, purpose-built for reading JSON responses from REST APIs.</p>
                        <p className="text-center sm:mx-auto font-bold text-white">Highlights of Our Solution</p>
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={""}
                                   
                                    icon={<Teachercoolicons.Teacher1 />}
                                    description="Built a custom JDBC driver that directly consumes REST API data. "
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={""}
                                    description="Converted JSON nodes into relational structures (schemas, tables, columns). "
                                    icon={<Teachercoolicons.Teacher2 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    description="Implemented on-demand loading so only required data is fetched during query execution.  
"
                                    icon={<Teachercoolicons.Teacher3 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item  border-[#434343]`}>
                                <FlexiCard
                                    title={""}
                                  description="Developed custom parsing and metadata detection for fields, types, hierarchies, and nested elements. "
                                    icon={<Teachercoolicons.Teacher4 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item  `}>
                                <FlexiCard
                                   
                                   description="Optimized performance by eliminating 
unnecessary API calls and avoiding
full payload downloads.  "
                                    icon={<Teachercoolicons.Teacher5 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item  `}>
                                <FlexiCard
                                   
                                    description={`Ensured seamless integration with Tableau and other leading BI tools.  `}
                                    icon={<Teachercoolicons.Teacher6 />}
                                />
                            </div>
                           
                        </div>
                        {/* <div>
                            <p className="text-white sm:mx-auto sm:text-center mt-2 sm:mt-16">TeacherCool now operates as a competitive EdTech marketplace capable of expanding globally.</p>
                        </div> */}
                    </div>
                </div>
            </section>
        
            <AOSWrapper>
                <TechStackSection title='Tools & Technologies We Leverage' techStackData={techStackNlpConputerVisionData} />
            </AOSWrapper>
          
<section>
    <Bulletsection {...healthcareData} />
</section>
            <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-3 2xl:px-0">

                <h2 className="sm:text-center sm:max-w-[70%]  sm:mx-auto">Bring Your API Data to 
                Life with<span className="text-primary"> Custom Connectivity Solutions</span></h2>
               
                <p className="sm:mt-2 mb-5 w-full sm:text-center sm:max-w-[70%] mx-auto">
                Whether you're dealing with REST APIs, JSON feeds, or complex data streams, Seasia builds custom JDBC/ODBC connectors that deliver real-time, high-performance access for analytics, BI, and enterprise applications. 
                </p>
                <div className="sm:text-center mt-7">
                    <Link href="/contact" className="btn bg-white btn-outline">
                    Build Connector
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
