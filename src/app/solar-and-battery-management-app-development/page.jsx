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
    healthcareData,


} from "../data/solar-battery-data"
import ProjectOverview from "../components/ui/ProjectOverview";

export default function ArtificialIntelligenceConsulting() {
    const techStackOnlineGisData = [

        {
            category: "Mobile App Development",
            items: [
                { name: "Android Native", icon: "/images/icons/androidNative.svg" },
                { name: "Flutter", icon: "/images/icons/flutter.svg" },
                 { name: "Dart", icon: "/images/icons/androidNative.svg" },
            ],
        },
        {
            category: "Programming Languages",
            items: [
                { name: "Kotlin", icon: "/images/icons/kotlin.svg" },
                { name: "Java", icon: "/images/icons/java.svg" },
            ],
        },
        {
            category: "Wireless Communication",
            items: [
                { name: "Bluetooth Low Energy", icon: "/images/icons/ble.svg" },
                { name: "BLE GATT Protocol", icon: "/images/icons/blePrtocol.svg" },

            ],
        },
        {
            category: "Battery & IoT Integration",
            items: [
                { name: "(BMS) Integration", icon: "/images/icons/bmsIntegration.svg" },
                 { name: "IoT Device Communication", icon: "/images/icons/iotDevice.svg" },
            ],
        },
        {
            category: "Payment Integration",
            items: [
                { name: "EMI", icon: "/images/icons/emi-integration.svg" },
            ],
        },
        {
            category: "Scanning & Verification",
            items: [
                { name: "BSI", icon: "/images/icons/bsi.svg" },
            ],
        },
        {
            category: "Admin & Operations",
            items: [
                { name: "Admin Web Panel", icon: "/images/icons/adminWebPanel.svg" },
            ],
        },
        {
            category: "Analytics & Visualization",
            items: [
                { name: "Performance Visualization", icon: "/images/icons/performanceVisualization.svg" },
            ],
        },
         {
            category: "Backend & APIs",
            items: [
                { name: "REST APIs", icon: "/images/icons/restApi.svg" },
                 { name: "Cloud Backend Services", icon: "/images/icons/cloudStorage.svg" },
            ],
        },
        {
            category: "Maps & Location Services",
            items: [
                { name: "Google Maps", icon: "/images/icons/google-maps.svg" },
                { name: "GPS Integration", icon: "/images/icons/gpsIntegration.svg" },
            ],
        },
        {
            category: "Notifications & Alerts",
            items: [
                { name: "Firebase Push Notifications", icon: "/images/icons/firebase.svg" },
            ],
        },
    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/solar-battery-banner-bg.png"
                title={`Powering Solar Adoption and Smart Battery Monitoring for <span class='text-primary'>Cygni Energy </span>`}
                paragraph="Cygni Energy partnered with Seasia Infotech to build a digital ecosystem for solar adoption, installation tracking, and BLE-enabled battery monitoring. The solution helped customers assess solar feasibility, request surveys, manage payments, track installations, and monitor smart battery performance in real time, all through intuitive mobile applications backed by a centralized admin system."
                buttonText="Build Your Renewable Energy App"
                buttonLink="/contact"
                paddingY="2xl:py-7 py-16"
                blurEffect=""
            />
            {/* <div className={style.spacer.base}></div> */}
            <section className="px-2 xl:px-10">
                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Project Overview"
                    paragraphs={[
                        "Cygni Energy needed a digital solution that could simplify solar adoption for customers while giving its internal teams better visibility into installations, payments, surveys, equipment delivery, and battery performance.", "Seasia combined two projects into one broader renewable energy mobile app development initiative: a solar installation and customer management platform, and a BLE-enabled battery management system mobile app. Together, these solutions helped Cygni improve customer onboarding, reduce manual intervention, support field engineers, and deliver real-time visibility into solar and energy storage operations. ",

                    ]}
                    industryLabel="INDUSTRY"
                    industryName="Renewable Energy"
                    durationLabel="PROJECT DURATION"
                    durationValue={`4 Years and Ongoing Support`}
                    mainImage="/images/solar-bg.png"
                />


            </section>


            <section className="bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Project Scope & Business Challenges</h2>
                    <p className="text-center mt-2 max-w-6xl mx-auto">Cygni Energy's traditional solar assessment process depended heavily on manual site visits, offline data collection, and consultant-led quotations. This slowed down customer acquisition and increased operational costs. The company also needed a mobile-first way to monitor smart batteries, support field engineers, and display live battery health data in a simple, accessible format. </p>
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
                        <p className="text-center text-white  sm:mx-auto" >Seasia Infotech built a complete renewable energy mobile app ecosystem for Cygni Energy.</p>
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item `}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            {" "}
                                            The solar application allowed customers to check solar feasibility, upload rooftop images, request surveys, view proposals, select payment options, and track installation progress.
                                        </>
                                    }
                                    icon={<SolarIcons.Gass1 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item `}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            The admin panel enabled Cygni's internal teams to manage customers, engineers, payments, shipments, complaints, and proposal workflows from one place.
                                        </>
                                    }
                                    icon={<SolarIcons.Gass2 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item `}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Seasia also developed a BLE battery monitoring app that connected with smart battery epacks and displayed live battery performance metrics such as State of Charge, State of Health, voltage, temperature, current, power, and charge/discharge cycles. "
                                    }
                                    icon={<SolarIcons.Gass3 />}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <AOSWrapper>
                <TechStackSection
                    techStackData={techStackOnlineGisData}
                    fiveColumnExpanded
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
                               Outcomes <br />& Features Delivered 
                            </h2>
                            <p>
                                Seasia delivered a connected solar and battery management platform that improved customer convenience, operational control, and real-time energy monitoring for Cygni Energy. 
                            </p>
                            </div>
                            
                        </div>
                        <div className={`${style.grid.span(7)} text-white `}>
                            <ProvedChips data={chipsData} />
                        </div>
                    </div>
                </div>
            </section>
            <section>
                <Bulletsection {...healthcareData} />
            </section>
            <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-3 2xl:px-0">

                <h2 className="sm:text-center sm:max-w-[90%]  sm:mx-auto">Build Smarter Energy <span className="text-primary"> Solutions with Seasia</span></h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[50%]  mx-auto">
                   From solar installation apps to BLE battery monitoring platforms, Seasia Infotech helps renewable energy businesses build scalable, secure, and user-friendly digital products.
                </p>
               

                <div className="sm:text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                       Start Your Renewable Energy App Project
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
