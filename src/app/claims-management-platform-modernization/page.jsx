import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import Link from "next/link";
import ClaimsSolution from "./ClaimsSolution";
import ClaimsCompliance from "./ClaimsCompliance";
import ClaimsResults from "./ClaimsResults";
import ProvedChips from "../components/ProvedChips";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import Feature from "../components/Feature";
import HeroSection from "../components/HeroSection";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";

import {
    chipsData,
    caseStudiesData,
} from "./caseStudyData";
import ProjectOverview from "../components/ui/ProjectOverview";

export default function ClaimsManagementPlatformCaseStudy() {
    const techStackData = [
    {
        category: "Backend",
        items: [
        { name: "Java", icon: "/images/casestudies/java-icon.svg" },
        { name: "Spring", icon: "/images/casestudies/spring-icon.svg" },
        { name: "Spring Boot", icon: "/images/casestudies/spring-icon.svg" },
        { name: "REST APIs", icon: "/images/casestudies/rest-api-icon.svg" },
        { name: "JPA" },
        { name: "Maven", icon: "/images/casestudies/maven-icon.svg" },
        ],
    },
    {
        category: "Architecture",
        items: [
        { name: "Microservices", icon: "/images/casestudies/micro-services-icon.svg" },
        { name: "API Gateway" },
        { name: "service discovery" },
        { name: "JWT security", icon: "/images/casestudies/jwt-security.svg" },
        ],
    },
    {
        category: "Frontend",
        items: [
        { name: "Angular web portal", icon: "/images/casestudies/angular-icon.svg" },
        { name: "mobile extensions" },
        ],
    },
    {
        category: "Database",
        items: [
        { name: "Oracle 19c", icon: "/images/casestudies/oracle-icon.svg" },
        { name: "migrated from Oracle 10", icon: "/images/casestudies/oracle-icon.svg" },
        { name: "plus SQL" },
        ],
    },
    {
        category: "QA",
        items: [
        { name: "Selenium with Java", icon: "/images/casestudies/selenium-icon.svg" },
        { name: "API testing" },
        { name: "database testing" },
        ],
    },
    {
        category: "Standards & Integrations",
        items: [
        { name: "Claim initiation" },
        { name: "adjudication and settlement" },
        { name: "Cardholder and eligibility management" },
        { name: "Payer credentialing" },
        { name: "EDI payer and insurance system integrations" },
        { name: "Cheque and EFT banking integrations" },
        { name: "Provincial fee guides and procedure code management" },
        ],
    },
    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/casestudies/claim-benefits-hero.webp"
                title={`Multi-Payer Claims Adjudication, Rebuilt from Desktop Monolith to Microservices`}
                paragraph="Quikcard, Canada's leading health benefits provider, ran its entire claim lifecycle - initiation, adjudication, settlement, payment and reporting - on a desktop application bound to an Oracle database. Seasia rebuilt it as a cloud-ready microservices platform handling multi-payer operations across Wellness, Health, Vision and Drug programs, with a configurable rules engine, automated payments and AI-assisted claim triage."
                buttonText="Talk to a Claims Architect "
                buttonLink="/contact"
                paddingY="2xl:py-7 py-16"
                blurEffect=""
            /> 
            <style>{`
              .cmpm-overview img,
              .cmpm-overview img[class*="object-contain"] {
                object-fit: cover !important;
                object-position: center top !important;
                padding-left: 0 !important;
                padding-right: 0 !important;
              }
              .cmpm-overview img.Ai-learn-overviewimg {
                top: 0 !important;
                bottom: 0 !important;
                left: 0 !important;
                right: 0 !important;
                height: 100% !important;
                width: 100% !important;
                object-fit: cover !important;
                object-position: center top !important;
              }
              .cmpm-overview .p-5 {
                padding-top: 0;
              }
              .cmpm-overview .absolute.bottom-0 .bg-\[\#FFFFFFCC\] {
                background-color: #ffffff !important;
              }
              .cmpm-overview .min-h-\[136px\] {
                min-height: 118px !important;
                padding-top: 1.15rem !important;
                padding-bottom: 1.15rem !important;
              }
              .cmpm-overview .absolute.bottom-0 > div:last-child .uppercase {
                text-transform: none !important;
              }
              .cmpm-challenges .provenresultcard.card {
                min-width: 340px;
                width: 340px;
              }
              @media (min-width: 768px) {
                .cmpm-challenges .provenresultcard.card {
                  min-width: 400px;
                  width: 400px;
                }
              }
              @media (min-width: 1024px) {
                .cmpm-challenges .provenresultcard.card {
                  min-width: 420px;
                  width: 420px;
                }
              }
              @media (min-width: 1280px) {
                .cmpm-challenges .provenresultcard.card {
                  min-width: 440px;
                  width: 440px;
                }
              }
              @media (min-width: 1536px) {
                .cmpm-challenges .provenresultcard.card {
                  min-width: 480px;
                  width: 480px;
                }
              }
            `}</style>
            <section className="cmpm-overview px-2 xl:px-10">
                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Overview"
                    paragraphs={[
                      "The Health Management System is an enterprise healthcare management and insurance automation platform that digitizes the complete claims and revenue cycle lifecycle. It enables multi-payer operations with payer-specific rules, credentialing, eligibility validation and settlement logic, supporting both employer-sponsored and government-backed benefit plans including low-income and adult claims.",
                      "The platform delivers end-to-end claims processing from initiation and adjudication through settlement and payment across Wellness, Health, Vision and Drug programs, and provides real-time visibility into claims status, funding, payer responses and settlement outcomes.",
                    ]}
                    industryLabel="INDUSTRY"
                    industryName="Health Insurance / Healthcare Payer"
                    durationLabel="Geography"
                    durationValue="7 years, ongoing"
                    mainImage="/images/casestudies/claim-management-img1.webp"
                    imgClass="bg-[#1a1a1a] object-cover object-center"
                />
            </section>

            <section className="cmpm-challenges bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Project Scope & Business Challenges</h2>
                    <p className="text-center mt-2 max-w-6xl mx-auto">The client needed to modernize a tightly coupled claims platform that handled the full lifecycle from initiation through settlement and payment.</p>
                    <p className="text-center mt-2 font-semibold">Key challenges included:</p>

                    <Feature
                        title="Business Challenge"
                        linkText=""
                        linkHref=""
                        caseStudies={caseStudiesData}
                    />
                </div>
            </section>

            <ClaimsSolution />

            <AOSWrapper>
                <TechStackSection
                    title="Our Tech Stack"
                    techStackData={techStackData}
                    fiveColumnExpanded
                    expandLabel="View More"
                    collapseLabel="View Less"
                />
            </AOSWrapper>
            <ClaimsCompliance />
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
                            The modernized platform brought claims, benefits, payer administration, financial operations, analytics, and automation into a more modular operating model. It reduced manual intervention across the claim lifecycle while giving administrators greater control over payer rules, pricing, settlement, and platform performance.
                            </p>
                            </div>
                        </div>
                        <div className={`${style.grid.span(7)} text-white `}>
                            <ProvedChips data={chipsData} />
                        </div>
                    </div>
                </div>
            </section>

            <ClaimsResults />

            <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-3 2xl:px-0">
                <h2 className="sm:text-center sm:mx-auto">Modernizing a <span className="text-primary">Claims</span> platform?</h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[55%] mx-auto">
                  Seasia helps insurers and healthcare organizations modernize legacy claims systems with modular architecture, configurable rules, automated adjudication, and integrated financial workflows.
                </p>

                <div className="sm:text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                      Start an Architecture Review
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
