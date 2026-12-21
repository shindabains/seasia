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
//     title: "Mental Health App Development - Seasia",
//     description: "Seasia built a medical-grade mental health app offering personalized CBT therapy, 24/7 access, and enterprise-level security for safe, digital well-being.",
// };

import {
    chipsData,
    caseStudiesData,
    healthcareData,
    securityData,

} from "../data/cerina-data"

import SecurityContentBlock from "../components/SecurityContentBlock";
export default function ArtificialIntelligenceConsulting() {
    const techStackMentalHealthData = [
        {
            category: "Programming Language",
            items: [
                { name: "JavaScript", icon: "/images/icons/js.svg" },
            ],
        },
        {
            category: "IDE",
            items: [
                { name: "Visual Studio", icon: "/images/icons/vs.svg" },
                { name: "Xcode", icon: "/images/icons/xCode.svg" },
            ],
        },
        {
            category: "Operating System",
            items: [
                { name: "Android", icon: "/images/icons/android.svg" },
                { name: "IOS", icon: "/images/icons/ios.svg" },
            ],
        },
    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/port-mental-new.jpg"
                split
                imageBleed
                title={`Supercharging Mental Health App Development by  <span class='text-primary'> Leveraging Technology</span> `}
                paragraph="At Seasia Infotech, we’re redefining mental health app development by combining clinical expertise with advanced technology. Our goal is to make digital therapy more human, accessible, and secure — empowering individuals to manage their well-being anytime, anywhere."
                // item="The result:"
                // paragraph1=" faster operations, fewer errors, and smarter decision-making for property managers, landlords, and real estate firms of all sizes."
                buttonLink="/contact"
                buttonText={"Let’s Build Your App"}
                 paddingY="2xl:py-7 py-16"
            />
            {/* <div className={style.spacer.base}></div> */}

            <section className="px-2 xl:px-10">
                {/* ===== Desktop/Laptop View (Your original layout) ===== */}
                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Project Overview"
                    para="An Epitome in Mental Health App Development"
                    paragraphs={[
                        "A 2020 survey stated that 30% of the participants in the UK suffered from at least one mental health condition. The suicide rate in England and Wales alone was reported to be 10.7 deaths per 100,000 population in 2021. Mental health, like weather, changes as the seasons change. And you might not always feel good about it.",
                        "Having someone to talk to, getting access to the right resources, and becoming aware of our feelings are all essential aspects of keeping our mental health in check during even the most uncertain of times. The app we worked on is a personalized medical grade digital therapist driven by the best technology and expertise that redefines mental healthcare."
                    ]}
                    industryLabel="INDUSTRY"
                    industryName="Healthcare"
                    durationLabel="PROJECT DURATION"
                    durationValue={`3 year – Ongoing`}
                    mainImage="/images/mentalhealth.png"
                />


            </section>



            <section className="bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Business Challenges</h2>
                    <p className="text-center mt-2 sm:mx-auto sm:max-w-[60%]">The client aimed to develop a secure, clinically reliable mental health platform that could address the following key challenges:</p>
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
                            Seasia’s Solution
                        </h2>
                        <p className="text-center text-white  sm:mx-auto font-bold">A Class 1 Medical Device – Your Personal Digital Therapist</p>
                        <p className="text-center text-white  sm:mx-auto" >Seasia collaborated closely with the client’s CEO and cognitive psychologists to design an empathetic, efficient, and medical-grade mental health application. The app was crafted to provide therapy that feels human while maintaining the highest standards of safety and usability. </p>
                        <p className="text-center text-white  sm:mx-auto font-bold">Key Highlights:</p>
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Medical-Grade Platform "}
                                    description={
                                        <>
                                            Developed as a certified Class 1 medical device ensuring reliability and healthcare compliance.                                       </>
                                    }
                                    icon={<Icons.Mental5 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Disorder-Specific Care"}
                                    description={
                                        <>
                                            Tailored modules designed to address a range of mental health conditions.                                       </>
                                    }
                                    icon={<Icons.Mental6 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Fully Personalized Experience"}
                                    description={
                                        <>
                                            AI-driven recommendations and adaptive content based on user behavior and progress.                               </>
                                    }
                                    icon={<Icons.Mental7 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item  border-[#434343]`}>
                                <FlexiCard
                                    title={"24/7 Accessibility"}
                                    description={
                                        <>
                                            Always-on support through real-time interaction and guided therapy sessions.                             </>
                                    }
                                    icon={<Icons.Mental8 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item  border-[#434343]`}>
                                <FlexiCard
                                    title={"Therapy Logs & Progress Tracking"}
                                    description={
                                        <>
                                            Structured tracking for therapy milestones, mood analytics, and behavioral improvement.                                   </>
                                    }
                                    icon={<Icons.Mental9 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item  border-[#434343]`}>
                                <FlexiCard
                                    title={"Conversational Design"}
                                    description={
                                        <>
                                            Human-like chatbot powered by CBT principles for engaging, guided self-therapy.                                  </>
                                    }
                                    icon={<Icons.Mental10 />}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            <AOSWrapper>
                <TechStackSection title='Our Technology Stack' techStackData={techStackMentalHealthData} />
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
                                    Key Features Delivered
                                </h2>

                            </div>

                        </div>
                        <div className={`${style.grid.span(7)} text-white`}>
                            <ProvedChips data={chipsData} />
                        </div>
                    </div>
                </div>
            </section>
            <section>
                <Bulletsection {...healthcareData} />
            </section>
            <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-3 2xl:px-0">

                <h2 className="sm:text-center sm:max-w-[90%]  sm:mx-auto">Looking to Impact the<span className="text-primary"> Digital Landscape Positively? </span> </h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[70%] mx-auto">
                    Seasia Infotech has several years of experience delivering various mobile app development projects successfully. From fintech to healthcare and logistics, we’ve proved our mettle in developing high performing apps for every industry.
                </p>


                {/* <p className="sm:mt-4 mb-5 w-full sm:text-center font-bold mx-auto">
                    Looking for the best ERP system for property management companies?
                </p> */}

                <div className="sm:text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Discuss an App Idea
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
