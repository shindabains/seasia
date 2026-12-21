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

import {
    chipsData,
    caseStudiesData,


} from "../data/government-portal-development";
import ProjectOverview from "../components/ui/ProjectOverview";

export default function AraMaharashtra() {
    const techStackData = [
    {
        category: "Frontend",
        items: [
        { name: "React Native", icon: "/images/icons/react-native.svg" },
        { name: "TypeScript", icon: "/images/icons/typescript.svg" },
        { name: "Vite", icon: "/images/icons/vite.svg" },
        { name: "Zustand", icon: "/images/icons/zustand.svg" },
        ],
    },
    {
        category: "UI",
        items: [
        { name: "Material UI v7", icon: "/images/icons/mui.svg" },
        { name: "Emotion", icon: "/images/icons/emotion.svg" },
        { name: "TailwindCSS v4", icon: "/images/icons/tailwindcss.svg" },
        { name: "Radix UI", icon: "/images/icons/radixUi.svg" },
        { name: "Lucide", icon: "/images/icons/lucide.svg" },
        ],
    },
    {
        category: "Forms & Validation",
        items: [
        { name: "React Hook Form", icon: "/images/icons/reactHookForm.svg" },
        { name: "Formik", icon: "/images/icons/formik.svg" },
        { name: "Yup", icon: "/images/icons/yup.svg" },
        { name: "Zod", icon: "/images/icons/zod.svg" },
        ],
    },
    {
        category: "Authentication",
        items: [
        { name: "Keycloak JS", icon: "/images/icons/keycloak.svg" },
        { name: "Keycloak Connect", icon: "/images/icons/keycloak.svg" },
        { name: "JWT", icon: "/images/icons/jwt.svg" },
        ],
    },
    {
        category: "Payment Integrations",
        items: [
        { name: "Stripe Connect", icon: "/images/icons/stripe.svg" },
        { name: "Stripe Direct Charges", icon: "/images/icons/stripe.svg" },
        { name: "Paystack Subaccounts", icon: "/images/icons/paystack.svg" },
        { name: "Paystack Split Payments", icon: "/images/icons/paystack.svg" },
        { name: "Mobile Money", icon: "/images/icons/payment-gateway.svg" },
        ],
    },
    {
        category: "Authentication & Identity",
        items: [
        { name: "JWT", icon: "/images/icons/jwt.svg" },
        { name: "Firebase Admin", icon: "/images/icons/firebase.svg" },
        { name: "bcrypt", icon: "/images/icons/encryption.svg" },
        { name: "Apple Sign-in", icon: "/images/icons/apple.svg" },
        { name: "Social authentication", icon: "/images/icons/authentication.svg" },
        ],
    },
    {
        category: "Cloud & Storage",
        items: [
        { name: "AWS S3", icon: "/images/icons/s3.svg" },
        { name: "AWS SES", icon: "/images/icons/email.svg" },
        { name: "Google Cloud BigQuery", icon: "/images/icons/bigQuery.svg" },
        ],
    },
    {
        category: "Analytics",
        items: [
        { name: "Google Analytics Data API", icon: "/images/icons/googleAnalytics.svg" },
        ],
    },
    {
        category: "Communication Services",
        items: [
        { name: "Twilio", icon: "/images/icons/twilio.svg" },
        { name: "Nodemailer", icon: "/images/icons/gmail.svg" },
        { name: "AWS SES", icon: "/images/icons/email.svg" },
        ],
    },
    {
        category: "Ticketing & Document Generation",
        items: [
        { name: "PDFKit", icon: "/images/icons/pdfkit.svg" },
        { name: "ExcelJS", icon: "/images/icons/exceljs.svg" },
        { name: "bwip-js", icon: "/images/icons/bwip.svg" },
        { name: "Canvas", icon: "/images/icons/htmlCanvas.svg" },
        ],
    },
    {
        category: "DevOps & Automation",
        items: [
        { name: "Docker", icon: "/images/icons/docker.svg" },
        { name: "node-cron", icon: "/images/icons/nodejs.svg" },
        { name: "Prettier", icon: "/images/icons/prettier.svg" },
        ],
    },
    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/casestudies/arm-banner.png"
                title={`Government Portal Development for Centralized Admissions & Regulatory Governance`}
                paragraph="Seasia developed a secure, state-level digital governance platform to streamline admission scrutiny, institutional intake management, reservation verification, grievance handling, regulatory hearings, fee processing, and executive reporting. "
                buttonText="Build Your Government Portal"
                buttonLink="/contact"
                paddingY="2xl:py-7 py-16"
                blurEffect=""
            />
            {/* <div className={style.spacer.base}></div> */}
            <style>{`
              .ara-overview img,
              .ara-overview img[class*="object-contain"] {
                object-fit: cover !important;
                object-position: top center !important;
                padding-left: 0 !important;
                padding-right: 0 !important;
              }
              .ara-overview img.Ai-learn-overviewimg {
                height: calc(100% - 136px) !important;
                bottom: auto !important;
                width: 100% !important;
                object-fit: cover !important;
                object-position: top center !important;
              }
              .ara-overview .p-5 {
                padding-top: 0;
              }
              .ara-challenges .provenresultcard.card {
                min-width: 340px;
                width: 340px;
              }
              @media (min-width: 768px) {
                .ara-challenges .provenresultcard.card {
                  min-width: 400px;
                  width: 400px;
                }
              }
              @media (min-width: 1024px) {
                .ara-challenges .provenresultcard.card {
                  min-width: 420px;
                  width: 420px;
                }
              }
              @media (min-width: 1280px) {
                .ara-challenges .provenresultcard.card {
                  min-width: 440px;
                  width: 440px;
                }
              }
              @media (min-width: 1536px) {
                .ara-challenges .provenresultcard.card {
                  min-width: 480px;
                  width: 480px;
                }
              }
            `}</style>
            <section className="ara-overview px-2 xl:px-10">
                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Project Overview"
                    paragraphs={[
                      "The client is a public-sector regulatory authority responsible for overseeing large-scale higher-education admission processes across multiple institutions. ",
                      "The organization required a centralized platform capable of handling candidate scrutiny, institutional submissions, reservation validation, fee collection, grievances, hearings, approvals, and regulatory reporting through clearly defined workflows. ",
                      "Seasia developed an enterprise-grade government portal that connects candidates, educational institutions, scrutiny teams, regional authorities, directorates, committees, and administrators within a single role-driven system. ",
                    ]}
                    industryLabel="INDUSTRY"
                    industryName="GovTech / Public Sector"
                    durationLabel="PROJECT DURATION"
                    durationValue={`1 Year`}
                    mainImage="/images/casestudies/arm-img1.png"
                    imgClass="bg-[#1a1a1a] object-cover object-top"
                />

            </section>


            <section className="ara-challenges bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Project Scope & Business Challenges</h2>
 <p className="text-center mt-2 max-w-6xl mx-auto font-semibold">This government portal development engagement involved more than moving administrative forms online. The system had to standardize regulatory processes across institutions while maintaining security, traceability, and role-level control.</p>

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
                        <p className="text-center text-white  sm:mx-auto">Seasia designed and developed the platform as a centralized e-governance software development solution with tightly controlled workflows, enterprise authentication, secure payments, cloud-based document storage, and administrative reporting.</p>
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Seven Role-Based Dashboards"}
                                    description={
                                        <>
                                            Dedicated dashboards were developed for candidates, institutes, scrutiny officers, regional officers, directors, regulatory committee members, and administrators. Each dashboard exposes only the functions, records, and workflow actions relevant to that specific user role.
                                        </>
                                    }
                                    icon={<SolarIcons.AraIcon8 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Multi-Tier Scrutiny & Approval Workflows "}
                                    description={
                                        <>
                                            Seasia implemented structured application and approval flows to support movement of records across institutional and regulatory levels. This enables applications to be reviewed, escalated, approved, queried, or returned according to defined administrative processes. 
                                        </>
                                    }
                                    icon={<SolarIcons.AraIcon9 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Enterprise Authentication & SSO"}
                                    description={
                                        <>
                                            Keycloak was implemented for centralized identity, authentication, and session management. JWT-based authentication further supports secure communication between application components. 
                                        </>
                                    }
                                    icon={<SolarIcons.AraIcon10 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Government Document Management "}
                                    description={
                                        <>
                                            Candidate and institutional documents are securely uploaded and stored through Google Cloud Storage. The system supports the documentation required for academic eligibility, reservation verification, income validation, and regulatory scrutiny. 
                                        </>
                                    }
                                    icon={<SolarIcons.AraIcon11 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Integrated Payment Processing "}
                                    description={
                                        <>
                                            AirPay v4 was integrated to support online fee collection. The payment workflow includes transaction processing, AES-based encryption, CRC-32 checksum validation, IPN/webhook handling, transaction confirmation, and dynamic PDF receipt generation. 
                                        </>
                                    }
                                    icon={<SolarIcons.AraIcon12 />}
                                />
                            </div>
                             <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Grievance & Hearing Engine "}
                                    description={
                                        <>
                                            Seasia developed structured workflows for candidate grievances and committee proceedings. The system supports grievance submission, review, hearing processes, decision recording, and supporting administrative records. 
                                        </>
                                    }
                                    icon={<SolarIcons.AraIcon13 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Cloud-Native Deployment "}
                                    description={
                                        <>
                                            The solution was containerized using Docker and deployed through Google Cloud Run, supporting scalable application delivery and simplified deployment management. 
                                        </>
                                    }
                                    icon={<SolarIcons.AraIcon14 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Real-Time & Multi-Channel Communication "}
                                    description={
                                        <>
                                            The portal supports communication through Socket.io, email, SendGrid, Nodemailer, and Tata Tele SMS. This enables automated updates and operational notifications across different stakeholder groups. 
                                        </>
                                    }
                                    icon={<SolarIcons.AraIcon15 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Administrative Reporting "}
                                    description={
                                        <>
                                            The reporting layer supports structured downloads in Excel, CSV, and PDF. This allows government users to review data, generate operational reports, and maintain formal records. 
                                        </>
                                    }
                                    icon={<SolarIcons.AraIcon16 />}
                                />
                            </div>
                            {/* <div className={`${style.grid.span(4)} text-white legacy-item`}>
                                <FlexiCard
                                    title={"Audit-Ready Reporting"}
                                    description={
                                        <>
                                            Centralized reporting gives administrators better insight into applications, approvals, payments, grievance activity, and operational performance.
                                        </>
                                    }
                                    icon={<SolarIcons.AraIcon17 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item`}>
                                <FlexiCard
                                    title={"Continuous Quality Assurance"}
                                    description={
                                        <>
                                            Manual and automated testing were incorporated throughout the project lifecycle to validate admission workflows, portal stability, and functionality across user roles.
                                        </>
                                    }
                                    icon={<SolarIcons.AraIcon18 />}
                                />
                            </div> */}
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
                                Outcomes & Features Delivered 
                            </h2>
                            <p>
                            Through this government portal software development engagement, Seasia delivered a centralized system capable of managing complex regulatory workflows across candidates, institutions, officers, committees, and administrators. 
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
                <h2 className="sm:text-center max-w-[90%] sm:max-w-[50%] sm:mx-auto">Planning a Secure Government or <span className="text-primary">Regulatory Digital Platform?</span></h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[55%]  mx-auto">
                From citizen-facing portals and document scrutiny systems to multi-level approvals, payments, grievance management, and regulatory reporting, Seasia can build digital platforms around complex government workflows. 
                </p>
               

                <div className="sm:text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Start Your E-Governance Project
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
