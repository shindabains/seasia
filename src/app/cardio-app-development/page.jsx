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
import ProjectOverview from "../components/ui/ProjectOverview";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
// export const metadata = {
//     title: "Cardio App | Workout Tracking App Development - Seasia",
//     description: "Discover how Seasia infotech excels in Cardio App and workout Tracking App Development, creating smart health solutions. Contact us today to get started!",
// };

import {
    chipsData,
    caseStudiesData,
    healthcareData,


} from "../data/cardio-data"


export default function ArtificialIntelligenceConsulting() {
    const techStackCardioData = [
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
                { name: "PostgreSQL", icon: "/images/icons/postgresql.svg" },
                { name: "MongoDB", icon: "/images/icons/mongodb.svg" },
            ],
        },

        {
            category: "Integrations",
            items: [
                { name: "Wearable APIs", icon: "/images/icons/wearableApi.svg" },
                { name: "EMR Systems", icon: "/images/icons/emr.svg" },
                { name: "EHR Systems", icon: "/images/icons/ehr.svg" },
                { name: "Push Notifications", icon: "/images/icons/pushNotification.svg" },
                { name: "HIPAA Compliance Modules", icon: "/images/icons/hipaa.svg" },
            ],
        },
    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/cardio3-new.jpg"
                split
                imageBleed
                title={`Revolutionizing Cardiac Care with AI-Driven  <span class='text-primary'> Cardio App Development </span> `}
                paragraph="Seasia Infotech partnered with leading healthcare providers to revolutionize Cardio App Development. Together, we developed a custom healthcare software solution that integrates wearable integration healthcare apps with AI-driven analytics to provide continuous heart monitoring, personalized care plans, and secure doctor–patient communication. This mobile health app development platform enables hospitals and cardiologists to deliver proactive and efficient cardiovascular care."
                buttonText="Book a Consultation"
                //item="The result:"
                //paragraph1="By merging AR, 3D rendering, and AI-powered fitting algorithms, this virtual try-on solution brings personalization and confidence to every purchase."
                buttonLink="/contact"
                paddingY="2xl:py-7 py-16"
            />
            {/* <div className={style.spacer.base}></div> */}

            <section className="px-2 xl:px-10">
                {/* ===== Desktop/Laptop View (Your original layout) ===== */}
                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Project Overview"
                    paragraphs={[
                        "With rising cardiovascular cases and increasing pressure on healthcare systems, traditional patient monitoring and care workflows were proving insufficient. Hospitals struggled with manual monitoring, delayed interventions, and limited patient adherence to prescribed care plans.",
                        "Seasia Infotech responded by designing a Heart Monitoring App that utilizes AI-powered cardio health tracking applications, wearable integration healthcare apps, and remote patient monitoring software to provide a seamless, data-driven solution for patients and cardiologists."
                    ]}
                    industryLabel="INDUSTRY"
                    industryName="Healthcare / MedTech"
                    durationLabel="PROJECT DURATION"
                    durationValue={`6 Months\(Ongoing Enhancements)`}
                    mainImage="/images/cardio.png"
                />
            </section>



            <section className="bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Project Scope & Challenges</h2>
                    <p className="text-center mt-2 sm:mx-auto sm:max-w-[60%]">Healthcare providers needed a solution capable of:</p>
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
                            data-aos-delay="200">Seasia Infotech built a next-generation Cardio App Development platform combining AI, IoT, and HIPAA-compliant security:</p>
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="200">
                                <FlexiCard
                                    title={"AI-Powered Cardio Analytics"}
                                    description={
                                        <>
                                            {" "}
                                            Provides predictive insights, anomaly detection, and real-time health alerts for patients.
                                        </>
                                    }
                                    icon={<Icons.Cardio5 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="300">
                                <FlexiCard
                                    title={"Wearable Device Integration"}
                                    description={
                                        <>
                                            Connects with smart wearables to continuously track heart rate, ECG, and blood pressure.
                                        </>
                                    }
                                    icon={<Icons.Cardio6 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="400">
                                <FlexiCard
                                    title={"Doctor–Patient Communication App"}
                                    description={
                                        <>
                                            Enables secure chat, video consultations, and instant health updates.                                </>
                                    }
                                    icon={<Icons.Cardio7 />}
                                />
                            </div>

                            <div className={`${style.grid.span(6)} text-white legacy-item  border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="500">
                                <FlexiCard
                                    title={"Automated Reporting & Dashboard"}
                                    description={
                                        <>
                                            Generates patient reports and insights for doctors and hospital administrators.                              </>
                                    }
                                    icon={<Icons.Cardio8 />}
                                />
                            </div>
                            <div className={`${style.grid.span(6)} text-white legacy-item  border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="600">
                                <FlexiCard
                                    title={"Scalable Architecture"}
                                    description={
                                        <>
                                            Designed for hospitals to expand monitoring capabilities and integrate future AI enhancements.                                   </>
                                    }
                                    icon={<Icons.Cardio9 />}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <AOSWrapper>
                <TechStackSection title="Our Technology Stack" techStackData={techStackCardioData} />
            </AOSWrapper>
            <section>
                <Bulletsection {...healthcareData} />
            </section>
            <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-3 2xl:px-0" data-aos="fade-up">

                <h2 className=" sm:text-center sm:max-w-[90%]  sm:mx-auto" data-aos="fade-up"
                    data-aos-delay="300"><span className="text-primary">AI-Powered Cardio App</span> for Smarter Patient Care</h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[80%] mx-auto" data-aos="fade-up"
                    data-aos-delay="600">
                    Seasia’s Cardio App demonstrates how healthcare app development, mobile health app development, and remote patient monitoring software can transform cardiovascular care. With features like AI-powered cardio health tracking applications, doctor–patient communication app, and wearable integration healthcare apps, hospitals can deliver timely, proactive, and personalized care at scale.
                </p>
                <p className="sm:mt-4 mb-5 sm:max-w-[60%] sm:text-center mx-auto" data-aos="fade-up"
                    data-aos-delay="900">This custom healthcare software solution ensures patients stay connected to doctors 24/7, while healthcare providers gain actionable insights to make better-informed decisions. </p>

                {/* <p className="sm:mt-4 mb-5 w-full sm:text-center font-bold mx-auto">
                   Ready to redefine your retail journey?
                </p> */}

                <div className="sm:text-center mt-5" data-aos="zoom-in" data-aos-delay="1100">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Explore More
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
