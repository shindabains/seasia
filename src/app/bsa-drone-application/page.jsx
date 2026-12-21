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
import Boldresult from "../components/Boldresult";
// export const metadata = {
//     title: "BSA Drone Application for the Scouts - Seasia Infotech",
//     description: "Seasia built an Easy Drone Controlling app. With BSA Drone Application, Scouts can control the drone systems with their smartphones. Learn more.",
// };

import {
    chipsData,
    caseStudiesData,
    healthcareData,


} from "../data/drone-data";
import Bulletsection from "../components/Bulletsection";
import ProjectOverview from "../components/ui/ProjectOverview";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
export default function ArtificialIntelligenceConsulting() {
    const techStackBsaDroneData = [
        {
            category: "Frontend",
            items: [
                { name: "Qt IDE", icon: "/images/icons/qtIde.svg" },
            ],
        },
        {
            category: "UI Framework",
            items: [
                { name: "QML", icon: "/images/icons/qml.svg" },
            ],
        },
        {
            category: "ORM",
            items: [
                { name: "C++", icon: "/images/icons/c++.svg" },
            ],
        },

    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/drone-new.jpg"
                split
                imageBleed
                title={`Transforming<span class='text-primary'> Drone Application Development </span>with IoT-Powered Solutions`}
                paragraph="Enabling reliable connectivity, real-time drone monitoring, and seamless control through custom drone software solutions. Built with C++ and QML, the application empowers users with secure access, data visualization, and intuitive UI/UX, setting new benchmarks in drone and IoT innovation. "
                buttonText="Book a call"
                buttonLink="/contact"
               paddingY="2xl:py-7 py-16"
            />
            {/* <div className={style.spacer.base}></div> */}
            <section className="px-2 xl:px-10">

                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Project Overview"
                    paragraphs={[
                        "Developing reliable drone software solutions requires seamless connectivity, secure access, and accurate data visualization. The prototype connected with drones via Wi-Fi to capture flight parameters like altitude, heading, and axis rotations, displayed on a live map. ",
                        "The prototype connected with drones via Wi-Fi to capture flight parameters such as altitude, heading, and axis rotations, and displayed them in real time on a live map. ",
                        "It evolved into a comprehensive monitoring system with real-time simulation, intuitive UI/UX, authentication flows, and refined data handling. This IoT-driven approach empowered users with secure, easy-to-use control and monitoring, enhancing usability and data accessibility within short timelines. ",
                    ]}
                    industryLabel="INDUSTRY"
                    industryName="EdTech / 
Drone & IoT"
                    durationLabel="PROJECT DURATION"
                    durationValue={`1 Month`}
                    mainImage="/images/drone2.png"
                />


            </section>



            <section className="bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="sm:text-center">Project Scope & Challenges</h2>
                    <p className="sm:mx-auto sm:text-center sm:max-w-[70%] mt-2">The project aimed to enhance a half-built application into a robust drone software solution. The scope included enabling connectivity via Wi-Fi and providing a data visualization app to display real-time flight metrics such as altitude, axis rotations, and heading. </p>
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
                        <p className="sm:mx-auto sm:text-center sm:max-w-[90%] mt-2 text-white" data-aos="fade-up"
                            data-aos-delay="200">Seasia Infotech delivered a complete drone software solution by refining a half-built prototype into a secure and user-friendly application. The platform was engineered to support real-time drone monitoring, seamless connectivity, and IoT-driven data visualization for enhanced control and usability.</p>
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(3)} text-white legacy-item`} data-aos="fade-up"
                                data-aos-delay="200">
                                <FlexiCard
                                    title={"Secure Authentication"}
                                    description={
                                        <>
                                            Implemented login and signup flows with verification to ensure safe access for users.
                                        </>
                                    }
                                    icon={<Icons.Drone5 />}
                                />
                            </div>

                            <div className={`${style.grid.span(3)} text-white legacy-item`} data-aos="fade-up"
                                data-aos-delay="300">
                                <FlexiCard
                                    title={"Drone Data Visualization"}
                                    description={
                                        <>
                                            Enabled real-time display of altitude, axis rotations, and heading through an intuitive interface.
                                        </>
                                    }
                                    icon={<Icons.Drone6 />}
                                />
                            </div>

                            <div className={`${style.grid.span(3)} text-white legacy-item legacy-item-right`} data-aos="fade-up"
                                data-aos-delay="400">
                                <FlexiCard
                                    title={"Custom Drone UI/UX"}
                                    description={
                                        "Introduced a clean and accessible QML-based drone UI design for better monitoring and control. "
                                    }
                                    icon={<Icons.Drone7 />}
                                />
                            </div>

                            <div className={`${style.grid.span(3)} text-white legacy-item`} data-aos="fade-up"
                                data-aos-delay="500">
                                <FlexiCard
                                    title={"Rapid Delivery"}
                                    description={
                                        "Transformed a prototype into a functional drone control software within just one month."
                                    }
                                    icon={<Icons.Drone8 />}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <AOSWrapper>
                <TechStackSection title="Our Technology Stack" techStackData={techStackBsaDroneData} />
            </AOSWrapper>
            {/* <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
                <div className="container mx-auto">
                    <div
                        className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                            }`}
                    >
                        <div className={`${style.grid.span(5)} text-white   self-stretch`}>
                            <div className="sticky top-[200px]">
                                <h2 >
                                    Key Features Our Team Developed
                                </h2>

                            </div>

                        </div>
                        <div className={`${style.grid.span(7)} text-white `}>
                            <ProvedChips data={chipsData} />
                        </div>
                    </div>
                </div>
            </section> */}
            <section>
                <Bulletsection {...healthcareData} />
            </section>
            <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-3 2xl:px-0" data-aos="fade-up">

                <h2 className="sm:text-center sm:max-w-[70%] sm:mx-auto" data-aos="fade-up"
                    data-aos-delay="300"><span className="text-primary">Drone Application Development</span> for Next-Gen Solutions</h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[60%] mx-auto" data-aos="fade-up"
                    data-aos-delay="600">
                    Seasia Infotech specializes in drone software solutions, delivering robust applications that enhance drone navigation, data capture, and fleet management. From IoT app development to custom solutions, we craft intelligent systems for real-time monitoring, mapping, and control.
                </p>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[60%] mx-auto" data-aos="fade-up"
                    data-aos-delay="900">
                    Our expertise includes data visualization apps, advanced connectivity via Wi-Fi, and features like altitude tracking, providing seamless control and actionable insights for users.
                </p>
                <p className="sm:mt-4 mb-5 w-full sm:text-center font-bold mx-auto" data-aos="fade-up"
                    data-aos-delay="1200">
                    Ready to build a smarter drone ecosystem?
                </p>

                <div className="sm:text-center mt-5" data-aos="zoom-in" data-aos-delay="1400">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Book a Consultation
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
