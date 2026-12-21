import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import Link from "next/link";
import PatientInfoSolution from "./PatientInfoSolution";
import PatientInfoCompliance from "./PatientInfoCompliance";
import PatientInfoResults from "./PatientInfoResults";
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

export default function AiPatientInformationCaseStudy() {
    const techStackData = [
    {
        category: "AI and NLP",
        items: [
        { name: "Microsoft Copilot", icon: "/images/casestudies/microsoft-copilot.svg" },
        { name: "Copilot NLP capabilities" },
        { name: "AI-powered conversational chatbot" },
        ],
    },
    {
        category: "Cloud",
        items: [
        { name: "Microsoft Azure for data storage and AI processing", icon: "/images/casestudies/microsoft-azure.svg" },
        ],
    },
    {
        category: "Analytics",

        
        items: [{ name: "Power BI" }],
    },
    {
        category: "Standards & Integrations",
        items: [
        { name: "CRM integration" },
        { name: "SNOMED CT" },
        { name: "RxNorm and NDC for medication identity" },
        ],
    },
    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/casestudies/ai-patient-info-banner.webp"
                title={`AI Patient Information System That Cut Record Retrieval Time by Over 60% `}
                paragraph="A global medical technology company held patient medical and medication records in a CRM that had become the bottleneck in its own workflow. Retrieval was multi-step, slow and dependent on staff knowing exactly where to look - and the delay landed on patient care. Seasia built Smart-PIS: a conversational retrieval layer over governed clinical data, with Microsoft Copilot handling extraction, structured clinical presentation and automated follow-up actions."
                buttonText="Talk to a Healthcare Architect "
                buttonLink="/contact"
                paddingY="2xl:py-7 py-16"
                blurEffect=""
            />
            <style>{`
              .apis-overview img,
              .apis-overview img[class*="object-contain"] {
                object-fit: cover !important;
                object-position: center 18% !important;
                padding-left: 0 !important;
                padding-right: 0 !important;
              }
              .apis-overview img.Ai-learn-overviewimg {
                top: 0 !important;
                bottom: 0 !important;
                left: 0 !important;
                right: 0 !important;
                height: 100% !important;
                width: 100% !important;
                object-fit: cover !important;
                object-position: center 18% !important;
              }
              .apis-overview .p-5 {
                padding-top: 0;
              }
              .apis-overview .absolute.bottom-0 .bg-\[\#FFFFFFCC\] {
                background-color: #ffffff !important;
              }
              .apis-overview .min-h-\[136px\] {
                min-height: 118px !important;
                padding-top: 1.15rem !important;
                padding-bottom: 1.15rem !important;
              }
              .apis-overview .absolute.bottom-0 > div:last-child .uppercase {
                text-transform: none !important;
              }
              .apis-challenges .provenresultcard.card {
                min-width: 340px;
                width: 340px;
              }
              @media (min-width: 768px) {
                .apis-challenges .provenresultcard.card {
                  min-width: 400px;
                  width: 400px;
                }
              }
              @media (min-width: 1024px) {
                .apis-challenges .provenresultcard.card {
                  min-width: 420px;
                  width: 420px;
                }
              }
              @media (min-width: 1280px) {
                .apis-challenges .provenresultcard.card {
                  min-width: 440px;
                  width: 440px;
                }
              }
              @media (min-width: 1536px) {
                .apis-challenges .provenresultcard.card {
                  min-width: 480px;
                  width: 480px;
                }
              }
            `}</style>
            <section className="apis-overview px-2 xl:px-10">
                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Overview"
                    paragraphs={[
                      "A global medical technology company held patient medical records and medication information inside a CRM built around the business rather than around the clinical question being asked of it. Retrieving a single patient's picture meant knowing which module held which field and moving through several screens to assemble it. Smart-PIS removes the navigation entirely.",
                      "Healthcare professionals ask for what they need in their own words; an AI-powered chatbot interprets the request and automates extraction of the relevant records from the CRM, returning them structured and in clinical context rather than as raw query output. The same interaction drives follow-up actions such as patient notifications, medication reminders, and appointment scheduling.",
                    ]}
                    industryLabel="INDUSTRY"
                    industryName="Healthcare IT / Medical Technology"
                    durationLabel="Geography"
                    durationValue="United States"
                    mainImage="/images/casestudies/ai-patient-img1.webp"
                    imgClass="bg-[#1a1a1a] object-cover object-center"
                />
            </section>

            <section className="apis-challenges bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Project Scope & Business Challenges</h2>
                    <p className="text-center mt-2 max-w-6xl mx-auto font-semibold">The client needed faster, more reliable access to patient information within a complex CRM while preserving clinical accuracy, system availability, and user trust, alongside careful historical data migration</p>

                    <Feature
                        title="Business Challenge"
                        linkText=""
                        linkHref=""
                        caseStudies={caseStudiesData}
                    />
                </div>
            </section>

            <PatientInfoSolution />

            <AOSWrapper>
                <TechStackSection
                    title="Our Tech Stack"
                    techStackData={techStackData}
                    fiveColumnExpanded
                    expandLabel="View More"
                    collapseLabel="View Less"
                />
            </AOSWrapper>
            <PatientInfoCompliance />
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
                            The final solution brought together intelligent patient record search, guided chatbot access, automated CRM extraction, reminders, follow-up scheduling, secure role-based access, and phased data migration into one streamlined clinical support workflow.
                            </p>
                            </div>
                        </div>
                        <div className={`${style.grid.span(7)} text-white `}>
                            <ProvedChips data={chipsData} />
                        </div>
                    </div>
                </div>
            </section>

            <PatientInfoResults />

            <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-3 2xl:px-0">
                <h2 className="sm:text-center sm:mx-auto">Planning Clinical <span className="text-primary">AI Deployment</span>?</h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[55%] mx-auto">
                Seasia helps healthcare organizations design and integrate secure, explainable AI solutions around existing clinical systems, data, and operational workflows.
                </p>

                <div className="sm:text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                    Talk to an architect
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
