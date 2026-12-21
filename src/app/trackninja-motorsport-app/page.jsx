import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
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
//     title: "Motorsport App Development-TrackNinja - Seasia Infotech",
//     description: "Discover how Seasia Infotech transformed the motorsport experience with their cutting-edge TrackNinja tracking app. Connect with us and set a new standard.!",
// };

import {
    chipsData,
    caseStudiesData,
    healthcareData,


} from "../data/ninjadata";
import ProjectOverview from "../components/ui/ProjectOverview";

export default function ArtificialIntelligenceConsulting() {
    const techStackTrackNinjaData = [
        {
            category: "Frontend",
            items: [
                { name: "React Native", icon: "/images/icons/react-native.svg" },
                { name: "Flutter (cross-platform)", icon: "/images/icons/flutter.svg" },
            ],
        },
        {
            category: "Backend",
            items: [
                { name: "", icon: "/images/icons/nodejs.svg" },
                { name: ".NET Core", icon: "/images/icons/dotNet.svg" },
            ],
        },
        {
            category: "Database",
            items: [
                { name: "MongoDB", icon: "/images/icons/mongodb.svg" },
                { name: "PostgreSQL", icon: "/images/icons/postgresql.svg" }
            ],
        },

        {
            category: "Integrations",
            items: [
                { name: "GPS tracking APIs", icon: "/images/icons/gpsTrackingApi.svg" },
                { name: "Payment gateways", icon: "/images/icons/paymentGateway.svg" },
                { name: "Push Notification", icon: "/images/icons/pushNotification.svg" },
            ],
        },


    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/ninja-new.jpg"
                split
                imageBleed
                title={`Driving<span class='text-primary'> Motorsport Innovation </span>with TrackNinja`}
                paragraph="Seasia Infotech partnered with racing organizers to deliver TrackNinja, a next-gen motorsport app development solution that transforms how teams, racers, and fans engage. With live race tracking, driver performance analytics, and motorsport event management software, the platform enhances race-day experiences, empowers smarter decisions, and boosts fan engagement setting new benchmarks in Sports Tech."
                // item="The result:"
                // paragraph1=" faster design cycles, reduced costs, brand consistency, and a scalable branding design software trusted by organizations to deliver unique team identities. "
                buttonText="Partner with Us"
                buttonLink="/contact"
               paddingY="2xl:py-7 py-16"
            />
            {/* <div className={style.spacer.base}></div> */}
            <section className="px-2 xl:px-10">

                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Project Overview"
                    paragraphs={[
                        "Our client, a motorsport event organizer, needed a custom motorsport app development company to build a digital-first solution that could streamline event operations and enhance race-day experiences for racers, teams, and fans. The goal was to deliver real-time race tracking, advanced analytics, and seamless fan engagement bridging the gap between racing excitement and digital transformation. ",

                    ]}
                    industryLabel="INDUSTRY"
                    industryName="SportsTech / Motorsport "
                    durationLabel="PROJECT DURATION"
                    durationValue={`3 year - Ongoing`}
                    mainImage="/images/ninja5.png"
                />
            </section>

            <section className="bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Business Challenges</h2>
                    <p className="text-center mt-2">Motorsport events demanded a robust, reliable, and engaging digital solution to overcome challenges such as:</p>
                    <Feature
                        title="Business Challenge"
                        linkText=""
                        linkHref=""
                        caseStudies={caseStudiesData}
                    />

                </div>
            </section>
            <section className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed py-20" data-aos="fade-up">
                <div className="container mx-auto">
                    <div className=" backdrop-blur-lg shadow-2xl bg-black/10 px-3 2xl:p-20" data-aos="zoom-in"
                        data-aos-duration="700">
                        <h2 className="text-center text-white" data-aos="fade-down"
                            data-aos-delay="100">
                            Seasia’s Solution
                        </h2>
                        <p className="text-center text-white sm:mx-auto" data-aos="fade-up"
                            data-aos-delay="200">Seasia designed and implemented TrackNinja, a state-of-the-art racing analytics app, offering:</p>
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="200">
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            {" "}
                                            Discovery sessions with organizers, drivers, and fans to capture core needs.
                                        </>
                                    }
                                    icon={<Icons.Ninja5 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="400">
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Intuitive, mobile-first interface built for racers and spectators.
                                        </>
                                    }
                                    icon={<Icons.Ninja6 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="600">
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Integrated IoT in motorsport with real-time GPS tracking and telemetry for analytics."
                                    }
                                    icon={<Icons.Ninja7 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item  border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="800">
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Centralized race management system for scheduling, registration, and results."
                                    }
                                    icon={<Icons.Ninja8 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item  border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="1000">
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Fan engagement tools, including push notifications, live updates, and social sharing."
                                    }
                                    icon={<Icons.Ninja9 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item  border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="1200">
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Secure payments and ticketing system for seamless transactions."
                                    }
                                    icon={<Icons.Ninja10 />}
                                />
                            </div>


                        </div>
                    </div>
                </div>
            </section>
            <AOSWrapper>
                <TechStackSection techStackData={techStackTrackNinjaData} />
            </AOSWrapper>
            <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
                <div className="container mx-auto">
                    <div
                        className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                            }`}
                    >
                        <div className={`${style.grid.span(5)} text-white   self-stretch`}>
                            <h2 className="sticky top-[200px]">
                                Features Delivered
                            </h2>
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
            <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-3 2xl:px-0" data-aos="fade-up">

                <h2 className="sm:text-center sm:max-w-[70%] sm:mx-auto" data-aos="fade-up"
                    data-aos-delay="300">Transforming Motorsport with<span className="text-primary"> Seasia’s Expertise</span> </h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[70%] mx-auto" data-aos="fade-up"
                    data-aos-delay="600">
                    With TrackNinja, Seasia Infotech showcased how SportsTech solutions for racing events can revolutionize motorsport. From race timing software to digital transformation in motorsport, our solution empowered teams with data-driven decisions while delivering unforgettable experiences for fans.
                </p>
                <p className="sm:mt-4 mb-5 w-full sm:text-center font-bold mx-auto" data-aos="fade-up"
                    data-aos-delay="900">
                    Looking for custom racing app development or a digital platform for motorsport events?
                </p>

                <div className="sm:text-center mt-5" data-aos="zoom-in" data-aos-delay="1200">
                    <Link href="/contact" className="btn bg-white btn-outline">
                        Let’s Talk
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
