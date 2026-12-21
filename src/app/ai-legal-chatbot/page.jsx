import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import * as dataIcons from "../data/icon-shav";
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
//     title: "AI Legal Document Management Software | Case Study - Seasia Infotech",
//     description: "Discover how Seasia Infotech used AI to build a legal document management software that automated workflows, enhanced security, and reduced legal processing time.",
// };

import {
    chipsData,
    caseStudiesData,
    healthcareData,

} from "../data/legal-ai-chatbot";
import Bulletsection from "../components/Bulletsection";


export default function ArtificialIntelligenceConsulting() {
    const techStackData = [

        {
            "category": "",
            "items": [
                { "name": "Python", "icon": "/images/icons/python.svg" },
                { "name": "Pinecone", "icon": "/images/icons/pinecone.svg" },
                { "name": "Figma", "icon": "/images/icons/figma.svg" },
                { "name": "Generative AI", "icon": "/images/icons/genAI.svg" },
                { "name": "Cloud Storage Integrations", "icon": "/images/icons/cloud-storage-integration.svg" },
            ]
        },

    ];

    return (
        <main>
            <HeroSection
                imageSrc="/images/AI-chatbot-bannerimg.png"
                title={`Legal AI Chatbot: 4x Faster, 85% <span class='text-primary'> More Accurate Research </span>`}
                paragraph="Modern legal teams process thousands of contracts, filings, and compliance documents every month. Manual document handling slows productivity, increases risk, and leaves room for human error. With advancements in AI and automation, legal operations can now move faster, smarter, and far more securely"
                paragraph1="Our AI Legal Document Management Software empowers law firms and corporate legal departments to simplify document-heavy tasks, automate research, and improve compliance through an intelligent, cloud-based system that adapts to real legal challenges. "
                buttonText="Book a Call with Our AI Experts"
                buttonLink="/contact"
                paddingY="sm:py-[170px]"
            />
            <div className={style.spacer.base}></div>

            <section className="px-2 xl:px-10">
                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="About SpellQuiz"
                    paragraphs={[
                        "Legal LINK AI is an innovative artificial intelligence solution designed to redefine the way legal professionals navigate complex documentation. By partnering with Seasia Infotech, the company has built a sophisticated AI-powered legal document management solution that smoothly merges advanced parsing capabilities with a conversational interface. ", "The result: accelerated research, improved compliance, and smarter workflows for law firms and legal departments. "
                    ]}
                    industryLabel="INDUSTRY"
                    industryName="Legal Technology / LegalTech"
                    durationLabel="PROJECT DURATION"
                    durationValue={`6 Months /Ongoing`}
                    mainImage="/images/AI-Chatbot-Overviewimg.png"
                />
            </section>



            <section className="bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Business Challenges</h2>
                    <p className="text-center mt-2">Legal LINK AI needed more than a basic document tool. The objective was to build an advanced AI-powered legal solution that could:</p>
                    <Feature
                        title="Business Challenges"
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
                            data-aos-delay="200">To meet these needs, Seasia Infotech engineered a robust, enterprise-grade platform built on Generative AI, NLP, and ML-driven parsing. The result was an end-to-end AI Legal Document Management Software capable of handling complex documentation, automating research, and enabling real-time insights.</p>
                        <p className="sm:mx-auto sm:text-center sm:max-w-[90%] mt-2 text-white font-bold" data-aos="fade-up"
                            data-aos-delay="200">Key Highlights:</p>
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(3)} text-white legacy-item`} data-aos="fade-up"
                                data-aos-delay="200">
                                <FlexiCard
                                    title={"Advanced Document Parsing"}
                                    description={
                                        <>
                                            Extracted structured insights from dense, scanned, and even handwritten legal documents.
                                        </>
                                    }
                                    icon={<dataIcons.AIchatbot4 />}
                                />
                            </div>

                            <div className={`${style.grid.span(3)} text-white legacy-item`} data-aos="fade-up"
                                data-aos-delay="300">
                                <FlexiCard
                                    title={"Interactive Chatbot"}
                                    description={
                                        <>
                                            Enabled intuitive question-and-answer style interactions with contextual/ context-aware understanding.
                                        </>
                                    }
                                    icon={<dataIcons.AIchatbot5 />}
                                />
                            </div>

                            <div className={`${style.grid.span(3)} text-white legacy-item legacy-item-right`} data-aos="fade-up"
                                data-aos-delay="400">
                                <FlexiCard
                                    title={"Page Referencing"}
                                    description={
                                        "Provided exact page numbers when citing answers, boosting trust and traceability. "
                                    }
                                    icon={<dataIcons.AIchatbot6 />}
                                />
                            </div>

                            <div className={`${style.grid.span(3)} text-white legacy-item`} data-aos="fade-up"
                                data-aos-delay="500">
                                <FlexiCard
                                    title={"Comprehensive Reporting"}
                                    description={
                                        "Auto-generated reports based on extracted data for streamlined legal reviews."
                                    }
                                    icon={<dataIcons.AIchatbot7 />}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <AOSWrapper>
                <TechStackSection title="Our Technology Stack" techStackData={techStackData} />
            </AOSWrapper>

            <section className="    [&_.custom-imagebox]:w-full">
                <Bulletsection {...healthcareData} />
            </section>

            <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
                <div className="container mx-auto">
                    <div
                        className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                            }`}
                    >
                        <div className={`${style.grid.span(5)} text-white   self-stretch`}>
                            <div className="sticky top-[200px]">
                                <h2 >
                                    Key Features Delivered
                                </h2>

                            </div>
                        </div>
                        <div className={`${style.grid.span(7)} text-white `}>
                            <ProvedChips data={chipsData} />
                        </div>
                    </div>
                </div>
            </section>


            <section className="custom-whysec w-full bg-white py-16">
                <div className="container mx-auto">
                    <div className="max-w-[1500px] mx-auto grid md:grid-cols-2 gap-10 items-center px-6 backdrop-blur-2xl">

                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                                Why This Solution Stands Out
                            </h2>

                            <p className="text-gray-700 leading-relaxed mb-4">
                                Legal LINK AI sets a new benchmark for AI-powered legal solutions.
                                With Seasia’s deep expertise in AI, cloud engineering, and legal
                                automation, the platform delivers unmatched accuracy, speed, and
                                reliability. It serves as future-proof contract management software
                                and an intelligent assistant for modern legal teams.
                            </p>

                            <p className="text-gray-700 leading-relaxed">
                                The result is a solution built for firms that want to leverage automation,
                                improve compliance, and boost team productivity — all without disrupting
                                their existing workflows.
                            </p>
                        </div>

                        <div className="flex justify-center md:justify-end">
                            <img
                                src="/images/AIChatbot-whysecimg.webp"
                                alt="Why this solution stands out"
                                className="w-full max-w-md rounded-xl shadow-md"
                            />
                        </div>

                    </div>
                </div>
            </section>

            <section className="bg-[url('/images/cta-bg.webp')] py-20 px-3 2xl:px-0">

                <h2 className="text-center sm:max-w-[70%]  sm:mx-auto">Build Your Next AI-Powered Legal Solution</h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[70%] mx-auto">
                    <stronge>Looking to develop a cloud-based legal document management system or an intelligent legal research platform powered by AI? </stronge>
                    Our team specializes in building scalable, secure, and high-accuracy legal tech solutions ranging from automated contract review to advanced legal research chatbots and document parsing engines.
                </p>
                {/* <p className="sm:mt-4 mb-5 w-full text-center font-bold mx-auto">
                    Looking for a similar solution?
                </p> */}

                <div className="text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Start your AI Project Now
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
