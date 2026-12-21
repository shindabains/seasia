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
//     title: "Orchestro LLM Chatbot Development | Case Study - Seasia Infotech",
//     description: "Discover Seasia Infotech’s LLM chatbot development journey—automating support, enhancing UX, and delivering real-time responses with AI",
// };

import {
    chipsData,
    caseStudiesData,
    healthcareData,


} from "../data/chatbot-data"
import ProjectOverview from "../components/ui/ProjectOverview";

export default function ArtificialIntelligenceConsulting() {
    const techStackLlmChatBotData = [
        {
            category: "Backend",
            items: [
                { name: "Python", icon: "/images/icons/python.svg" },
            ],
        },
        {
            category: "Database",
            items: [
                { name: "PostgreSQL", icon: "/images/icons/postgresql.svg" },
            ],
        },
        {
            category: "AI & NLP",
            items: [
                { name: "OpenAI GPT", icon: "/images/icons/openAi.svg" },
                { name: "Custom LLM models", icon: "/images/icons/customLlm.svg" },
            ],
        },
        {
            category: "Integrations",
            items: [
                { name: "CRM APIs", icon: "/images/icons/crmAPi.svg" },
                { name: "Internal Knowledge Base", icon: "/images/icons/internakKnowledge.svg" },
                { name: "Messaging Platforms", icon: "/images/icons/messagingPlatform.svg" },
            ],
        },
    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/chatbot-new.jpg"
                split
                imageBleed
                title={`3X Faster Answers in 10+ Languages with<span class='text-primary'> Smart LLM Chatbot Development</span>`}
                paragraph="Seasia Infotech partnered with Orchestro AI to design an intelligent AI LLM Chatbot Solutions system that streamlines internal and external communication across platforms like WhatsApp, Slack, Microsoft Teams, and Outlook. The client organization wanted to reduce manual workload, improve turnaround time for queries, and deliver actionable insights through intelligent, natural-language interactions."
                buttonText="Explore AI/ML"
                buttonLink="/contact"
               paddingY="2xl:py-7 py-16"
            />
            {/* <div className={style.spacer.base}></div> */}
            <section className="px-2 xl:px-10">

                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Project Overview"
                    paragraphs={[
                        "Orchestro AI is a technology-driven organization focused on streamlining business operations through intelligent automation and data-driven insights. The LLM-based chatbot solution was envisioned as an AI-Powered Customer Service tool using Retrieve-Augment-Generate (RAG) architecture to interact with internal APIs and databases, deliver real-time answers, maintain context across sessions, and support multilingual conversations for a global user base.",

                    ]}

                    industryLabel="INDUSTRY"
                    industryName="Logistics"
                    durationLabel="PROJECT DURATION"
                    durationValue={`7 Months`}
                    mainImage="/images/orches.png"
                />


            </section>


            <section className="bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Project Scope & Challenges</h2>
                    {/* <p className="text-center mt-2">Before Seasia’s intervention, traditional LMS platforms struggled with:</p> */}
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

                        <p className="text-center text-white sm:max-w-[90%] sm:mx-auto">By transforming Orchestro AI’s communication stack into a powerful, Enterprise AI Chatbot platform, Seasia helped unlock faster decision-making, consistent support, and scalable automation across teams. Key solutions delivered include: </p>
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(3)} text-white legacy-item`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            RAG Architecture & AI-Powered LMS Analytics & Personalization features to handle intelligent, prompt-based responses.
                                        </>
                                    }
                                    icon={<Icons.Chatbot5 />}
                                />
                            </div>

                            <div className={`${style.grid.span(3)} text-white legacy-item`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>Session Memory & Multi-Turn Conversational AI to maintain context over successive user inputs.
                                        </>
                                    }
                                    icon={<Icons.Chatbot6 />}
                                />
                            </div>

                            <div className={`${style.grid.span(3)} text-white legacy-item legacy-item-right`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Multilingual Support covering 10+ languages for truly global reach. "
                                    }
                                    icon={<Icons.Chatbot7 />}
                                />
                            </div>

                            <div className={`${style.grid.span(3)} text-white legacy-item`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Cross-Platform Integration with Slack API, Microsoft Graph API (Outlook, Teams), and WhatsApp Business API."
                                    }
                                    icon={<Icons.Chatbot8 />}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <AOSWrapper>
                <TechStackSection title="Technology Stack" techStackData={techStackLlmChatBotData} />
            </AOSWrapper>
            <section>
                <Bulletsection {...healthcareData} />
            </section>
            <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-3 2xl:px-0">

                <h2 className="sm:text-center sm:max-w-[70%]  sm:mx-auto">Transforming Business Communication with <span className="text-primary">  Seasia’s Enterprise AI </span> Chatbot Solutions </h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:w-[80%] mx-auto">
                    Orchestro AI LLM Chatbot shows how Large Language Model Chatbot solutions can elevate both external and internal engagement. By combining AI LLM Chatbot Development with strong integrations, role-based access, and real-time analytics, Seasia enabled Orchestro to provide consistent, intelligent, and scalable support across all digital channels.
                </p>

                <div className="sm:text-center mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Build Your Chatbot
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
