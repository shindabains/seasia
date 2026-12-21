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
} from "../data/restaurant-management-software-development";
import ProjectOverview from "../components/ui/ProjectOverview";

export default function TevioCaseStudy() {
    const techStackData = [
    {
        category: "Frontend",
        items: [
        { name: "React 19", icon: "/images/icons/react-native.svg" },
        { name: "TypeScript 5.9", icon: "/images/icons/typescript.svg" },
        { name: "Vite 7 with SWC", icon: "/images/icons/vite-swc.svg" },
        
        ],
    },
    {
        category: "Backend",
        items: [
        { name: "Node.js ES Modules", icon: "/images/icons/nodejs.svg" },
        { name: "Express.js", icon: "/images/icons/expressjs-yellow.svg" },
        ],
    },
    {
        category: "Architechture",
        items: [
        { name: "5 Microservices", icon: "/images/icons/microservices.svg" },
        { name: "Auth, Admin", icon: "/images/icons/icon-casestudy/auth.svg" },
        { name: "Restaurant", icon: "/images/icons/icon-casestudy/restaurant.svg" },
        { name: "Notification", icon: "/images/icons/icon-casestudy/notifications.svg" },
       
        ],
    },
    {
        category: "Database & Cache",
        items: [
        { name: "PostgreSQL", icon: "/images/icons/icon-casestudy/postgrey.svg" },
        { name: "Sequelize, Redis", icon: "/images/icons/icon-casestudy/sequelize.svg" },
        { name: "Redis", icon: "/images/icons/icon-casestudy/redis.svg" },
        ],
    },
    {
        category: "UI",
        items: [
        { name: "Tailwind CSS 3.4", icon: "/images/icons/icon-casestudy/tailwind.svg" },
        { name: "Flow bite React", icon: "/images/icons/icon-casestudy/flowbite.svg" },
        { name: "MUI v6", icon: "/images/icons/icon-casestudy/mui.svg" },
        { name: "Styled Components", icon: "/images/icons/icon-casestudy/styled-components.svg" },
        ],
    },
    {
        category: "State & Async Communication",
        items: [
        { name: "Zustand", icon: "/images/icons/icon-casestudy/zustand.svg" },
        { name: "Axios", icon: "/images/icons/icon-casestudy/axios.svg" },
        { name: "Socket.io", icon: "/images/icons/icon-casestudy/socket-io.svg" },

        ],
    },
    {
        category: "Queues",
        items: [
        { name: "BullMQ", icon: "/images/icons/icon-casestudy/bullmq.svg" },
        { name: "Redis", icon: "/images/icons/icon-casestudy/redis.svg" },
        ],
    },
    {
        category: "Validation",
        items: [
        { name: "Formik", icon: "/images/icons/icon-casestudy/formik.svg" },
        { name: "Yup", icon: "/images/icons/icon-casestudy/yup.svg" },
        { name: "Express Validator", icon: "/images/icons/icon-casestudy/express-validator.png" },
        { name: "Sequelize Validations", icon: "/images/icons/icon-casestudy/sequelize.svg" },
        ],
    },
    {
        category: "Search",
        items: [
        { name: "Typesense", icon: "/images/icons/websocket.svg" },
        { name: "Fuzzy & Geospatial Search", icon: "/images/icons/icon-casestudy/fuzi-icon.svg" },
        ],
    },
    {
        category: "Visualization & Export",
        items: [
            { name: "Chart.js", icon: "/images/icons/icon-casestudy/chart-js.svg" },
            { name: "Highcharts", icon: "/images/icons/icon-casestudy/highcharts.svg" },
            { name: "React PDF Viewer", icon: "/images/icons/icon-casestudy/react-pdf-viewer.svg" },
            { name: "XLSX", icon: "/images/icons/icon-casestudy/xls.svg" },
        ],
    },
    {
        category: "Real-Time & Media",
        items: [
            { name: "Socket.io", icon: "/images/icons/icon-casestudy/socket-io.svg" },
            { name: "TipTap", icon: "/images/icons/icon-casestudy/tiptap.svg" },
            { name: "Agora SDK", icon: "/images/icons/icon-casestudy/agora-sdk.svg" },
        ],
    },
    {
        category: "Push & Communication",
        items: [
        { name: "APNs", icon: "/images/icons/icon-casestudy/apns.svg" },
        { name: "Firebase Cloud Messaging", icon: "/images/icons/icon-casestudy/firebase-cloud.svg" },
        { name: "Twilio SMS", icon: "/images/icons/icon-casestudy/twilio-sms.svg" },
        ],
    },
    {
        category: "Payments & Payouts",
        items: [
        { name: "Paystack Subaccounts", icon: "/images/icons/icon-casestudy/paystack.svg" },
        { name: "Transfers", icon: "/images/icons/icon-casestudy/transfers.svg" },
        { name: "Mobile Money", icon: "/images/icons/icon-casestudy/mobile-money.svg" },
        { name: "Cards" },
        ],
    },
    {
        category: "Authentication & Security",
        items: [
        { name: "Google OAuth", icon: "/images/icons/icon-casestudy/google-auth.svg" },
        { name: "Apple Sign-In", icon: "/images/icons/icon-casestudy/apple.svg" },
        { name: "Azure MSAL", icon: "/images/icons/icon-casestudy/azure.svg" },
        { name: "JWT", icon: "/images/icons/icon-casestudy/jwt.svg" },
        { name: "RBAC", icon: "/images/icons/icon-casestudy/RBAC.svg" },
        { name: "Redis Rate Limiting", icon: "/images/icons/icon-casestudy/redis.svg" },
        ],
    },
    {
        category: "Cloud & Monitoring",
        items: [
        { name: "AWS S3", icon: "/images/icons/icon-casestudy/aws-s3.svg" },
        { name: "AWS CloudFront", icon: "/images/icons/icon-casestudy/aws-cloudfront.svg" },
        { name: "Sentry", icon: "/images/icons/icon-casestudy/sentry.svg" },
        ],
    },
    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/casestudies/tevio-banner.png"
                title={`Restaurant Management Software Development for Multi-Service Vendor Operations`}
                paragraph="Seasia developed Tevio, an enterprise-grade merchant management ecosystem built for restaurant owners, food vendors, grocery sellers, and catering providers. The platform brings live order management, catalogs, reservations, promotions, payouts, staff permissions, customer communication, and delivery operations into a unified vendor command center."
                buttonText="Digitize Your Restaurant"
                buttonLink="/contact"
                paddingY="2xl:py-7 py-16"
                blurEffect=""
                imageClass="object-cover object-left"
                unoptimized 
            />
            <style>{`
              .tevio-overview img,      
              .tevio-overview img[class*="object-contain"] {
                object-fit: cover !important;
                object-position: top center !important;
                padding-left: 0 !important;
                padding-right: 0 !important;
              }
              .tevio-overview img.Ai-learn-overviewimg {
                height: calc(100% - 210px) !important;
                bottom: auto !important;
                width: 100% !important;
                object-fit: cover !important;
                object-position: center top !important;
              }
              .tevio-overview .p-5 {
                padding-top: 0;
              }
              .tevio-overview .min-h-\[136px\] {
                min-height: 210px !important;
              }
              .tevio-challenges .provenresultcard.card {
                min-width: 340px;
                width: 340px;
              }
              @media (min-width: 768px) {
                .tevio-challenges .provenresultcard.card {
                  min-width: 400px;
                  width: 400px;
                }
              }
              @media (min-width: 1024px) {
                .tevio-challenges .provenresultcard.card {
                  min-width: 420px;
                  width: 420px;
                }
              }
              @media (min-width: 1280px) {
                .tevio-challenges .provenresultcard.card {
                  min-width: 440px;
                  width: 440px;
                }
              }
              @media (min-width: 1536px) {
                .tevio-challenges .provenresultcard.card {
                  min-width: 480px;
                  width: 480px;
                }
              }
            `}</style>
            <section className="tevio-overview px-2 xl:px-10">
                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Project Overview"
                    paragraphs={[
                      "Tevio is a full-stack restaurant management software platform developed to centralize day-to-day merchant operations across multiple service models.",
                      "The system enables vendors to manage live orders, menus, inventory, reservations, promotional campaigns, financial settlements, staff permissions, customer interactions, and delivery coordination through a single web-based interface.",
                      "Underneath the merchant portal, Seasia implemented a five-service backend architecture that separates authentication, administration, restaurant operations, orders, and notifications into independently managed domains.",
                    ]}
                    industryLabel="INDUSTRY"
                    industryName="Food & Beverage / Logistics & Delivery / FinTech"
                    durationLabel="PROJECT DURATION"
                    durationValue={`2 Years`}
                    mainImage="/images/casestudies/tevio-img1.png"
                    imgClass="bg-[#1a1a1a] object-cover object-top"
                    unoptimized
                />

            </section>


            <section className="tevio-challenges bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Project Scope & Business Challenges</h2>
 <p className="text-center mt-2 max-w-6xl mx-auto font-semibold">The project required more than standard food delivery software development. Tevio had to support several merchant use cases within the same ecosystem while maintaining consistent workflows, real-time performance, and financial controls.</p>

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
                        <p className="text-center text-white  sm:mx-auto">Seasia developed Tevio as a scalable restaurant management software development project built around domain separation, event-driven communication, real-time updates, and automated financial workflows.</p>
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Unified Merchant Command Center "}
                                    description={
                                        <>
                                            A React-based single-page application provides vendors with centralized access to live orders, menus and inventory, reservations, catering inquiries, promotions, advertising, payouts, employee management, customer communication, and reports and revenue data. This reduces the need for merchants to manage operations across disconnected tools. 
                                        </>
                                    }
                                    icon={<SolarIcons.TevioIcon8 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Domain-Driven Microservices Architecture  "}
                                    description={
                                        <>
                                            The backend was divided into five dedicated services: authentication, administration, restaurant, orders, and notifications. This separation allows different business domains to evolve independently while reducing coupling across the wider platform. 
                                        </>
                                    }
                                    icon={<SolarIcons.TevioIcon9 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Live Order Management"}
                                    description={
                                        <>
                                            Seasia developed a real-time Kanban-style order interface using Socket.io. Merchants receive live order-state updates along with audio and visual alerts, allowing restaurant teams to respond quickly without repeatedly refreshing or polling the server. 
                                        </>
                                    }
                                    icon={<SolarIcons.TevioIcon10 />}
                                />
                            </div>

                         
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Menu & Inventory Management "}
                                    description={
                                        <>
                                            Merchants can manage their catalogs through a drag-and-drop interface supporting menu items, product variants, add-ons, pricing, availability, and stock toggles. This gives vendors direct control over product availability and configuration. 
                                        </>
                                    }
                                    icon={<SolarIcons.TevioIcon11 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Smart Promotion & Advertising Engine "}
                                    description={
                                        <>
                                            Seasia implemented promotional logic across both frontend and backend layers. The system supports promotional campaigns, promo codes, seasonal offers, off-peak promotions, advertising placements, and validation rules. This allows merchants to run offers while applying safeguards against commercially unsustainable discount combinations. 
                                        </>
                                    }
                                    icon={<SolarIcons.TevioIcon12 />}
                                />
                            </div>
                             <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Automated Paystack Payout Pipeline "}
                                    description={
                                        <>
                                            Vendor and driver payouts were automated using Paystack, Redis, and BullMQ. The platform supports bank payouts, mobile money, subaccounts, transfers, and card-related transaction flows. Queue-based processing helps move settlement workflows away from manual operations and provides better control over asynchronous financial tasks. 
                                        </>
                                    }
                                    icon={<SolarIcons.TevioIcon13 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Search & Discovery with Typesense "}
                                    description={
                                        <>
                                            Typesense was integrated into the Restaurant service to provide fast fuzzy and geospatial search. This improves discovery when users enter incomplete search terms or look for nearby restaurants and products based on location. 
                                        </>
                                    }
                                    icon={<SolarIcons.TevioIcon14 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Reservations & Dine-In Management "}
                                    description={
                                        <>
                                            The platform supports table reservations and dine-in workflows, including reminder functionality to help vendors manage scheduled customer visits. 
                                        </>
                                    }
                                    icon={<SolarIcons.TevioIcon15 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item`}>
                                <FlexiCard
                                    title={"Catering Workflows "}
                                    description={
                                        <>
                                            Catering providers can receive inquiries and generate quotes through dedicated workflows within the same vendor ecosystem. 
                                        </>
                                    }
                                    icon={<SolarIcons.TevioIcon16 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item`}>
                                <FlexiCard
                                    title={"Granular Role-Based Access Control  "}
                                    description={
                                        <>
                                            The system allows merchants to create employee roles with carefully scoped permissions. Operational staff can access the functions they need without automatically gaining visibility into financial or administrative settings. 
                                        </>
                                    }
                                    icon={<SolarIcons.TevioIcon17 />}
                                />
                            </div>
                           
                            <div className={`${style.grid.span(4)} text-white legacy-item`}>
                                <FlexiCard
                                    title={"Secure Multi-Provider Authentication  "}
                                    description={
                                        <>
                                            Authentication capabilities include Google OAuth, Apple Sign-In, Azure MSAL, and JWT verification. Redis-based rate limiting provides an additional layer of request protection. 
                                        </>
                                    }
                                    icon={<SolarIcons.TevioIcon18 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item`}>
                                <FlexiCard
                                    title={"Real-Time Communication & Notifications  "}
                                    description={
                                        <>
                                            A dedicated Notification microservice manages event-driven communication through Socket.io, Apple push notification service, Firebase cloud messaging, and Twilio SMS. This supports real-time updates for merchants, customers, and drivers. 
                                        </>
                                    }
                                    icon={<SolarIcons.TevioIcon19 />}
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
                                Through the Tevio restaurant management software development engagement, Seasia delivered a multi-service platform capable of supporting merchant operations across ordering, fulfillment, promotions, payments, reservations, catering, and staff management.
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
                <h2 className="sm:text-center max-w-[90%] sm:max-w-[50%] sm:mx-auto">Planning a Restaurant, Delivery, or  <span className="text-primary">Multi-Service Merchant Platform?</span></h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[55%]  mx-auto">
                Whether you need a restaurant order management system, vendor portal, food delivery ecosystem, grocery delivery platform, automated payout engine, or multi-service hospitality solution, Seasia can architect the platform around your operating model. 
                </p>
               

                <div className="sm:text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                    Modernize Your Restaurant 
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
