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
// export const metadata = {
//     title: "GIS Mapping & Data Management For Gas Pipelines - Seasia",
//     description: "An interactive GIS mapping platform using big data analytics to provide geo-spatial data, pipeline info, service zones, and more for enhanced user insights.",
// };

import {
    chipsData,
    caseStudiesData,


} from "../data/ai-powered-sales-ecosystem-platform";
import ProjectOverview from "../components/ui/ProjectOverview";

export default function AiPoweredSalesEcosystemPlatform() {
const techStackData = [
  {
    category: "Frontend & Backend",
    items: [
      { name: "React", icon: "/images/icons/react-native.svg" },
      { name: "Node.js", icon: "/images/icons/nodejs.svg" },
      { name: "TypeScript", icon: "/images/icons/typescript.svg" },
      { name: "AI-first microservices architecture", icon: "/images/icons/microServices.svg" },
    ],
  },
  {
    category: "AI & Intelligence Layer",
    items: [
      { name: "Generative AI", icon: "/images/icons/generative-ai.svg" },
      { name: "Large Language Models", icon: "/images/icons/llm.svg" },
      { name: "AI Agents", icon: "/images/icons/ai-agent.svg" },
      { name: "RAG-based AI Systems", icon: "/images/icons/rag.svg" },
      { name: "Vector database for contextual intelligence", icon: "/images/icons/vector-database.svg" },
      { name: "Sales intelligence and recommendation logic", icon: "/images/icons/sales-recommendation.svg" },
    ],
  },
  {
    category: "Cloud & Infrastructure",
    items: [
      { name: "AWS Cloud Infrastructure", icon: "/images/icons/aws.svg" },
      { name: "Scalable backend architecture", icon: "/images/icons/backend-architecture.svg" },
      { name: "Secure enterprise-grade deployment environment", icon: "/images/icons/secure-deployment.svg" },
    ],
  },
  {
    category: "Data & Analytics",
    items: [
      { name: "Data engineering pipelines", icon: "/images/icons/data-engineering.svg" },
      { name: "Real-time analytics dashboards", icon: "/images/icons/analytics-dashboard.svg" },
      { name: "Performance tracking systems", icon: "/images/icons/performance-tracking.svg" },
      { name: "Business intelligence workflows", icon: "/images/icons/business-intelligence.svg" },
    ],
  },
  {
    category: "Security & Architecture",
    items: [
      { name: "Secure enterprise-grade architecture", icon: "/images/icons/security.svg" },
      { name: "Modular platform design", icon: "/images/icons/modular-design.svg" },
      { name: "API-led integration framework", icon: "/images/icons/api-framework.svg" },
      { name: "Scalable data handling capabilities", icon: "/images/icons/data-handling.svg" },
    ],
  },
];
    return (
        <main>
            <HeroSection
                imageSrc="/images/ai-powered-sales-ecosystem.png"
                title={`AI Operating System for the IT Sales Ecosystem`}
                paragraph="Seasia designed and developed an AI Operating System for IT Sales that helps stakeholders identify opportunities faster, automate critical sales workflows, improve partner visibility, and make smarter revenue decisions through real-time intelligence."
                buttonText="Build Your AI-Powered Enterprise Platform"
                buttonLink="/contact"
                paddingY="2xl:py-7 py-16"
                blurEffect=""
            />
            {/* <div className={style.spacer.base}></div> */}
            <section className="px-2 xl:px-10">
                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Project Overview"
                    paragraphs={[
                      " TechServ.ai is an AI-driven sales technology platform built to modernize how the global IT sales ecosystem operates. The platform was envisioned as a unified digital operating system where vendors, partners, distributors, system integrators, and enterprise buyers could collaborate, discover opportunities, automate workflows, and accelerate revenue generation.",
"The client wanted to move beyond disconnected sales tools and fragmented partner processes by creating an AI sales ecosystem platform capable of supporting sales intelligence, proposal automation, marketplace discovery, partner performance visibility, marketing intelligence, and financing support from a single interface."

                    ]}
                    industryLabel="INDUSTRY"
                    industryName="AI / Sales Technology"
                    durationLabel="PROJECT DURATION"
                    durationValue={`2 Months`}
                    mainImage="/images/powered-sales-bg.png"
                />


            </section>


            <section className="bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Project Scope & Business Challenges</h2>
                    <p className="text-center mt-2 max-w-6xl mx-auto">The global IT sales ecosystem serves a multi-trillion-dollar market, but the operating model across vendors, distributors, resellers, system integrators, and buyers remained fragmented. Stakeholders were working across disconnected systems, manual workflows, and limited visibility into deal movement, partner performance, and buyer intent.
 </p>
 <p className="text-center mt-2 max-w-6xl mx-auto font-semibold">Key challenges included:</p>

                    <Feature
                        title="Business Challenge"
                        linkText=""
                        linkHref=""
                        caseStudies={caseStudiesData}
                    />
                    <p className="text-center mt-2 max-w-6xl mx-auto mt-8">This created revenue leakage for vendors, missed opportunities for partners, and longer procurement cycles for buyers looking for the right IT solutions.</p>

                </div>
            </section>
            <section className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
                <div className="container mx-auto">
                    <div className=" backdrop-blur-lg shadow-2xl bg-black/10 px-3 2xl:p-20">
                        <h2 className="text-center text-white">
                           Solution Offered by Seasia
                        </h2>
                        <p className="text-center text-white  sm:mx-auto"> Seasia designed and developed a unified AI operating system for IT sales ecosystem that connected all major stakeholders through one intelligent, modular, and scalable platform.
The solution brought together AI-powered sales intelligence, RFP automation, partner ecosystem management, embedded finance, marketplace discovery, and real-time performance dashboards into a single enterprise-grade system.</p>
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"AI-powered sales intelligence engine"}
                                    description={
                                        <>
                                            {" "}
                                           For buyer intent detection and deal prioritization
                                        </>
                                    }
                                    icon={<SolarIcons.Gass1 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Automated RFP and proposal generation system"}
                                    description={
                                        <>
                                            To reduce manual effort and accelerate response cycles
                                        </>
                                    }
                                    icon={<SolarIcons.Gass2 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Partner and vendor ecosystem management module"}
                                    description={
                                        "for better visibility across stakeholder networks"
                                    }
                                    icon={<SolarIcons.Gass3 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Embedded finance layer"}
                                    description={
                                        <>
                                            {" "}
                                           To support working capital access for partners
                                        </>
                                    }
                                    icon={<SolarIcons.Gass4 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Verified IT partner marketplace"}
                                    description={
                                        <>
                                            For discovery, coordination, and opportunity matching
                                        </>
                                    }
                                    icon={<SolarIcons.Gass5 />}
                                />
                            </div>
                             <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"AI agents for sales, marketing, contract analysis, and deal tracking"}
                                    description={
                                        ""
                                    }
                                    icon={<SolarIcons.Gass6 />}
                                />
                            </div>
                            <div className={`${style.grid.span(2)} text-white`}></div>
                            <div className={`${style.grid.span(4)} text-white legacy-item !border-l-0`}>
                                <FlexiCard
                                    title={"Centralized dashboard"}
                                    description={
                                        <>
                                            {" "}
                                           For real-time insights, sales performance, MDF visibility, and partner activity tracking
                                        </>
                                    }
                                    icon={<SolarIcons.Gass7 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item `}>
                                <FlexiCard
                                    title={"Modular architecture"}
                                    description={
                                        <>
                                            To support scalability, automation, and faster feature expansion
                                        </>
                                    }
                                    icon={<SolarIcons.Gass8 />}
                                />
                            </div>
                            <div className={`${style.grid.span(2)} text-white`}></div>
                        </div>
                         <p className="text-center mt-6 max-w-5xl mx-auto text-white">With this approach, Seasia helped TechServ.ai turn a complex, multi-stakeholder sales environment into an intelligent, connected, and revenue-driven digital ecosystem.
 </p>
                    </div>
                </div>
            </section>

            <AOSWrapper>
                <TechStackSection
                    techStackData={techStackData}
                />
            </AOSWrapper>
            <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/section-bg.png')] bg-no-repeat bg-cover bg-fixed py-20 px-3">
                <div className="container mx-auto">
                    <div
                        className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                            }`}
                    >
                        <div className={`${style.grid.span(5)} text-white   self-stretch`}>
                            <div className="sticky top-[200px] max-w-[80%]">
                                <h2 className="">
                             Features Delivered by Seasia
                            </h2>
                            <p>
                               Seasia delivered a complete AI-powered enterprise platform that enabled TechServ.ai to unify sales intelligence, partner ecosystem management, proposal automation, marketing intelligence, marketplace discovery, and finance workflows under one operating system.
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

                <h2 className="sm:text-center sm:max-w-[90%]  sm:mx-auto">Build a Smarter Sales  <span className="text-primary"> Ecosystem</span> with AI</h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[50%]  mx-auto">
                  Whether you need an AI Sales Platform Development partner, a custom sales intelligence platform, or a full-scale AI-driven Sales Automation Platform, Seasia Infotech can help you design, build, and scale it with confidence.
                </p>
               

                <div className="sm:text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                       Talk to Our AI Platform Experts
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
