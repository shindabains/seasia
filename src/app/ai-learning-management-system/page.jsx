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
// export const metadata = {
//     title: "AI Learning Management System | Edtech Case study - Seasia",
//     description: "Seasia developed an AI and Blockchain enabled LMS System to transform EdTech with  e-learning, secure data management, and enhanced student engagement.",
// };
import {
    chipsData,
    caseStudiesData,
    healthcareData,
} from "../data/edtech-data"
import ProjectOverview from "../components/ui/ProjectOverview";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
export default function ArtificialIntelligenceConsulting() {
    const techStackAiLearningData = [
        {
            category: "Blockchain",
            items: [
                { name: "Etherem", icon: "/images/icons/etherem.svg" },
            ],
        },
        {
            category: "AI & Machine Learning",
            items: [
                { name: "Custom adaptive algorithms", icon: "/images/icons/customAdaptiveAlgo.svg" },
            ],
        },
        {
            category: "Web Technologies",
            items: [
                { name: "React Native", icon: "/images/icons/react-native.svg" },
                { name: "", icon: "/images/icons/nodejs.svg" },
            ],
        },
        {
            category: "Cloud Infrastructure",
            items: [
                { name: "", icon: "/images/icons/aws.svg" },
            ],
        },
    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/edtechp.webp"
                title={`The AI-Powered Learning Management System <span class='text-primary'> Transforming Education</span>`}
                paragraph="Seasia Infotech developed Knowledger, an AI Learning Management System that reimagines how institutions, educators, and learners interact in the digital age. This next-gen AI-powered LMS integrates blockchain for secure academic credentialing, NFTs for true digital ownership, and AI-driven personalization for adaptive learning. By blending transparency, automation, and engagement, this adaptive learning management system delivers a scalable, student-owned future for education."
                buttonText="Let’s Transform LMS Together"
                buttonLink="/contact"
                paddingY="2xl:py-7 md:py-16 py-6"
            />
            {/* <div className={style.spacer.base}></div> */}
            <section className="2xl:px-2 lg:px-4 px-6 xl:px-10 [&_.Ai-learn-overviewimg]:object-contain [&_.Ai-learn-overviewimg]:h-full [&_.Ai-learn-overviewimg]:w-full [&_.Ai-learn-overviewimg]:object-top [&_.Ai-learn-overviewimg]:bg-[#03022a]">
                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Project Overview"
                    paragraphs={[
                        "Our client needed an innovative AI learning management system for enterprises and institutions to overcome challenges of academic fraud, inefficient credentialing, and low student engagement. The project was envisioned not just as another LMS, but as a machine learning LMS platform combining blockchain, AI, and NFTs to provide secure, adaptive, and student-owned education.",
                    ]}
                    industryLabel="INDUSTRY"
                    industryName="EdTech /
E-Learning"
                    durationLabel="PROJECT DURATION"
                    durationValue={`1 Year`}
                    mainImage="/images/edtechport.png"
                />


            </section>



            <section className="bg-[url('/images/feature-bg.webp')] bg-no-repeat 2xl:py-20 lg:py-10 py-6 2xl:bg-cover bg-contain">
                <div className="2xl:py-20 lg:py-12 py-8 bg-[#FFFFFF82] -translate-y-10 sm:backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Business Challenge</h2>
                    <p className="text-center mt-2 px-4 sm:px-0">Before Seasia’s intervention, traditional LMS platforms struggled with:</p>
                    <Feature
                        title="Business Challenge"
                        linkText=""
                        linkHref=""
                        caseStudies={caseStudiesData}
                    />

                </div>
            </section>


            <section className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed 2xl:py-20 md:py-10 py-8 " data-aos="fade-up">
                <div className="container mx-auto">
                    <div className=" backdrop-blur-lg shadow-2xl bg-black/10 lg:px-3 px-6 2xl:p-20" data-aos="zoom-in"
                        data-aos-duration="700">
                        <h2 className="text-center text-white pt-5 md:pt-0" data-aos="fade-down"
                            data-aos-delay="100">
                            Seasia’s Solution
                        </h2>
                        <p className="text-center text-white  sm:mx-auto" data-aos="fade-up"
                            data-aos-delay="200">Seasia applied its expertise in Artificial Intelligence LMS solutions and blockchain integration to deliver a secure, scalable, and adaptive platform:</p>
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            {/* first */}
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="200">
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            {" "}
                                            Built on Ethereum blockchain for tamper-proof academic credentialing.
                                        </>
                                    }
                                    icon={<Icons.Ed5 />}
                                />
                            </div>
                            {/* second */}
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="300">
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Incorporated LMS analytics & personalization with custom AI algorithms.
                                        </>
                                    }
                                    icon={<Icons.Ed6 />}
                                />
                            </div>
                            {/* third */}
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="400">
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Enabled NFT-based certifications and course ownership for resale and monetization."
                                    }
                                    icon={<Icons.Ed7 />}
                                />
                            </div>
                            {/* forth */}
                            <div className={`${style.grid.span(4)} text-white legacy-item`} data-aos="fade-up"
                                data-aos-delay="500">
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Automated payments, course approvals, and tracking through smart contracts."
                                    }
                                    icon={<Icons.Ed8 />}
                                />
                            </div>
                            {/* fifth */}
                            <div className={`${style.grid.span(4)} text-white legacy-item`} data-aos="fade-up"
                                data-aos-delay="600">
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Developed a LMS content recommendation engine for personalized learning. "
                                    }
                                    icon={<Icons.Ed9 />}
                                />
                            </div>
                            {/* sixth */}
                            <div className={`${style.grid.span(4)} text-white legacy-item`} data-aos="fade-up"
                                data-aos-delay="800">
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Created a modular system for custom law library software development services."
                                    }
                                    icon={<Icons.Ed10 />}
                                />
                            </div>

                        </div>
                    </div>
                </div>
            </section>

            <AOSWrapper>
                <TechStackSection title="Tech Stack & Tooling" techStackData={techStackAiLearningData} />
            </AOSWrapper>

            <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 2xl:px-3 lg:px-4 px-6">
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

            <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-6 2xl:px-0" data-aos="fade-up">

                <h2 className="sm:text-center" data-aos="fade-up"
                    data-aos-delay="300"> <span className="text-primary">Transforming Learning </span> with Seasia’s Expertise </h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:w-[80%] mx-auto" data-aos="fade-up"
                    data-aos-delay="600">
                    Seasia’s consultative approach reimagined traditional education systems with a cloud-based AI learning management system that merges personalization, automation, and digital ownership. With our AI-powered LMS expertise, we enabled the client to deliver a secure, adaptive, and scalable platform for the future of education.
                </p>
                <p className="sm:text-center font-bold" data-aos="fade-up"
                    data-aos-delay="900">Looking for the benefits of AI-powered LMS for corporate training or institutions?</p>
                <div className="sm:text-center mt-5" data-aos="zoom-in" data-aos-delay="1200">
                    <Link href="/contact" className="btn bg-white btn-outline">
                        Connect with us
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
