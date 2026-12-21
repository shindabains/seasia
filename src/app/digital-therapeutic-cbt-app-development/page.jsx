import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import Link from "next/link";
import DtcbtSolution from "./DtcbtSolution";
import DtcbtCompliance from "./DtcbtCompliance";
import DtcbtResults from "./DtcbtResults";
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

export default function DigitalTherapeuticCbtCaseStudy() {
    const techStackData = [
    {
        category: "Frontend",
        items: [
        { name: "React Native", icon: "/images/casestudies/react-native.svg" },
        { name: "JavaScript", icon: "/images/casestudies/js.svg" },
        ],
    },
    {
        category: "Backend",
        items: [
        { name: "Node.js", icon: "/images/casestudies/node.svg" },
        ],
    },
    {
        category: "Platforms",
        items: [
        { name: "iOS", icon: "/images/casestudies/ios.svg" },
        { name: "Android", icon: "/images/casestudies/android.svg" },
        ],
    },
    {
        category: "Authentication",
        items: [
        { name: "AWS Cognito", icon: "/images/casestudies/aws.svg" },
        ],
    },
    {
        category: "Conversational AI",
        items: [
        { name: "Google Dialogflow", icon: "/images/casestudies/google-dialogflow.svg" },
        ],
    },
    {
        category: "Accessibility",
        items: [
        { name: "Text-to-speech", icon: "/images/casestudies/text-speech.svg" },
        ],
    },
    {
        category: "Analytics",
        items: [
        { name: "Firebase Analytics", icon: "/images/icons/firebase-analytic.svg" },
        ],
    },
    {
        category: "Build tooling",
        items: [
        { name: "Visual Studio", icon: "/images/casestudies/vs-code.svg" },
        { name: "Xcode", icon: "/images/casestudies/xcode.svg" },
        ],
    },
    {
        category: "Standards & Integrations",
        items: [
        { name: "UK Medical Devices Regulations 2002" },
        { name: "Class I" },
        { name: "UKCA marking" },
        { name: "WCAG 2.1 AA", icon: "/images/casestudies/w3c.svg" },
        { name: "UK GDPR and Data Protection Act 2018", icon: "/images/casestudies/uk-gdpr.svg" },
        { name: "Organization-code onboarding for employer and health-system deployment" },
        ],
    },
    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/casestudies/therapeutic-banner-img.webp"
                title={`A UKCA-Marked Digital Therapeutic Delivering a Full CBT Course for Anxiety`}
                paragraph="Not a wellness app. A regulated software as a medical device, UKCA-marked for use in Great Britain, delivering a structured cognitive behavioral therapy program authored by an in-house cognitive psychologist with twenty years in CBT and reviewed by multiple clinicians. Seasia engineered the platform: clinical screening, session progression, therapy logging, an AI support companion and crisis escalation - built to WCAG 2.1 AA."
                buttonText="Consult a SaMD Engineer "
                buttonLink="/contact"
                paddingY="2xl:py-7 py-16"
                blurEffect=""
            /> 
            <style>{`
              .dtcbt-overview img,
              .dtcbt-overview img[class*="object-contain"] {
                object-fit: cover !important;
                object-position: center center !important;
                padding-left: 0 !important;
                padding-right: 0 !important;
              }
              .dtcbt-overview img.Ai-learn-overviewimg {
                top: 0 !important;
                bottom: 0 !important;
                left: 0 !important;
                right: 0 !important;
                height: 100% !important;
                width: 100% !important;
                object-fit: cover !important;
                object-position: center center !important;
              }
              .dtcbt-overview .p-5 {
                padding-top: 0;
              }
              .dtcbt-overview .absolute.bottom-0 .bg-\[\#FFFFFFCC\] {
                background-color: #ffffff !important;
              }
              .dtcbt-overview .min-h-\[136px\] {
                min-height: 118px !important;
                padding-top: 1.15rem !important;
                padding-bottom: 1.15rem !important;
              }
              .dtcbt-overview .absolute.bottom-0 > div:last-child .uppercase {
                text-transform: none !important;
              }
              .dtcbt-challenges .provenresultcard.card {
                min-width: 340px;
                width: 340px;
              }
              @media (min-width: 768px) {
                .dtcbt-challenges .provenresultcard.card {
                  min-width: 400px;
                  width: 400px;
                }
              }
              @media (min-width: 1024px) {
                .dtcbt-challenges .provenresultcard.card {
                  min-width: 420px;
                  width: 420px;
                }
              }
              @media (min-width: 1280px) {
                .dtcbt-challenges .provenresultcard.card {
                  min-width: 440px;
                  width: 440px;
                }
              }
              @media (min-width: 1536px) {
                .dtcbt-challenges .provenresultcard.card {
                  min-width: 480px;
                  width: 480px;
                }
              }
            `}</style>
            <section className="dtcbt-overview px-2 xl:px-10">
                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Overview"
                    paragraphs={[
                      "Access to cognitive behavioral therapy is limited by clinician availability rather than by evidence. Delivering a complete CBT course through software meant building a regulated medical device rather than a wellness app: a Class I product, UKCA-marked for Great Britain, carrying the change control, traceability and documented risk position that classification demands.",
                      "Seasia engineered the platform end to end: a clinically sequenced therapeutic program, screening users can retake to see their own symptom change, persistent crisis support, and an admin layer that lets the client's psychologists update clinical content without an app release.",
                    ]}
                    industryLabel="INDUSTRY"
                    industryName="Digital Therapeutics/ Mental Health/ SaMD"
                    durationLabel="PROJECT DURATION"
                    durationValue="3 years, ongoing"
                    mainImage="/images/casestudies/therapeutic-img1.webp"
                    imgClass="bg-[#1a1a1a] object-cover object-center"
                />
            </section>

            <section className="dtcbt-challenges bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Project Scope & Business Challenges</h2>
                    <p className="text-center mt-2 max-w-6xl mx-auto">The platform needed to deliver structured CBT within the constraints of regulated medical software. That meant balancing clinical sequencing, safety escalation, and traceability with a user experience that remained clear and accessible.</p>
                    <p className="text-center mt-2 font-semibold">Key challenges included:</p>

                    <Feature
                        title="Business Challenge"
                        linkText=""
                        linkHref=""
                        caseStudies={caseStudiesData}
                    />
                </div>
            </section>

            <DtcbtSolution />

            <AOSWrapper>
                <TechStackSection
                    title="Our Tech Stack"
                    techStackData={techStackData}
                    fiveColumnExpanded
                    remainingInOneRow
                    expandLabel="View More"
                    collapseLabel="View Less"
                />
            </AOSWrapper>
            <DtcbtCompliance />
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
                            The platform combined structured CBT delivery, patient self-management, safety workflows, content administration, and enterprise-grade controls in a single regulated digital health experience. The result was a clinically guided system designed for continuity, accessibility, and scalable organizational deployment.
                            </p>
                            </div>
                        </div>
                        <div className={`${style.grid.span(7)} text-white `}>
                            <ProvedChips data={chipsData} />
                        </div>
                    </div>
                </div>
            </section>

            <DtcbtResults />

            <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-3 2xl:px-0">
                <h2 className="sm:text-center sm:mx-auto">Building a regulated <span className="text-primary">digital</span> therapeutic?</h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[55%] mx-auto">
                Seasia helps healthcare organizations design and engineer secure, clinically structured digital therapeutics with the compliance, safety, and scalability required for real-world deployment.
                </p>

                <div className="sm:text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                    Talk to an Expert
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
