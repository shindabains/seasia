import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import Link from "next/link";
import MampSolution from "./MampSolution";
import MampCompliance from "./MampCompliance";
import MampResults from "./MampResults";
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

export default function MedicalAssociationMemberCaseStudy() {
    const techStackData = [
    {
        category: "Content platform",
        items: [
        { name: "Adobe Experience Manager", icon: "/images/casestudies/adobe-expereince.svg" },
        ],
    },
    {
        category: "Subscription platform",
        items: [
        { name: "AdvantageCS", icon: "/images/casestudies/advantage-cs.svg" },
        ],
    },
    {
        category: "Database",
        items: [
        { name: "SQL Server with certified DBA operations", icon: "/images/casestudies/sql-dba.svg" },
        ],
    },
    {
        category: "Standards & Integrations",
        items: [
        { name: "Subscription and entitlement management" },
        { name: "Member data management" },
        { name: "Content delivery and personalization" },
        { name: "Analytics, offers, targets and asset management" },
        ],
    },
    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/casestudies/member-medical-banner.webp"
                title={`A Ten-Year Engineering Partnership Behind a 25,000-Member Medical Association`}
                paragraph="The Massachusetts Medical Society serves 25,000 physicians and medical students and needed content and subscription infrastructure that simply does not fail - delivering to clinicians, researchers, students and anonymous readers from a single platform. Seasia has run that infrastructure for over ten years."
                buttonText="Discuss Long-Term Engagement"
                buttonLink="/contact"
                paddingY="2xl:py-7 py-16"
                blurEffect=""
            /> 
            <style>{`
              .mamp-overview img,
              .mamp-overview img[class*="object-contain"] {
                object-fit: cover !important;
                object-position: center center !important;
                padding-left: 0 !important;
                padding-right: 0 !important;
              }
              .mamp-overview img.Ai-learn-overviewimg {
                top: 0 !important;
                bottom: 0 !important;
                left: 0 !important;
                right: 0 !important;
                height: 100% !important;
                width: 100% !important;
                object-fit: cover !important;
                object-position: center center !important;
              }
              .mamp-overview .p-5 {
                padding-top: 0;
              }
              .mamp-overview .absolute.bottom-0 .bg-\[\#FFFFFFCC\] {
                background-color: #ffffff !important;
              }
              .mamp-overview .min-h-\[136px\] {
                min-height: 118px !important;
                padding-top: 1.15rem !important;
                padding-bottom: 1.15rem !important;
              }
              .mamp-overview .absolute.bottom-0 > div:last-child .uppercase {
                text-transform: none !important;
              }
              .mamp-challenges .provenresultcard.card {
                min-width: 340px;
                width: 340px;
              }
              @media (min-width: 768px) {
                .mamp-challenges .provenresultcard.card {
                  min-width: 400px;
                  width: 400px;
                }
              }
              @media (min-width: 1024px) {
                .mamp-challenges .provenresultcard.card {
                  min-width: 420px;
                  width: 420px;
                }
              }
              @media (min-width: 1280px) {
                .mamp-challenges .provenresultcard.card {
                  min-width: 440px;
                  width: 440px;
                }
              }
              @media (min-width: 1536px) {
                .mamp-challenges .provenresultcard.card {
                  min-width: 480px;
                  width: 480px;
                }
              }
            `}</style>
            <section className="mamp-overview px-2 xl:px-10 pb-10">
                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Overview"
                    paragraphs={[
                      "The Massachusetts Medical Society is a statewide professional association serving 25,000 physicians and medical students. It educates and advocates for the physicians of Massachusetts and their patients, contributes physician and patient perspectives to health-related legislation at state and federal level, supports public health, and provides expert advice on physician practice management.",
                      "Its digital operation rests on two platforms - AdvantageCS for subscription and membership management, and Adobe Experience Manager for content delivery - and it carries a harder requirement than most: member records, subscriptions and entitlements underpin everything the association publishes, so continuity is the baseline rather than a service level. The same content library also has to serve four audiences with different entitlements, from practicing physicians and medical students through researchers and anonymous public readers.",
                    ]}
                    industryLabel="INDUSTRY"
                    industryName="Healthcare Membership / Medical Publishing"
                    durationLabel="PROJECT DURATION"
                    durationValue="10+ years, ongoing"
                    mainImage="/images/casestudies/member-medical-img1.webp"
                    imgClass="bg-[#1a1a1a] object-cover object-center"
                />
            </section>

            <section className="mamp-challenges bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Project Scope & Business Challenges</h2>
                    <p className="text-center mt-2 max-w-6xl mx-auto">The association needed to keep membership, subscription, and entitlement operations continuously available while serving distinct audience groups from a shared content platform.</p>
                    <p className="text-center mt-2 font-semibold">Key challenges included:</p>

                    <Feature
                        title="Business Challenge"
                        linkText=""
                        linkHref=""
                        caseStudies={caseStudiesData}
                    />
                </div>
            </section>

            <MampSolution />

            <AOSWrapper>
                <TechStackSection
                    title="Our Tech Stack"
                    techStackData={techStackData}
                    fiveColumnExpanded
                />
            </AOSWrapper>
            <MampCompliance />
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
                            The engagement combined long-term platform operations with content delivery, audience personalization, and data-driven engagement capabilities. Seasia helped maintain operational continuity while strengthening how the association manages members, content, campaigns, and digital experiences at scale.
                            </p>
                            </div>
                        </div>
                        <div className={`${style.grid.span(7)} text-white `}>
                            <ProvedChips data={chipsData} />
                        </div>
                    </div>
                </div>
            </section>

            <MampResults />

            <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-3 2xl:px-0">
                <h2 className="sm:text-center sm:mx-auto">Looking for a <span className="text-primary">partner</span> who stays?</h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[55%] mx-auto">
                Seasia provides sustained engineering, platform operations, and digital experience support designed to evolve with your business over time.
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
