import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import Link from "next/link";
import AestheticSolution from "./AestheticSolution";
import AestheticCompliance from "./AestheticCompliance";
import AestheticResults from "./AestheticResults";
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

export default function AestheticPracticeCaseStudy() {
    const techStackData = [
    {
        category: "Architecture",
        items: [{ name: "Modular microservices" }],
    },
    {
        category: "Cloud",
        items: [
        { name: "Microsoft Azure", icon: "/images/casestudies/apms-azure.svg" },
        { name: "High availability" },
        { name: "multi-location access" },
        ],
    },
    {
        category: "Payments",
        items: [
        { name: "Stripe", icon: "/images/casestudies/apms-stripe.svg" },
        { name: "Card-on-file tokenization" },
        ],
    },
    {
        category: "Standards",
        layout: "grid",
        items: [
        { name: "X12 EDI 270/271" },
        { name: "278" },
        { name: "837" },
        { name: "276/277" },
        { name: "835" },
        { name: "999" },
        { name: "HL7 v2" },
        { name: "FHIR" },
        ],
    },
    {
        category: "Terminology",
        items: [
        { name: "ICD-10-CM" },
        { name: "CPT" },
        { name: "HCPCS" },
        ],
    },
    {
        category: "Systems",
        items: [
        { name: "eClinicalWorks (bi-directional)" },
        { name: "Labcorp", icon: "/images/casestudies/apms-lapcure.svg" },
        { name: "DoseSpot", icon: "/images/casestudies/apms-dosespot.svg" },
        { name: "Stripe", icon: "/images/casestudies/apms-stripe.svg" },
        { name: "Apple HealthKit", icon: "/images/casestudies/apms-apple-healthkit.svg" },
        { name: "Google Health Connect" },
        { name: "Clearinghouse APIs" },
        ],
    },
    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/casestudies/apms-banner-new.webp"
                title={`Practice Management with a Revenue Cycle That Runs Itself `}
                paragraph="A US aesthetics and wellness group ran telehealth in one tool, memberships in another, scheduling in a third and billing in a fourth - while the clinical record lived in eClinicalWorks and never met any of them. Seasia built APMS: a modular, microservice-based platform on Azure where the patient moves from enrolment through consultation, care management and claim on a single ledger, with the full EDI revenue cycle automated end to end."
                buttonText="Talk to a Healthcare Expert "
                buttonLink="/contact"
                paddingY="2xl:py-7 py-16"
                blurEffect=""
            />
            <style>{`
              .aesthetic-overview img,
              .aesthetic-overview img[class*="object-contain"] {
                object-fit: cover !important;
                object-position: center 18% !important;
                padding-left: 0 !important;
                padding-right: 0 !important;
              }
              .aesthetic-overview img.Ai-learn-overviewimg {
                top: 0 !important;
                bottom: 0 !important;
                left: 0 !important;
                right: 0 !important;
                height: 100% !important;
                width: 100% !important;
                object-fit: cover !important;
                object-position: center 18% !important;
              }
              .aesthetic-overview .p-5 {
                padding-top: 0;
              }
              .aesthetic-overview .absolute.bottom-0 .bg-\[\#FFFFFFCC\] {
                background-color: #ffffff !important;
              }
              .aesthetic-overview .min-h-\[136px\] {
                min-height: 118px !important;
                padding-top: 1.15rem !important;
                padding-bottom: 1.15rem !important;
              }
              .aesthetic-challenges .provenresultcard.card {
                min-width: 340px;
                width: 340px;
              }
              @media (min-width: 768px) {
                .aesthetic-challenges .provenresultcard.card {
                  min-width: 400px;
                  width: 400px;
                }
              }
              @media (min-width: 1024px) {
                .aesthetic-challenges .provenresultcard.card {
                  min-width: 420px;
                  width: 420px;
                }
              }
              @media (min-width: 1280px) {
                .aesthetic-challenges .provenresultcard.card {
                  min-width: 440px;
                  width: 440px;
                }
              }
              @media (min-width: 1536px) {
                .aesthetic-challenges .provenresultcard.card {
                  min-width: 480px;
                  width: 480px;
                }
              }
            `}</style>
            <section className="aesthetic-overview px-2 xl:px-10">
                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Overview"
                    paragraphs={[
                      "The Aesthetic Practice Management System unifies fragmented clinical and operational tools into one integrated, automation-driven platform. It centralizes every aspect of clinic operations, from patient scheduling and treatment documentation through care management, billing and membership, so front-office, providers, care managers and billing teams work from the same record.",
                      "By combining clinical workflows with a fully automated revenue cycle layer, APMS increases transparency, reduces operational overhead, and ensures every patient interaction becomes a tracked, billable, compliant transaction.",
                    ]}
                    industryLabel="INDUSTRY"
                    industryName="Healthcare IT / HealthTech"
                    durationLabel="PROJECT DURATION"
                    durationValue="1 year + ongoing support"
                    mainImage="/images/casestudies/apms-img1.webp"
                    imgClass="bg-[#1a1a1a] object-cover object-center"
                />
            </section>

            <section className="aesthetic-challenges bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Project Scope & Business Challenges</h2>
                    <p className="text-center mt-2 max-w-6xl mx-auto font-semibold">The client needed to connect fragmented clinical, operational, and revenue workflows without replacing the EHR. The key challenge was eliminating manual reconciliation and care-management processes that could not scale with patient growth.
                    Key challenges included:</p>

                    <Feature
                        title="Business Challenge"
                        linkText=""
                        linkHref=""
                        caseStudies={caseStudiesData}
                    />
                </div>
            </section>

            <AestheticSolution />

            <AOSWrapper>
                <TechStackSection
                    title="Our Tech Stack"
                    techStackData={techStackData}
                    fiveColumnExpanded
                    expandLabel="View More"
                    collapseLabel="View Less"
                />
            </AOSWrapper>
            <AestheticCompliance />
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
                            The solution unified patient access, care delivery, revenue-cycle workflows, and care management within a single operational layer.
                            </p>
                            </div>
                        </div>
                        <div className={`${style.grid.span(7)} text-white `}>
                            <ProvedChips data={chipsData} />
                        </div>
                    </div>
                </div>
            </section>

            <AestheticResults />

            <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-3 2xl:px-0">
                <h2 className="sm:text-center sm:mx-auto">Planning to Unify Your <span className="text-primary">Care and Revenue</span> Operations?</h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[55%] mx-auto">
                Whether you need to connect clinical workflows, care management, eligibility, claims, or recurring revenue models, Seasia can help consolidate fragmented systems into a scalable healthcare platform.
                </p>

                <div className="sm:text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                    Start with a Platform Review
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
