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
// export const metadata = {
//     title: "Salon Booking App Case Study - Seasia Infotech",
//     description: "The ARTHA, a spa booking app that allows automated check-ins, lets clients book appointments, online chat options, and a lot more for client satisfaction.",
// };

import {
    chipsData,
    caseStudiesData,
    healthcareData,


} from "../data/artha-data"
import TechStackSection from "../components/TechStackSection";
import ProjectOverview2 from "../components/ui/ProjectOverview2";
export default function ArtificialIntelligenceConsulting() {
    const techStackArthaData = [
        {
            category: "Frontend",
            items: [
                { name: "React (Web)", icon: "/images/icons/react-native.svg" },
                { name: "Swift (iOS)", icon: "/images/icons/swift.svg" },
                { name: "Kotlin (Android)", icon: "/images/icons/kotlin.svg" },
            ],
        },
        {
            category: "Backend",
            items: [
                { name: "", icon: "/images/icons/nodejs.svg" },
            ],
        },
        {
            category: "Database",
            items: [
                { name: "MongoDB", icon: "/images/icons/mongodb.svg" },
            ],
        },
        {
            category: "Payment Gateway",
            items: [
                { name: "", icon: "/images/icons/stripe.svg" },
            ],
        },
        {
            category: "Security Testing Tools",
            items: [
                { name: "VAPT", icon: "/images/icons/vapt.svg" },
                { name: "SAST methodologies", icon: "/images/icons/sast.svg" },
            ],
        },
    ];

    return (
        <main>
            <HeroSection
                imageSrc="/images/artha-new.jpg"
                split
                imageBleed
                title={`A Secure, Scalable Wellness Booking<span class='text-primary'> Experience for Artha</span>`}
                paragraph="Seasia developed a wellness booking mobile app for Artha, a private center in Los Angeles, enabling seamless scheduling for yoga, fitness, therapies, and advanced treatments like cryotherapy and infrared sauna. The mobile app for wellness services ensures secure, reliable bookings, enhancing usability and trust. This on-demand wellness mobile app positions Artha as a leader in the mobile app for health and wellness business."
                buttonText="Speak with Experts"
                buttonLink="/contact"
               paddingY="2xl:py-7 py-16"
            />
            {/* <div className={style.spacer.base}></div> */}
            <section className="px-2 xl:px-10">

                <ProjectOverview2
                    title="Project Overview"
                    paragraphs={[
                        "Artha, a premier wellness center in Los Angeles, envisioned a self-care appointment booking app that could simplify scheduling across yoga, fitness, spa therapies, massage, and advanced treatments.",
                        "Their goal was to create a holistic wellness app solution with:"
                    ]}
                    industryLabel="INDUSTRY"
                    industryName="Health & Wellness"
                    durationLabel="PROJECT DURATION"
                    durationValue="1 Year"
                    mainImage="/images/arthabg.png"
                    listItems={[
                        "Smooth appointment booking for diverse services.",
                        "A scalable wellness service scheduling app for fitness, yoga, and spa.",
                        "A safe and user-friendly secure booking system for wellness apps."
                    ]}
                />



            </section>


            <AOSWrapper>
                <section className="bg-[url('/images/feature-bg.webp')]  ">
                    <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                        <h2 className="text-center" data-aos="fade-down">Project Scope & Challenges</h2>
                        <p className="text-center mt-2" data-aos="fade-up" data-aos-delay="150">Before partnering with Seasia, Artha faced challenges with: </p>
                        <Feature
                            title="Business Challenge"
                            linkText=""
                            linkHref=""
                            caseStudies={caseStudiesData}
                        />

                    </div>
                </section>
            </AOSWrapper>
            <section className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed py-20" data-aos="fade-up">
                <div className="container mx-auto">
                    <div className=" backdrop-blur-lg shadow-2xl bg-black/10 px-3 2xl:p-20" data-aos="zoom-in"
                        data-aos-duration="700">
                        <h2 className="text-center text-white" data-aos="fade-down"
                            data-aos-delay="100">
                            Seasia’s Solution
                        </h2>
                        <p className="text-center text-white  sm:mx-auto" data-aos="fade-up"
                            data-aos-delay="200">Seasia designed and developed a health and wellness app development solution that:</p>
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="200">
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            {" "}
                                            Delivered a secure cross-platform wellness booking system (iOS, Android, Web).
                                        </>
                                    }
                                    icon={<Icons.Artha1 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="300">
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Integrated advanced Stripe workflows and cryotherapy booking features.
                                        </>
                                    }
                                    icon={<Icons.Artha2 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="400">
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Conducted VAPT to remediate high-severity security flaws."
                                    }
                                    icon={<Icons.Artha3 />}
                                />
                            </div>

                            <div className={`${style.grid.span(6)} text-white legacy-item`} data-aos="fade-up"
                                data-aos-delay="500">
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Performed SAST to patch permission misconfigurations."
                                    }
                                    icon={<Icons.Artha4 />}
                                />
                            </div>
                            <div className={`${style.grid.span(6)} text-white legacy-item`} data-aos="fade-up"
                                data-aos-delay="600">
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Ensured user-first design for smooth booking, rescheduling, and payments. "
                                    }
                                    icon={<Icons.Artha5 />}
                                />
                            </div>


                        </div>
                    </div>
                </div>
            </section>

            <AOSWrapper>
                <TechStackSection techStackData={techStackArthaData} />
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

                <h2 className="sm:text-center sm:max-w-[90%]  sm:mx-auto" data-aos="fade-up"
                    data-aos-delay="300">Transforming<span className="text-primary">  Self-Care with Secure </span> Digital Wellness Platforms </h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:w-[80%] mx-auto" data-aos="fade-up"
                    data-aos-delay="600">
                    Seasia’s expertise as a wellness app development company enabled Artha to reimagine client engagement. By combining mobile app development solutions with security, scalability, and usability, Artha now leads with confidence in the wellness industry. Looking to build a yoga and fitness booking app for your wellness business?
                </p>

                <div className="sm:text-center  mt-5" data-aos="zoom-in" data-aos-delay="900">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Build Your Platform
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
