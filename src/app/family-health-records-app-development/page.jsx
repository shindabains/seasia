import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import * as SolarIcons from "./solarIcons";
import Link from "next/link";
import FlexiCard from "../components/FlexiCard";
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
} from "../data/family-health-records-app-development";
import ProjectOverview from "../components/ui/ProjectOverview";

export default function BloomCaseStudy() {
    const techStackData = [
    {
        category: "iOS ",
        items: [
        { name: "Swift", icon: "/images/icons/swift.svg" },
        { name: "Objective-C", icon: "/images/icons/icon-casestudy/objective-c.svg" },
        ],
    },
    {
        category: "Android",
        items: [
        { name: "Kotlin", icon: "/images/icons/kotlin.svg" },
        { name: "Jawa", icon: "/images/icons/icon-casestudy/js.svg" },
        ],
    },
    {
        category: "Backend",
        items: [
        { name: "Node.js with Express", icon: "/images/icons/nodejs.svg" },
        { name: "Python", icon: "/images/icons/icon-casestudy/python.svg" },
        { name: "Django", icon: "/images/icons/icon-casestudy/dj.svg" },
        ],
    },
    {
        category: "Database",
        items: [
        { name: "PostgreSQL", icon: "/images/icons/postgresql.svg" },
        { name: "MongoDB", icon: "/images/icons/icon-casestudy/mongo-db.svg" },
        ],
    },
    {
        category: "Cloud",
        items: [
        { name: "AWS EC2, S3", icon: "/images/icons/aws.svg" },
        { name: "RDS", icon: "/images/icons/icon-casestudy/rds.svg" },
        ],
    },
    {
        category: "Third-Party",
        items: [
        { name: "Data Requisite health content", icon: "/images/icons/icon-casestudy/requisite.svg" },
        { name: "social login through OAuth", icon: "/images/icons/icon-casestudy/social-login.svg" },
        ],
    },
    {
        category: "Push",
        items: [
        { name: "Firebase", icon: "/images/icons/icon-casestudy/firebase.svg" },
        { name: "AWS", icon: "/images/icons/aws.svg" },
        ],
    },
    {
        category: "SMS & Email",
        items: [
        { name: "Twilio", icon: "/images/icons/icon-casestudy/twilio-sms.svg" },
        { name: "Amazon SES", icon: "/images/icons/icon-casestudy/amazon-ses.svg" },
        ],
    },
    
    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/casestudies/bloom-banner.png"
                title={`Family Health Records App Development for Unified Healthcare Management `}
                paragraph="Seasia supported the development of Bloom, a digital health platform designed to help families organize, access, and share medical information from one place. The app gives users a more structured way to manage healthcare for themselves and their dependents. "
                buttonText="Build Your Health Platform "
                buttonLink="/contact"
                paddingY="2xl:py-7 py-16"
                blurEffect=""
            />
            <style>{`
              .bloom-overview img,
              .bloom-overview img[class*="object-contain"] {
                object-fit: cover !important;
                object-position: top center !important;
                padding-left: 0 !important;
                padding-right: 0 !important;
              }
              /* Clip image at red line — stop above Industry / Duration cards */
              .bloom-overview img.Ai-learn-overviewimg {
                height: calc(100% - 136px) !important;
                bottom: auto !important;
                top: 0 !important;
                left: 0 !important;
                right: 0 !important;
                width: 100% !important;
                object-fit: cover !important;
                object-position: center top !important;
              }
              .bloom-overview .p-5 {
                padding-top: 0;
              }
              .bloom-overview .absolute.bottom-0 {
                gap: 0 !important;
              }
              .bloom-overview .absolute.bottom-0 .bg-\[\#FFFFFFCC\] {
                background-color: #ffffff !important;
              }
              .bloom-challenges .provenresultcard.card {
                min-width: 340px;
                width: 340px;
              }
              @media (min-width: 768px) {
                .bloom-challenges .provenresultcard.card {
                  min-width: 400px;
                  width: 400px;
                }
              }
              @media (min-width: 1024px) {
                .bloom-challenges .provenresultcard.card {
                  min-width: 420px;
                  width: 420px;
                }
              }
              @media (min-width: 1280px) {
                .bloom-challenges .provenresultcard.card {
                  min-width: 440px;
                  width: 440px;
                }
              }
              @media (min-width: 1536px) {
                .bloom-challenges .provenresultcard.card {
                  min-width: 480px;
                  width: 480px;
                }
              }
            `}</style>
            <section className="bloom-overview px-2 xl:px-10">
                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Project Overview"
                    paragraphs={[
                      "Bloom is a family health records management app created to address one of the most common problems in personal healthcare: important medical information being distributed across hospitals, laboratories, prescriptions, insurance records, email attachments, and physical documents. ",
                      "The platform allows users to create individual health profiles for family members and organize medical information within a single mobile experience. ",
                      "Users can upload and manage health documents, track medications and appointments, maintain caregiver access, and quickly retrieve relevant information when speaking with healthcare providers. ",
                    ]}
                    industryLabel="INDUSTRY"
                    industryName="Digital Health / HealthTech"
                    durationLabel="PROJECT DURATION"
                    durationValue={`5 years`}
                    mainImage="/images/casestudies/bloom-img1.png"
                    imgClass="bg-[#1a1a1a] object-cover object-top"
                />
            </section>

            <section className="bloom-challenges bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Project Scope & Business Challenges</h2>
                    <p className="text-center mt-2 max-w-6xl mx-auto font-semibold">The central challenge behind this family health records app development project was not simply digital document storage. The platform needed to make healthcare information genuinely usable for families managing multiple people, providers, treatments, and appointments. </p>

                    <Feature
                        title="Business Challenge"
                        linkText=""
                        linkHref=""
                        caseStudies={caseStudiesData}
                    />
                </div>
            </section>

            <section className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
                <div className="container mx-auto">
                    <div className=" backdrop-blur-lg shadow-2xl bg-black/10 px-3 2xl:p-20">
                        <h2 className="text-center text-white">
                           Solution Offered by Seasia
                        </h2>
                        <p className="text-center text-white  sm:mx-auto">Seasia's contribution centered around creating a digital experience that simplifies how users organize and interact with personal and family healthcare information. </p>
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Centralized Health Records"}
                                    description={
                                        <>
                                            Bloom allows users to bring different types of medical information into one health record system, including prescriptions, laboratory reports, medical images, insurance-related documents, consultation records, and other healthcare documents. Records can be associated with the relevant family member, making retrieval more structured.
                                        </>
                                    }
                                    icon={<SolarIcons.BloomIcon8 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Quick Record Upload & Sharing"}
                                    description={
                                        <>
                                            Users can upload health documents and retrieve them when required for consultations or ongoing care. Relevant information can also be shared with healthcare providers, helping reduce the need to carry or locate physical documentation.
                                        </>
                                    }
                                    icon={<SolarIcons.BloomIcon9 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Consolidated Medical Calendar"}
                                    description={
                                        <>
                                            Health-related events can be organized through a centralized calendar, giving users greater visibility into medications, appointments, and other planned healthcare activities.
                                        </>
                                    }
                                    icon={<SolarIcons.BloomIcon10 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Multi-Member Family Profiles"}
                                    description={
                                        <>
                                            The app supports separate profiles for multiple family members and dependents. This allows caregivers to manage records for children, elderly family members, and other dependents through one account while keeping individual health histories organized.
                                        </>
                                    }
                                    icon={<SolarIcons.BloomIcon11 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Medication Management"}
                                    description={
                                        <>
                                            The platform includes medication tracking and reminder capabilities to help users maintain treatment schedules. This is particularly useful when families are managing several prescriptions across different members.
                                        </>
                                    }
                                    icon={<SolarIcons.BloomIcon12 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Digital Health Card"}
                                    description={
                                        <>
                                            Bloom includes a QR-enabled digital health card designed to provide convenient access to important health information. As records are updated, the digital health profile can remain connected to the user's latest stored information.
                                        </>
                                    }
                                    icon={<SolarIcons.BloomIcon13 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item`}>
                                <FlexiCard
                                    title={"Appointment Reminders"}
                                    description={
                                        <>
                                            Users can organize medical appointments and receive reminders through the application, reducing the likelihood of missed consultations or follow-ups.
                                        </>
                                    }
                                    icon={<SolarIcons.BloomIcon14 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item`}>
                                <FlexiCard
                                    title={"Health Tracking"}
                                    description={
                                        <>
                                            Users can maintain health-related measurements and information over time and create a more structured history for discussion with doctors.
                                        </>
                                    }
                                    icon={<SolarIcons.BloomIcon15 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item`}>
                                <FlexiCard
                                    title={"Privacy-Focused Data Management"}
                                    description={
                                        <>
                                            The platform emphasizes secure handling of personal medical data through encryption and privacy controls. Given the sensitivity of health information, access management and secure storage form an important part of the overall solution.
                                        </>
                                    }
                                    icon={<SolarIcons.BloomIcon16 />}
                                />
                            </div>
                            <div className="hidden"></div>
                        </div>
                    </div>
                </div>
            </section>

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
                            Through this personal health records app development engagement, Bloom provides users with a more organized way to manage healthcare information across multiple family members. 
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
                <h2 className="sm:text-center max-w-[90%] sm:max-w-[50%] sm:mx-auto">Planning a Family Health Records or <span className="text-primary"> Digital Healthcare Platform? </span></h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[55%] mx-auto">
                Whether you are building a personal health record application, patient document platform, caregiver solution, medication tracker, or broader digital health ecosystem, Seasia can help structure the product around usability, data security, integrations, and long-term scalability. 
                </p>

                <div className="sm:text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Start Your Health App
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
