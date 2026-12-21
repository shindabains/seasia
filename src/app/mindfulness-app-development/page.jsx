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
import ProjectOverview from "../components/ui/ProjectOverview";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
// export const metadata = {
//     title: "AI-Powered Mindfulness App Development - Edtech | Seasia Infotech",
//     description: "Seasia Infotech excels in mindfulness app development! We built Inner Explorer, an AI-driven SEL -based EdTech app. Let’s create your innovative app today!",
// };

import {
    chipsData,
    caseStudiesData,
    healthcareData,


} from "../data/mindfulness-data";
import Bulletsection from "../components/Bulletsection";


export default function ArtificialIntelligenceConsulting() {
    const techStackMindfulnessData = [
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
                { name: "PostgreSQL", icon: "/images/icons/postgresql.svg" },
            ],
        },
        // {
        //     category: "Integrations",
        //     items: [
        //         { name: "AI/ML Engines", icon: "/images/icons/aimlEngines.svg" },
        //         { name: "Audio Streaming APIs", icon: "/images/icons/audioStream.svg" },
        //         { name: "Push Notifications", icon: "/images/icons/pushNotification.svg" },
        //         { name: "Wearable Device APIs", icon: "/images/icons/wearableApi.svg" },
        //     ],
        // },

    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/mindful-new.jpg"
                split
                imageBleed
                title={`Reimagining<span class='text-primary'> Mental Wellness </span> Through Digital Mindfulness`}
                paragraph="A powerful mindfulness app development solution offering guided meditation, breathing exercises, mood tracking, and gamified features to make mindfulness accessible for learners, educators, and families worldwide."

                // item="The result:"
                // paragraph1="A dynamic Online Spelling Platform offering engaging spelling games and tests for children and adults through a progressive, student-led curriculum. "
                buttonText="Talk to an Expert"
                buttonLink="/contact"
                paddingY="2xl:py-7 py-16"
            />
            {/* <div className={style.spacer.base}></div> */}
            <section className="px-2 xl:px-10">

                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="About Inner Explorer"
                    paragraphs={[
                        "Inner Explorer, a custom wellness app, is designed to spark lasting mindfulness habits in learners of all ages. By combining meditation, breathing exercises, and mood tracking with AI-driven personalization, the app transforms mindfulness into a practical, high-impact daily experience.",
                        "This project showcases scalable HealthTech mobile app solutions, robust mindfulness and meditation software solutions, and a human-first design that encourages balance, focus, and well-being in classrooms and households. ",
                    ]}
                    industryLabel="INDUSTRY"
                    industryName="HealthTech / Wellness "
                    durationLabel="PROJECT DURATION"
                    durationValue={`1.5 Year`}
                    mainImage="/images/mindful2.png"
                />


            </section>




            <section className="bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Challenges Encountered</h2>
                    {/* <p className="text-center mt-2">Real estate investing comes with several operational and analytical challenges:</p> */}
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
                            Our Approach & Solutions
                        </h2>
                        {/* <p className="text-center text-white  sm:mx-auto sm:max-w-[70%]" >Seasia Infotech developed a custom real estate software development solution to overcome these challenges, combining AI, automation, and predictive analytics. Key solutions included:</p> */}
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="200">
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Conducted in-depth research on user needs to design an intuitive, distraction-free interface.
                                        </>
                                    }
                                    icon={<Icons.Mindful5 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="300">
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Integrated guided meditation and breathing exercise app modules for stress relief and daily focus.                            </>
                                    }
                                    icon={<Icons.Mindful6 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="400">
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Added AI-driven personalization typical of an AI-powered wellness app to deliver custom recommendations.
                                        </>
                                    }
                                    icon={<Icons.Mindful7 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item`} data-aos="fade-up"
                                data-aos-delay="500">
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>Implemented gamification with streaks, milestones, and rewards, building a true gamified meditation app for daily practice.                                      </>
                                    }
                                    icon={<Icons.Mindful8 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item`} data-aos="fade-up"
                                data-aos-delay="600">
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Designed progress dashboards with mood tracking app analytics for personal growth insights.                                      </>
                                    }
                                    icon={<Icons.Mindful9 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item`} data-aos="fade-up"
                                data-aos-delay="700">
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Ensured cross-device support, including mobile, tablets, and wearables. </>}
                                    icon={<Icons.Mindful10 />}
                                />
                            </div>



                        </div>
                    </div>
                </div>
            </section>

            <AOSWrapper>
                <TechStackSection title="Our Technology Stack" titleDescription="Seasia Infotech built a scalable foundation for this AI-powered mindfulness app development project by leveraging leading technologies for performance, security, and user engagement." techStackData={techStackMindfulnessData} />
            </AOSWrapper>
            <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
                <div className="container mx-auto">
                    <div
                        className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                            }`}
                    >
                        <div className={`${style.grid.span(5)} text-white self-stretch`}>
                            <div className="sticky top-[200px]">
                                <h2 >
                                    Key Features Our Team Developed
                                </h2>

                            </div>

                        </div>
                        <div className={`${style.grid.span(7)} text-white`}>
                            <ProvedChips data={chipsData} />
                        </div>
                    </div>
                </div>
            </section>
            <section className="">
                <Bulletsection {...healthcareData} />
            </section>
            <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-3 2xl:px-0" data-aos="fade-up">

                <h2 className="sm:text-center sm:max-w-[70%]  sm:mx-auto" data-aos="fade-up"
                    data-aos-delay="300">Accelerate<span className="text-primary"> Your Wellness Journey</span> with Seasia </h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[70%] mx-auto" data-aos="fade-up"
                    data-aos-delay="600">
                    Seasia brings deep expertise as a wellness app development company with proven success in meditation and mindfulness app development services. Whether you’re exploring how to build a mindfulness and meditation app or searching for the best features for a custom wellness app, our team delivers tailored mobile apps for stress relief and mental well-being.

                </p>
                <p className="sm:mt-4 mb-5 w-full sm:text-center font-bold mx-auto" data-aos="fade-up"
                    data-aos-delay="800">
                    Ready to Build Your Next Wellness Solution?
                </p>

                <div className="sm:text-center  mt-5" data-aos="zoom-in" data-aos-delay="1000">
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
