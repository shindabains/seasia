import { Fragment } from "react";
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


} from "../data/event-ticketing-platform-development";
import ProjectOverview from "../components/ui/ProjectOverview";

export default function MultiMarketEventTicketingPlatform() {
    const techStackData = [
    {
        category: "Backend",
        items: [
        { name: "Node.js", icon: "/images/icons/nodejs.svg" },
        { name: "Express.js", icon: "/images/icons/express.svg" },
        ],
    },
    {
        category: "AI & Machine Learning",
        items: [
        { name: "Python", icon: "/images/icons/python.svg" },
        { name: "FastAPI", icon: "/images/icons/fastapi.svg" },
        { name: "Scikit-learn", icon: "/images/icons/scikit-learn.svg" },
        { name: "statsmodels", icon: "" },
        { name: "pandas", icon: "/images/icons/pandas.svg" },
        { name: "SQLAlchemy", icon: "" },
        ],
    },
    {
        category: "Database & Caching",
        items: [
        { name: "PostgreSQL", icon: "/images/icons/postgresql.svg" },
        { name: "Sequelize ORM", icon: "" },
        { name: "Redis", icon: "/images/icons/redis.svg" },
        { name: "ioredis", icon: "/images/icons/redis.svg" },
        { name: "Bull", icon: "" },
        ],
    },
    {
        category: "Real-Time Communication",
        items: [
        { name: "Socket.IO", icon: "/images/icons/websocket.svg" },
        { name: "Socket.IO Redis Adapter", icon: "" },
        ],
    },
    {
        category: "Payment Integrations",
        items: [
        { name: "Stripe Connect", icon: "" },
        { name: "Stripe Direct Charges", icon: "" },
        { name: "Paystack Subaccounts", icon: "" },
        { name: "Paystack Split Payments", icon: "" },
        { name: "Mobile Money", icon: "" },
        ],
    },
    {
        category: "Authentication & Identity",
        items: [
        { name: "JWT", icon: "/images/icons/jwt.svg" },
        { name: "Firebase Admin", icon: "/images/icons/firebase.svg" },
        { name: "bcrypt", icon: "/images/icons/encryption.svg" },
        { name: "Apple Sign-in", icon: "/images/icons/applePay.svg" },
        { name: "social authentication", icon: "/images/icons/authentication.svg" },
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
        { name: "PDFKit", icon: "" },
        { name: "ExcelJS", icon: "" },
        { name: "bwip-js", icon: "" },
        { name: "Canvas", icon: "" },
        ],
    },
    {
        category: "DevOps & Automation",
        items: [
        { name: "Docker", icon: "/images/icons/docker.svg" },
        { name: "node-cron", icon: "/images/icons/nodejs.svg" },
        { name: "Prettier", icon: "" },
        ],
    },
    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/casestudies/venivibe-banner.png"
                title={`Event Ticketing Platform Development for a Multi-Market Event Ecosystem`}
                paragraph="Seasia developed a feature-rich event ticketing platform that gives organizers one place to create and promote events, manage ticket sales, process payments, communicate with attendees, and track performance."
                buttonText="Build Your Ticketing Platform"
                buttonLink="/contact"
                paddingY="2xl:py-7 py-16"
                blurEffect=""
            />
            {/* <div className={style.spacer.base}></div> */}
            <style>{`
              .venivibe-overview img,
              .venivibe-overview img[class*="object-contain"] {
                object-fit: cover !important;
                object-position: top center !important;
                padding-left: 0 !important;
                padding-right: 0 !important;
              }
              .venivibe-overview img.Ai-learn-overviewimg {
                height: calc(100% - 136px) !important;
                bottom: auto !important;
                width: 100% !important;
                object-fit: cover !important;
                object-position: top center !important;
              }
              .venivibe-overview .p-5 {
                padding-top: 0;
              }
              .venivibe-challenges .provenresultcard.card {
                min-width: 340px;
                width: 340px;
              }
              @media (min-width: 768px) {
                .venivibe-challenges .provenresultcard.card {
                  min-width: 400px;
                  width: 400px;
                }
              }
              @media (min-width: 1024px) {
                .venivibe-challenges .provenresultcard.card {
                  min-width: 420px;
                  width: 420px;
                }
              }
              @media (min-width: 1280px) {
                .venivibe-challenges .provenresultcard.card {
                  min-width: 440px;
                  width: 440px;
                }
              }
              @media (min-width: 1536px) {
                .venivibe-challenges .provenresultcard.card {
                  min-width: 480px;
                  width: 480px;
                }
              }
            `}</style>
            <section className="venivibe-overview px-2 xl:px-10">
                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Overview"
                    paragraphs={[
                      <Fragment key="overview-intro">The client required a comprehensive custom event ticketing <strong>platform</strong> capable of supporting both event organizers and attendees throughout the complete event lifecycle.</Fragment>,
                      "The platform enables organizers to publish events, configure multiple ticket types, manage pricing and promotions, receive settlements, advertise events, and analyze sales performance. Customers can discover events, purchase tickets, receive digital passes, request eligible refunds, and interact with support through the same ecosystem.",
                      "As the product expanded internationally, the architecture also had to accommodate regional payment infrastructure, regulatory requirements, multiple currencies, recurring revenue models, and independently scalable application services.",
                    ]}
                    industryLabel="INDUSTRY"
                    industryName="Events & Entertainment / Ticketing-as-a-Service"
                    durationLabel="PROJECT DURATION"
                    durationValue={`Ongoing engagement since June 2024`}
                    mainImage="/images/casestudies/venivibe-img1.png"
                    imgClass="bg-[#1a1a1a] object-cover object-top"
                />

            </section>


            <section className="venivibe-challenges bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Project Scope & Business Challenges</h2>
                    <p className="text-center mt-2 max-w-6xl mx-auto">The project required considerably more than conventional event ticketing software development. The platform needed to address several operational and technical challenges simultaneously. 
 </p>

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
                        <p className="text-center text-white  sm:mx-auto">Seasia approached the project as an <strong>end-to-end event management platform development initiative</strong> rather than a standalone ticketing application.
The platform was architected around <strong>independently deployable services</strong>, allowing <strong>critical areas of the system</strong> to scale and evolve without creating dependencies across the entire application.</p>
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"User & Organizer Management"}
                                    description={
                                        <>
                                            Seasia developed a dedicated user service supporting email and social authentication, Apple sign-in, organizer onboarding, bank and mobile money payout configuration, and OTP-based password recovery.
                                        </>
                                    }
                                    icon={<SolarIcons.VeniIcon8 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Event Management"}
                                    description={
                                        <>
                                            The event service that enables organizers to control the complete publishing workflow, including event creation, event categories, ticket configurations, pricing options, refund policies, custom event settings, favorites, and more.
                                        </>
                                    }
                                    icon={<SolarIcons.VeniIcon9 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Order & Revenue Management"}
                                    description={
                                        <>
                                            A dedicated order service that manages ticket orders, sponsorship transactions, advertisement transactions, stripe payments, Paystack transactions, and recurring billing workflows.
                                        </>
                                    }
                                    icon={<SolarIcons.VeniIcon10 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Multi-Gateway Payment Architecture"}
                                    description={
                                        <>
                                            For Ghana-based organizers, Seasia implemented Paystack Subaccounts and Split Payments so organizer earnings can be routed directly according to configured settlement rules.
                                        </>
                                    }
                                    icon={<SolarIcons.VeniIcon11 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Mobile Money Payment Flows"}
                                    description={
                                        <>
                                            Paystack-based Mobile Money transactions use OTP authorization along with webhook verification and idempotent ticket issuance. This prevents duplicate ticket creation when payment notifications are retried or delayed.
                                        </>
                                    }
                                    icon={<SolarIcons.VeniIcon12 />}
                                />
                            </div>
                             <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Automated Subscription Management"}
                                    description={
                                        <>
                                            Recurring sponsorship and advertising products are managed through automated cron-based billing and lifecycle workflows. Database locking and atomic processing controls were introduced to prevent overlapping workers from creating duplicate subscriptions or billing actions.
                                        </>
                                    }
                                    icon={<SolarIcons.VeniIcon13 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item !border-l-0`}>
                                <FlexiCard
                                    title={"Notifications & Customer Communication"}
                                    description={
                                        <>
                                            The platform supports real-time and asynchronous communication through email, SMS, push notifications, and socket-based real-time alerts.
                                        </>
                                    }
                                    icon={<SolarIcons.VeniIcon14 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item `}>
                                <FlexiCard
                                    title={"Reporting & Analytics"}
                                    description={
                                        <>
                                            Organizers can monitor event and sales performance through analytics dashboards supported by Google Analytics and BigQuery integrations. Reports can also be exported in Excel and PDF formats.
                                        </>
                                    }
                                    icon={<SolarIcons.VeniIcon15 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item `}>
                                <FlexiCard
                                    title={"AI/ML Insights"}
                                    description={
                                        <>
                                            A dedicated Python and FastAPI-based AI/ML service provides the foundation for data analysis and intelligent platform insights.
                                        </>
                                    }
                                    icon={<SolarIcons.VeniIcon16 />}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <AOSWrapper>
                <TechStackSection
                    title="Our Tech Stack"
                    titleDescription="The platform was structured using a scalable, secure, and integration-ready technology stack suitable for fintech, retail, and payment workflows."
                    techStackData={techStackData}
                    fiveColumnExpanded
                    expandLabel="View More"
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
                              Through this event ticketing system development engagement, Seasia delivered a scalable platform covering the complete organizer and attendee journey.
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
                <h2 className="sm:text-center sm:max-w-[90%] sm:mx-auto">Planning Your Own Event Ticketing or <span className="text-primary"> Event Management </span> Platform?</h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[50%]  mx-auto">
                 Whether you need a multi-vendor event ticketing platform, integrated payments, recurring billing, organizer management, analytics, or a completely custom event ecosystem, Seasia can engineer the architecture around your business model.
                </p>
               

                <div className="sm:text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                       Start a Conversation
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
