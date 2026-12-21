import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import Link from "next/link";
import MheiSolution from "./MheiSolution";
import MheiCompliance from "./MheiCompliance";
import MheiResults from "./MheiResults";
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

export default function MedicationHistoryEhrCaseStudy() {
    const techStackData = [
    {
        category: "Automation and testing",
        items: [
        { name: "Selenium", icon: "/images/casestudies/selenium.svg" },
        { name: "Serenity", icon: "/images/casestudies/serenity.svg" },
        { name: "Rest Assured", icon: "/images/casestudies/rest-assured.svg" },
        { name: "JMeter", icon: "/images/casestudies/jmeter.svg" },
        ],
    },
    {
        category: "CI/CD and frameworks",
        items: [
        { name: "Jenkins", icon: "/images/casestudies/jenkins.svg" },
        { name: "Maven", icon: "/images/casestudies/maven.svg" },
        { name: "Ant", icon: "/images/casestudies/ant.svg" },
        { name: "JUnit", icon: "/images/casestudies/junit.svg" },
        ],
    },
    {
        category: "Languages",
        items: [
        { name: "Java", icon: "/images/casestudies/java-icon.svg" },
        ],
    },
    {
        category: "Standards & Integrations",
        items: [
        { name: "NCPDP SCRIPT" },
        { name: "RxNorm" },
        { name: "NDC" },
        { name: "EHR and EMR integration" },
        { name: "Pharmacy network medication history services" },
        ],
    },
    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/casestudies/medication-history-banner.webp"
                title={`Medication History Aggregation and EHR Integration for Medication Reconciliation`}
                paragraph="A patient's real medication list is a composite - prescribed, dispensed and actually taken rarely match. MedHx aggregates incremental prescribing data from multiple sources into one accurate and complete picture, improving medication reconciliation, reducing treatment errors and supporting patient safety. Seasia served as the assurance partner across the aggregation logic, the UI and the API layer."
                buttonText="Talk to an Interoperability Engineer"
                buttonLink="/contact"
                paddingY="2xl:py-7 py-16"
                blurEffect=""
            /> 
            <style>{`
              .mhei-overview img,
              .mhei-overview img[class*="object-contain"] {
                object-fit: cover !important;
                object-position: center center !important;
                padding-left: 0 !important;
                padding-right: 0 !important;
              }
              .mhei-overview img.Ai-learn-overviewimg {
                top: 0 !important;
                bottom: 0 !important;
                left: 0 !important;
                right: 0 !important;
                height: 100% !important;
                width: 100% !important;
                object-fit: cover !important;
                object-position: center center !important;
              }
              .mhei-overview .p-5 {
                padding-top: 0;
              }
              .mhei-overview .absolute.bottom-0 .bg-\[\#FFFFFFCC\] {
                background-color: #ffffff !important;
              }
              .mhei-overview .min-h-\[136px\] {
                min-height: 118px !important;
                padding-top: 1.15rem !important;
                padding-bottom: 1.15rem !important;
              }
              .mhei-overview .absolute.bottom-0 > div:last-child .uppercase {
                text-transform: none !important;
              }
              .mhei-challenges .provenresultcard.card {
                min-width: 340px;
                width: 340px;
              }
              @media (min-width: 768px) {
                .mhei-challenges .provenresultcard.card {
                  min-width: 400px;
                  width: 400px;
                }
              }
              @media (min-width: 1024px) {
                .mhei-challenges .provenresultcard.card {
                  min-width: 420px;
                  width: 420px;
                }
              }
              @media (min-width: 1280px) {
                .mhei-challenges .provenresultcard.card {
                  min-width: 440px;
                  width: 440px;
                }
              }
              @media (min-width: 1536px) {
                .mhei-challenges .provenresultcard.card {
                  min-width: 480px;
                  width: 480px;
                }
              }
            `}</style>
            <section className="mhei-overview px-2 xl:px-10">
                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Overview"
                    paragraphs={[
                      "Medication reconciliation is one of the few points in care where a documentation error becomes a clinical one. The difficulty is that a patient's medication list is not a record but a composite prescribing data from EHRs, dispensing data from pharmacy networks and patient self-report each describe a different version of the same list, arriving incrementally and often corrected or superseded.",
                      "MedHx resolves those sources into a single accurate profile and delivers it into the EHR, where reconciliation actually happens. Correctness is the entire product: a dropped or duplicated medication is a treatment error, and every EHR integration is a separate correctness surface. Seasia works as the assurance partner across the aggregation logic, the UI and the API layer, with automation embedded in the release pipeline and reused across the client's wider prescribing suite.",
                    ]}
                    industryLabel="INDUSTRY"
                    industryName="Healthcare IT / Medication Management"
                    durationLabel="PROJECT DURATION"
                    durationValue="Part of a 15+ year ongoing partnership"
                    mainImage="/images/casestudies/medication-history-img1.webp"
                    imgClass="bg-[#1a1a1a] object-cover object-center"
                />
            </section>

            <section className="mhei-challenges bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Project Scope & Business Challenges</h2>
                    <p className="text-center mt-2 max-w-6xl mx-auto">The platform had to reconcile medication data from multiple clinical and pharmacy sources into a single reliable patient profile. The core challenge was preserving data accuracy, completeness, and drug identity while supporting incremental updates.</p>
                    <p className="text-center mt-2 font-semibold">Key challenges included:</p>

                    <Feature
                        title="Business Challenge"
                        linkText=""
                        linkHref=""
                        caseStudies={caseStudiesData}
                    />
                </div>
            </section>

            <MheiSolution />

            <AOSWrapper>
                <TechStackSection
                    title="Our Tech Stack"
                    techStackData={techStackData}
                    fiveColumnExpanded
                />
            </AOSWrapper>
            <MheiCompliance />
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
                            The engagement established a reusable quality engineering framework for validating medication aggregation, EHR connectivity, and downstream data presentation. Automation was embedded across UI, API, performance, and regression layers to improve coverage while protecting data completeness and integration accuracy.
                            </p>
                            </div>
                        </div>
                        <div className={`${style.grid.span(7)} text-white `}>
                            <ProvedChips data={chipsData} />
                        </div>
                    </div>
                </div>
            </section>

            <MheiResults />

            <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-3 2xl:px-0">
                <h2 className="sm:text-center sm:mx-auto">Building medication reconciliation or <span className="text-primary">EHR integration</span>?</h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[55%] mx-auto">
                Seasia helps healthcare organizations validate complex medication data flows, EHR integrations, and clinical interfaces with automation-led quality engineering built around accuracy, traceability, and interoperability.
                </p>

                <div className="sm:text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                      Let’s Discuss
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
