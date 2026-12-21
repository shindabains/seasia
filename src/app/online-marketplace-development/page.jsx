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


} from "../data/online-marketplace-development";
import ProjectOverview from "../components/ui/ProjectOverview";

export default function BidJones() {
    const techStackData = [
    {
        category: "Web Application",
        items: [
        { name: "Angular", icon: "/images/icons/angular.svg" },
        ],
    },
    {
        category: "Mobile Applications",
        items: [
        { name: "Mobile Applications Android, iOS", icon: "/images/icons/apple.svg" },
        ],
    },
    {
        category: "Backend",
        items: [
        { name: "Backend Laravel", icon: "/images/icons/laravel.svg" },
        ],
    },
    {
        category: "Database",
        items: [
        { name: "Database MySQL", icon: "/images/icons/mySql.svg" },
        ],
    },
    {
        category: "API Architecture",
        items: [
        { name: "REST APIs", icon: "/images/icons/restApi.svg" },
        ],
    },
    {
        category: "Real-Time Communication",
        items: [
        { name: "Firebase", icon: "/images/icons/firebase.svg" },
        ],
    },
    {
        category: "Push Notifications",
        items: [
        { name: "Firebase Cloud Messaging", icon: "/images/icons/firebaseCloudMessaging.svg" },
        ],
    },
    {
        category: "AI & Image Moderation",
        items: [
        { name: "OpenAI API", icon: "/images/icons/openAiApi.svg" },
        ],
    },
    {
        category: "API Architecture",
        items: [
        { name: "PayPal", icon: "/images/icons/paypal.svg" },
        ],
    },
    {
        category: "Version Control",
        items: [
        { name: "Git", icon: "/images/icons/git.svg" },
        ],
    },
    {
        category: "Cloud & Hosting",
        items: [
        { name: "AWS", icon: "/images/icons/aws.svg" },
        ],
    },
    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/casestudies/bidjone-banner.png"
                title={`Online Marketplace Development for Buy, Sell, Trade & Auction Experiences`}
                paragraph="Seasia developed BidJones, a complete online marketplace and auction ecosystem for Web, Android, and iOS. Built from the ground up, the platform supports Buy, Sell, Trade, and Free marketplace models alongside auctions, real-time bidding, buyer-seller communication, location-based discovery, secure payments, AI-assisted image moderation, and app-wide notifications."
                buttonText="Build Your Online Marketplace"
                buttonLink="/contact"
                paddingY="2xl:py-7 py-16"
                blurEffect=""
            />
            {/* <div className={style.spacer.base}></div> */}
            <style>{`
              .bidjones-overview img,
              .bidjones-overview img[class*="object-contain"] {
                object-fit: cover !important;
                object-position: top center !important;
                padding-left: 0 !important;
                padding-right: 0 !important;
              }
              .bidjones-overview img.Ai-learn-overviewimg {
                height: calc(100% - 136px) !important;
                bottom: auto !important;
                width: 100% !important;
                object-fit: cover !important;
                object-position: top center !important;
              }
              .bidjones-overview .p-5 {
                padding-top: 0;
              }
              .bidjones-challenges .provenresultcard.card {
                min-width: 340px;
                width: 340px;
              }
              @media (min-width: 768px) {
                .bidjones-challenges .provenresultcard.card {
                  min-width: 400px;
                  width: 400px;
                }
              }
              @media (min-width: 1024px) {
                .bidjones-challenges .provenresultcard.card {
                  min-width: 420px;
                  width: 420px;
                }
              }
              @media (min-width: 1280px) {
                .bidjones-challenges .provenresultcard.card {
                  min-width: 440px;
                  width: 440px;
                }
              }
              @media (min-width: 1536px) {
                .bidjones-challenges .provenresultcard.card {
                  min-width: 480px;
                  width: 480px;
                }
              }
            `}</style>
            <section className="bidjones-overview px-2 xl:px-10">
                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Project Overview"
                    paragraphs={[
                      "BidJones is a multi-purpose C2C marketplace designed to give users greater flexibility in how they list, discover, acquire, and exchange products.",
                      "Instead of limiting users to conventional buying and selling, the platform supports four distinct interaction models: Buy, Sell, Trade, and Free, along with auction-based transactions and competitive bidding.",
                      "Seasia developed the ecosystem across web and mobile platforms using shared backend services, enabling consistent marketplace functionality across devices while supporting real-time communication, location-based product discovery, AI moderation, payments, and notifications.",
                    ]}
                    industryLabel="INDUSTRY"
                    industryName="Online Marketplace / E-commerce"
                    durationLabel="PROJECT DURATION"
                    durationValue={`2 Years`}
                    mainImage="/images/casestudies/bidjone-img1.png"
                    imgClass="bg-[#1a1a1a] object-cover object-top"
                />

            </section>


            <section className="bidjones-challenges bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Project Scope & Business Challenges</h2>
 <p className="text-center mt-2 max-w-6xl mx-auto font-semibold">This online marketplace development project required the platform to support several transaction models and user journeys without creating fragmented experiences. </p>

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
                        <p className="text-center text-white  sm:mx-auto">Seasia delivered an end-to-end marketplace app development solution covering marketplace workflows, auctions, real-time communication, location services, payments, AI-assisted moderation, and cross-platform delivery.</p>
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Buy, Sell, Trade & Free Marketplace Workflows"}
                                    description={
                                        <>
                                            BidJones was designed around four distinct marketplace models. Users can list products for direct sale, purchase available items, propose product trades, and list or acquire products for free. The underlying workflows manage the relevant listing, user, status, and transaction logic for each marketplace model.
                                        </>
                                    }
                                    icon={<SolarIcons.BidJonesIcon10 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"7-Day Bid Follow-Up Workflow"}
                                    description={
                                        <>
                                            A structured seven-day workflow was implemented to manage follow-up and re-bidding scenarios after initial bidding activity. This helps keep auction interactions active without leaving bid states indefinitely unresolved.
                                        </>
                                    }
                                    icon={<SolarIcons.BidJonesIcon11 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Location & Radius-Based Search"}
                                    description={
                                        <>
                                            The discovery engine allows users to search using keywords, categories, geographic location, worldwide search, and custom radius. Distance preferences can be configured in either kilometers or miles.
                                        </>
                                    }
                                    icon={<SolarIcons.BidJonesIcon12 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Auction & Bidding Engine"}
                                    description={
                                        <>
                                            Seasia developed an integrated auction workflow supporting auction creation, bid submission, bid validation, bid acceptance, auction status tracking, follow-up actions, and re-bidding logic. This gives sellers an alternative to fixed-price marketplace transactions while maintaining defined bidding rules.
                                        </>
                                    }
                                    icon={<SolarIcons.BidJonesIcon13 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Cross-Platform Marketplace Experience"}
                                    description={
                                        <>
                                            The web application was developed in Angular, while dedicated Android and iOS applications provide mobile access. All platforms connect to shared Laravel-based backend services through REST APIs, helping maintain consistent marketplace logic across channels.
                                        </>
                                    }
                                    icon={<SolarIcons.BidJonesIcon14 />}
                                />
                            </div>
                             <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"AI-Assisted Image Moderation"}
                                    description={
                                        <>
                                            The OpenAI API was integrated to help identify potentially inappropriate or vulgar images uploaded by sellers. This provides an additional moderation layer within the listing workflow and helps marketplace administrators maintain content quality.
                                        </>
                                    }
                                    icon={<SolarIcons.BidJonesIcon15 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item`}>
                                <FlexiCard
                                    title={"Real-Time Buyer-Seller Chat"}
                                    description={
                                        <>
                                            Firebase powers in-platform communication between buyers and sellers. Users can discuss products, transaction details, availability, and marketplace activity without leaving the application.
                                        </>
                                    }
                                    icon={<SolarIcons.BidJonesIcon16 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item`}>
                                <FlexiCard
                                    title={"Event-Driven Push Notifications"}
                                    description={
                                        <>
                                            Firebase Cloud Messaging powers application-wide notifications for marketplace events such as new bids, bid acceptance, product availability, listing updates, transaction activity, and relevant marketplace events.
                                        </>
                                    }
                                    icon={<SolarIcons.BidJonesIcon17 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item`}>
                                <FlexiCard
                                    title={"Integrated Payments"}
                                    description={
                                        <>
                                            PayPal was integrated to support secure online payment flows directly within the marketplace ecosystem.
                                        </>
                                    }
                                    icon={<SolarIcons.BidJonesIcon18 />}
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
                             Through this C2C marketplace development engagement, Seasia delivered a cross-platform ecosystem capable of supporting traditional marketplace interactions, auction-based transactions, location-aware discovery, and real-time engagement.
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
                <h2 className="sm:text-center max-w-[90%] sm:max-w-[50%] sm:mx-auto">Planning a Marketplace That Goes Beyond Basic Buying and Selling?</h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[55%]  mx-auto">
                Whether you are building a C2C marketplace, auction ecosystem, multi-vendor platform, location-based commerce application, or AI-enabled marketplace, Seasia can develop the underlying product architecture around your transaction model and growth requirements.
                </p>
               

                <div className="sm:text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                            Build Your Marketplace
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
