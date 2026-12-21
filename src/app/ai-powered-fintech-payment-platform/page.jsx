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


} from "../data/ai-powered-fintech-payment-platform";
import ProjectOverview from "../components/ui/ProjectOverview";

export default function AiPoweredSalesEcosystemPlatform() {
    const techStackData = [
    {
        category: "Frontend & User Experience",
        items: [
        { name: "React", icon: "/images/icons/react-native.svg" },
        { name: "TypeScript", icon: "/images/icons/typescript.svg" },
        { name: "Responsive web interface", icon: "/images/icons/responsive-web.svg" },
        { name: "Assisted in-store buying journey", icon: "/images/icons/store-buying.svg" },
        { name: "Customer-facing product discovery and checkout flows", icon: "/images/icons/product-discovery.svg" },
        ],
    },
    {
        category: "Backend & Platform Architecture",
        items: [
        { name: "Node.js-based backend architecture", icon: "/images/icons/nodejsBased.svg" },
        { name: "API-first microservices", icon: "/images/icons/microServices.svg" },
        { name: "Role-based workflows for customers, retailers, distributors, and admins", icon: "/images/icons/role-based.svg" },
        { name: "Scalable transaction and order management logic", icon: "/images/icons/order-management.svg" },
        { name: "Vector database for contextual intelligence", icon: "/images/icons/vector-db.svg" },
        ],
    },
    {
        category: "Payments & Fintech Layer",
        items: [
        { name: "Digital payment gateway integrations", icon: "/images/icons/payment-gateway.svg" },
        { name: "EMI and flexible payment workflow support", icon: "/images/icons/emi.svg" },
        { name: "Secure transaction processing", icon: "/images/icons/secure-transaction.svg" },
        { name: "Payment status tracking", icon: "/images/icons/payment-tracking.svg" },
        ],
    },
    {
        category: "AI & Recommendation Layer",
        items: [
        { name: "AI-powered product recommendation engine", icon: "/images/icons/recommendation.svg" },
        { name: "Customer persona-based product matching", icon: "/images/icons/persona.svg" },
        { name: "Conversational product discovery logic", icon: "/images/icons/conversation.svg" },
        { name: "Use-case based device comparison", icon: "/images/icons/device-comparison.svg" },
        ],
    },
    {
        category: "Operations & Inventory Layer",
        items: [
        { name: "Product catalogue management", icon: "/images/icons/catalogue.svg" },
        { name: "Real-time inventory visibility", icon: "/images/icons/inventory.svg" },
        { name: "Distributor stock coordination", icon: "/images/icons/distributor.svg" },
        { name: "Transaction and performance analytics", icon: "/images/icons/analytics.svg" },
        ],
    },
    {
        category: "Security & Architecture",
        items: [
        { name: "Secure enterprise-grade architecture", icon: "/images/icons/security.svg" },
        { name: "Encrypted transaction handling", icon: "/images/icons/encryption.svg" },
        { name: "Role-based access control", icon: "/images/icons/access-control.svg" },
        { name: "Audit-ready data flows", icon: "/images/icons/audit.svg" },
        { name: "Privacy-conscious user data management", icon: "/images/icons/privacy.svg" },
        ],
    },
    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/ai-powered-fintech-payment.png"
                title={`Fintech Payment Platform for Smarter Technology Ownership`}
                paragraph="Seasia designed and developed a scalable fintech payment platform that combines AI-guided product recommendations, digital payment workflows, embedded financing, real-time catalogue access, retailer enablement, and transaction visibility into a unified digital experience."
                buttonText="Build Your AI-Powered Fintech Platform"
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
                      "TechPay.ai is a fintech-enabled phygital retail platform focused on making trusted technology ownership effortless. The platform helps customers choose, finance, and own the right devices through AI-powered guidance, transparent payment paths, and dependable after-sales support.",
                        "The client wanted to solve a major gap in technology retail across emerging markets, where buyers often struggle with confusing product choices, limited local inventory, high upfront costs, and lack of reliable support after purchase. TechPay.ai set out to bridge this gap by combining physical retail trust with digital intelligence, flexible payment options, and a secure online payment system."
                    ]}
                    industryLabel="INDUSTRY"
                    industryName="Fintech / SaaS"
                    durationLabel="PROJECT DURATION"
                    durationValue={`2 Months`}
                    mainImage="/images/ai-powered-fintech-bg.png"
                    imgClass="bg-[#1a1a1a]"
                />


            </section>


            <section className="bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Project Scope & Business Challenges</h2>
                    <p className="text-center mt-2 max-w-6xl mx-auto">Technology buying, especially for high-value devices like laptops and desktops, often involves multiple points of friction. Customers need guidance, retailers need better tools, distributors need wider market reach, and OEMs need visibility into real-time demand.
TechPay.ai needed a scalable payment processing system that could support a multi-stakeholder retail ecosystem while keeping the buying journey simple for end users.
 </p>
 <p className="text-center mt-2 max-w-6xl mx-auto font-semibold">Key challenges included:</p>

                    <Feature
                        title="Business Challenge"
                        linkText=""
                        linkHref=""
                        caseStudies={caseStudiesData}
                    />
                    <p className="text-center mt-2 max-w-6xl mx-auto mt-8">As a result, TechPay.ai required more than a standard payment gateway platform. It needed an intelligent fintech transaction platform that could bring discovery, financing, checkout, fulfilment, and support into one seamless experience.</p>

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
                                    title={"AI-guided product recommendation engine"}
                                    description={
                                        <>
                                            {" "}
                                           To match customers with the right devices based on their use case, budget, and performance needs
                                        </>
                                    }
                                    icon={<SolarIcons.Gass1 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Digital payment and financing workflow"}
                                    description={
                                        <>
                                             To support EMI, flexible payment plans, eligibility checks, and secure online transactions
                                        </>
                                    }
                                    icon={<SolarIcons.Gass2 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Endless aisle catalogue system"}
                                    description={
                                        <>
                                         To help retailers access a wider product range beyond physical inventory</>
                                    }
                                    icon={<SolarIcons.Gass3 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Retailer enablement module"}
                                    description={
                                        <>
                                            {" "}
                                            To support in-store assisted selling, customer onboarding, payment plan discovery, and checkout
                                        </>
                                    }
                                    icon={<SolarIcons.Gass4 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Distributor and OEM coordination layer"}
                                    description={
                                        <>
                                             For product availability, fulfilment, and catalogue expansion
                                        </>
                                    }
                                    icon={<SolarIcons.Gass5 />}
                                />
                            </div>
                             <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Secure online payment system"}
                                    description={
                                        <> Designed to support reliable transaction handling and customer trust</>
                                    }
                                    icon={<SolarIcons.Gass6 />}
                                />
                            </div>
                              <div className={`${style.grid.span(2)} text-white`}></div>
                            <div className={`${style.grid.span(4)} text-white legacy-item !border-l-0`}>
                                <FlexiCard
                                    title={"Customer support layer"}
                                    description={
                                        <>
                                            {" "}
                                            For personalized post-purchase assistance and device-specific helpdesk workflows
                                        </>
                                    }
                                    icon={<SolarIcons.Gass7 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item `}>
                                <FlexiCard
                                    title={"Admin and analytics dashboards"}
                                    description={
                                        <>
                                             For transaction tracking, order visibility, user activity, and partner performance
                                        </>
                                    }
                                    icon={<SolarIcons.Gass8 />}
                                />
                            </div>
                              <div className={`${style.grid.span(2)} text-white legacy-item `}></div>
                        </div>
                         <p className="text-center mt-6 max-w-5xl mx-auto text-white">TechPay.ai’s phygital model combines the human trust of physical retail with digital capabilities such as AI guidance, live stock, financing, and a wider product range. Seasia’s solution helped translate that model into a functional, scalable, and transaction-ready platform.
                        </p>
                    </div>
                </div>
            </section>

            <AOSWrapper>
                <TechStackSection
                    techStackData={techStackData}
                    fiveColumnExpanded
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
                              Seasia delivered a complete online payment processing platform that enabled TechPay.ai to simplify technology ownership through AI guidance, flexible payments, secure transactions, and phygital retail enablement.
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

                <h2 className="sm:text-center sm:max-w-[90%] sm:mx-auto">Build a Payment Platform That <span className="text-primary"> Moves Beyond </span> Transactions</h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[50%]  mx-auto">
                 Seasia helps fintech and retail businesses build secure, scalable, and intelligent payment platforms that connect discovery, checkout, financing, fulfilment, and customer support into one seamless digital ecosystem.
                </p>
               

                <div className="sm:text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                       Talk to Our Fintech Experts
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
