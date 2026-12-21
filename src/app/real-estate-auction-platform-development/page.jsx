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
} from "../data/real-estate-auction-platform-development";
import ProjectOverview from "../components/ui/ProjectOverview";

export default function GalettiCaseStudy() {
    const techStackData = [
    {
        category: "Frontend",
        items: [
        { name: "React 18", icon: "/images/icons/react-native.svg" },
        { name: "TypeScript", icon: "/images/icons/typescript.svg" },
        { name: "Redux Toolkit", icon: "/images/icons/redux.svg" },
        { name: "Webpack 5", icon: "/images/icons/webpack.svg" },
        { name: "Babel" },
        ],
    },
    {
        category: "UI",
        items: [
        { name: "Tailwind CSS", icon: "/images/icons/icon-casestudy/tailwind.svg" },
        { name: "FontAwesome Pro" },
        { name: "MUI Date Pickers", icon: "/images/icons/icon-casestudy/mui.svg" },
        ],
    },
    {
        category: "Real-Time Communication",
        items: [
        { name: "Socket.io", icon: "/images/icons/icon-casestudy/socket-io.svg" },
        ],
    },
    {
        category: "Backend",
        items: [
        { name: "Node.js", icon: "/images/icons/nodejs.svg" },
        { name: "TypeScript", icon: "/images/icons/typescript.svg" },
        { name: "Express.js", icon: "/images/icons/expressjs-yellow.svg" },
        { name: "TypeDI" },
        ],
    },
    {
        category: "Database & Cache",
        items: [
        { name: "PostgreSQL", icon: "/images/icons/postgresql.svg" },
        { name: "Mongoose", icon: "/images/icons/mongoose.svg" },
        { name: "Redis", icon: "/images/icons/redis.svg" },
        ],
    },
    {
        category: "Background Jobs & Scheduling",
        items: [
        { name: "Bull", icon: "/images/icons/icon-casestudy/bullmq.svg" },
        { name: "Agenda" },
        { name: "Node-Cron", icon: "/images/icons/nodejs.svg" },
        ],
    },
    {
        category: "Live Video & Audio",
        items: [
        { name: "Daily.co WebRTC", icon: "/images/icons/icon-casestudy/agora-sdk.svg" },
        { name: "Daily.co REST APIs", icon: "/images/icons/api-framework.svg" },
        ],
    },
    {
        category: "Cloud & Authentication",
        items: [
        { name: "Google Cloud Storage", icon: "/images/icons/google-cloud.svg" },
        { name: "Firebase Admin SDK", icon: "/images/icons/firebase.svg" },
        ],
    },
    {
        category: "Payments",
        items: [
        { name: "Payments", icon: "/images/icons/payment-gateway.svg" },
        { name: "Ozow", icon: "/images/icons/payment.svg" },
        ],
    },
    {
        category: "Communication",
        items: [
        { name: "SendGrid", icon: "/images/icons/sendgrid.svg" },
        { name: "Nodemailer", icon: "/images/icons/gmail.svg" },
        { name: "Twilio", icon: "/images/icons/twilio.svg" },
        ],
    },
    {
        category: "Documents & Media Processing",
        items: [
        { name: "Puppeteer", icon: "/images/icons/pdfkit.svg" },
        { name: "Sharp" },
        ],
    },
    {
        category: "Security",
        items: [
        { name: "Argon2", icon: "/images/icons/encryption.svg" },
        { name: "BcryptJS", icon: "/images/icons/bcryptjs.svg" },
        { name: "JWT", icon: "/images/icons/jwt.svg" },
        { name: "Helmet", icon: "/images/icons/helmetjs.svg" },
        ],
    },
    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/casestudies/galetti-banner.png"
                title={`Real Estate Auction Platform Development for High-Value Commercial Assets `}
                paragraph="Seasia developed Galetti, an enterprise-grade commercial real estate and asset auction platform designed to manage high-value property sales through secure, real-time competitive bidding. The platform supports complex commercial auctions without compromising bidding speed or fairness. "
                buttonText="Build Your Auction Platform "
                buttonLink="/contact"
                paddingY="2xl:py-7 py-16"
                blurEffect=""
            />
            <style>{`
              .galetti-overview img,
              .galetti-overview img[class*="object-contain"] {
                object-fit: cover !important;
                object-position: top center !important;
                padding-left: 0 !important;
                padding-right: 0 !important;
              }
              .galetti-overview img.Ai-learn-overviewimg {
                height: calc(100% - 210px) !important;
                bottom: auto !important;
                width: 100% !important;
                object-fit: cover !important;
                object-position: center top !important;
              }
              .galetti-overview .p-5 {
                padding-top: 0;
              }
              .galetti-overview .min-h-\[136px\] {
                min-height: 210px !important;
              }
              .galetti-challenges .provenresultcard.card {
                min-width: 340px;
                width: 340px;
              }
              @media (min-width: 768px) {
                .galetti-challenges .provenresultcard.card {
                  min-width: 400px;
                  width: 400px;
                }
              }
              @media (min-width: 1024px) {
                .galetti-challenges .provenresultcard.card {
                  min-width: 420px;
                  width: 420px;
                }
              }
              @media (min-width: 1280px) {
                .galetti-challenges .provenresultcard.card {
                  min-width: 440px;
                  width: 440px;
                }
              }
              @media (min-width: 1536px) {
                .galetti-challenges .provenresultcard.card {
                  min-width: 480px;
                  width: 480px;
                }
              }
            `}</style>
            <section className="galetti-overview px-2 xl:px-10">
                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Project Overview"
                    paragraphs={[
                      "Galetti is a sophisticated real estate bidding platform developed to support commercial property auctions, asset disposition, and competitive bidding at enterprise scale. ",
                      "Unlike conventional listing platforms, the system manages the complete auction lifecycle, from bidder registration and verification to live bidding, lot transitions, payments, invoicing, and post-auction administration. ",
                      "The platform supports scheduled and live auctions, proxy bidding, floor bids, vendor bids, live video streaming, soft-closing rules, and multi-tenant client operations, making it suitable for complex, high-value property and asset transactions. ",
                    ]}
                    industryLabel="INDUSTRY"
                    industryName="Real Estate / Digital Auctions / PropTech"
                    durationLabel="PROJECT DURATION"
                    durationValue={`1 Year`}
                    mainImage="/images/casestudies/galetti-img1.png"
                    imgClass="bg-[#1a1a1a] object-cover object-center"
                />
            </section>

            <section className="galetti-challenges bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Project Scope & Business Challenges</h2>
                    <p className="text-center mt-2 max-w-6xl mx-auto font-semibold">Real estate auction software development introduces considerably different technical requirements from standard property listing or marketplace applications. Auction state can change within milliseconds, and every bidder must see an accurate representation of that state. </p>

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
                        <p className="text-center text-white  sm:mx-auto">Seasia approached the engagement as an enterprise online auction platform development initiative, designing both the auction engine and the supporting operational infrastructure around real-time reliability. </p>
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Real-Time Bidding Engine "}
                                    description={
                                        <>
                                            Socket.io was implemented to synchronize bid activity between the backend, connected bidder interfaces, and auction administration systems. Bid updates, auction status, lot transitions, and bidder activity can be propagated in real time, keeping participants aligned with the current auction state. 
                                        </>
                                    }
                                    icon={<SolarIcons.GalettiIcon8 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Soft-Closing Anti-Sniping Logic "}
                                    description={
                                        <>
                                            Seasia implemented soft-closing functionality that automatically extends an auction when qualifying bids arrive close to the scheduled closing time. Instead of allowing a last-second bid to immediately end the auction, other bidders receive additional time to respond, creating a more competitive auction process.
                                        </>
                                    }
                                    icon={<SolarIcons.GalettiIcon9 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Proxy Auto-Bidding "}
                                    description={
                                        <>
                                            Buyers can configure a maximum bid amount and allow the platform to automatically increase their bid when competing offers are received. The system continues bidding according to configured increments until the buyer's predetermined ceiling is reached. 
                                        </>
                                    }
                                    icon={<SolarIcons.GalettiIcon10 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Hybrid Online & Floor Bidding "}
                                    description={
                                        <>
                                            The platform supports digital bids alongside physical floor and vendor bids, enabling auction operators to manage hybrid auctions from a unified workflow. 
                                        </>
                                    }
                                    icon={<SolarIcons.GalettiIcon11 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Live Auctioneer Streaming "}
                                    description={
                                        <>
                                            Dolby.io WebRTC and REST APIs were integrated to provide live video and audio from the auction environment. This allows remote bidders to follow the auctioneer while participating digitally through the bidding interface. 
                                        </>
                                    }
                                    icon={<SolarIcons.GalettiIcon12 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Scheduled Auction Automation "}
                                    description={
                                        <>
                                            Bull, Redis, Agenda, and Node-Cron support background processing and scheduled auction operations, including auction activation, lot transitions, closing processes, scheduled tasks, notifications, and supporting workflow automation. 
                                        </>
                                    }
                                    icon={<SolarIcons.GalettiIcon13 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item`}>
                                <FlexiCard
                                    title={"Bidder Verification & Paddle Management "}
                                    description={
                                        <>
                                            The application incorporates bidder verification and paddle allocation so authorized participants can be clearly identified before participating in high-value auctions. 
                                        </>
                                    }
                                    icon={<SolarIcons.GalettiIcon14 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item`}>
                                <FlexiCard
                                    title={"Integrated Financial Workflows "}
                                    description={
                                        <>
                                            Peach Payments and Ozow were integrated for payment processing and deposit-related workflows. The platform also automates PDF invoice creation and distributes relevant financial documents through email. 
                                        </>
                                    }
                                    icon={<SolarIcons.GalettiIcon15 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item`}>
                                <FlexiCard
                                    title={"Multi-Tenant Administration"}
                                    description={
                                        <>
                                            Seasia developed centralized capabilities for managing multiple clients, properties, assets, bidders, auction configurations, and operational records within the same platform. 
                                        </>
                                    }
                                    icon={<SolarIcons.GalettiIcon16 />}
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
                            Through this real estate auction platform development engagement, Seasia delivered the infrastructure required to manage high-value commercial auctions from bidder onboarding through final transaction workflows. 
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
                <h2 className="sm:text-center max-w-[90%] sm:max-w-[50%] sm:mx-auto">Looking to Build a Real-Time Property or Asset or <span className="text-primary">Auction Platform?</span></h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[55%] mx-auto">
                From commercial property auctions and asset disposition to hybrid bidding, proxy bidding, live streaming, automated lot management, and payment integration, Seasia can engineer the infrastructure required for complex digital auction operations. 
                </p>

                <div className="sm:text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Plan Your Auction Platform 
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
