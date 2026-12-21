import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import * as Icon from "../components/customicon";
import Link from "next/link";
import Image from "next/image";
import WhatTheySay from "../components/WhatTheySay";
import InnerBanner from "../components/InnerBanner";
import FeatureList from "../components/FeatureList";
import FlexiCard from "../components/FlexiCard";
import ProvedChips from "../components/ProvedChips";
import TrustedExcellence from "../components/TrustedExcellence";
import Process from '../components/Process';
import FAQAccordion from "../components/FAQAccordion";
import EveryNeed from "../components/EveryNeed";
import InsightsResources from "../components/InsightsResources";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
import {
    chipsData,
    stepsData,
    features,
    features2,
    offerings,
    faqs,
    needsData,
} from "../data/ai-based-threat-detection"

// 19
// export const metadata = {
//     title: "AI Threat Detection | AI Cybersecurity Solutions - Seasia",
//     description: "Seasia delivers AI Cybersecurity Solutions with AI Threat Detection to identify complex attacks using ML, deep learning, and automation.",
// };


export default function ArtificialIntelligenceConsulting() {
    const techStackAiThreatData = [

        {
            category: "AI Platforms",
            items: [
                { name: "OpenAI", icon: "/images/icons/openAi.svg" },
                { name: "AWS SageMaker", icon: "/images/icons/awsSageMaker.svg" },
                { name: "Azure AI", icon: "/images/icons/azureAi.svg" },
            ],
        },
        {
            category: "Security Frameworks",
            items: [

                { name: "", icon: "/images/icons/mitreattack.svg" },
                { name: "OWASP AI", icon: "/images/icons/owaspAi.svg" },
            ],
        },
        {
            category: "Data & Ops",
            items: [
                { name: "", icon: "/images/icons/splunk.svg" },
                { name: "ELK Stack", icon: "/images/icons/elkStack.svg" },
                { name: "Snowflake", icon: "/images/icons/snowFlake.svg" },
            ],
        },
        {
            category: "Visualization",
            items: [
                { name: "Power BI", icon: "/images/icons/powerBi.svg" },
                { name: "Kibana", icon: "/images/icons/kibana.svg" },
            ],
        },
    ];
    return (
        <main>

            <section className={style.bannerBack.base}>
                <div className="container mx-auto h-full flex items-center">
                    <InnerBanner
                        highlight=""
                        title={
                            <>
                                AI-Powered Thread <br></br> Detection for
                                <span className="text-primary ms-3">Proactive Cybersecurity</span>
                            </>
                        }
                        description="Detect, analyze, and neutralize cyber threats in real-time using advanced AI and machine learning models to boost security, reduce false positives, and stay steps ahead of evolving threats with intelligent, real-time defense."
                        buttonText="Get Started"
                        buttonIcon={<Icons.BtnArrowBlue />}
                        redirectTo="/contact"
                    />
                </div>
            </section>


            <section className=" bg-[url('/images/glimpse.webp')] bg-no-repeat bg-position">
                <div className="container mx-auto">
                    <TrustedExcellence
                        title={"Trusted Excellence"}
                        items={[
                            "ISO 27001 Certified",
                            "CMMI Level 5",
                            "Trusted by Global Leaders",
                            "200+ Cybersecurity Projects Delivered",
                        ]}
                    />
                </div>
            </section>


            <section className="container mx-auto backdrop-blur-lg bg-white/10 py-4 offering-sec my-[80px] relative overflow-visible" style={{ boxShadow: '0px 4px 14px 0px #0000000A' }}>

                <div className="relative z-10">
                    <h2 className="sm:text-center mt-8 px-3 2xl:p-0">AI Threat Detection Services Seasia Infotech Offers</h2>
                    <div
                        className={`${style.grid.base}  items-start mt-10 offerings-custom mb-15`}
                        style={{ gap: "0" }}
                    >
                        {offerings.map((offering, index) => {
                            const IconComponent = Icons[offering.iconName];
                            return (
                                <div className={`${style.grid.span(4)} items`} key={offering.id}>
                                    <FlexiCard
                                        title={offering.title}
                                        description={offering.description}
                                        icon={<IconComponent />}
                                        iconPosition="left"
                                    />
                                </div>
                            );
                        })}
                    </div>

                </div>

            </section>
            <div className="text-center mt-2 mb-[80px]">
                <Link href="/contact" className="btn bg-white  btn-outline">
                    Talk to Our Expert
                    <span className="text-primary">
                        <Icons.BtnArrow />
                    </span>
                </Link>
            </div>

            <section className="bg-[url('/images/backsroll1.webp')] bg-no-repeat bg-cover bg-fixed py-16">
                <div className="container mx-auto p-3 2xl:p-0">
                    <div className={`${style.grid.base}  items-center `}>
                        <div className={`${style.grid.span(4)} `}>
                            <Icons.AiSeasia className={"mb-4"} />
                            <h2 className="text-white">
                                Why Choose Seasia for AI-Based Threat Detection?
                            </h2>
                        </div>
                        <div className={`${style.grid.span(1)} `} />
                        <div
                            className={`${style.grid.span(
                                7
                            )} backdrop-blur-lg shadow-2xl bg-blue/10 p-0 2xl:p-12`}
                        >

                            <div
                                className={`${style.grid.base} items-center`}
                            >
                                <div
                                    className={`${style.grid.span(
                                        6
                                    )} `}
                                >
                                    {features2.map((feature, index) => {
                                        const IconComponent = Icons[feature.iconName];
                                        return (
                                            <FeatureList
                                                key={feature.id}
                                                title={feature.title}
                                                description={feature.description}
                                                icon={<IconComponent />}
                                            />
                                        );
                                    })}
                                </div>
                                <div
                                    className={`${style.grid.span(
                                        6
                                    )} border-l border-white pl-0`}
                                >
                                    {features.map((feature, index) => {
                                        const IconComponent = Icons[feature.iconName];
                                        return (
                                            <FeatureList
                                                key={feature.id}
                                                title={feature.title}
                                                description={feature.description}
                                                icon={<IconComponent />}
                                            />
                                        );
                                    })}
                                </div>

                            </div>


                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-[url('/images/engagement-bg.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
                <EveryNeed
                    title="Engagement Models for AI Security Solutionss"
                    items={needsData}
                />
                <div className="text-center  mt-16">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Book Free Consult
                        <span className="text-primary">
                            <Icons.BtnArrow />
                        </span>
                    </Link>
                </div>
            </section>

            <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
                <div className="container mx-auto">
                    <div
                        className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                            }`}
                    >
                        <div className={`${style.grid.span(5)} text-white   self-stretch`}>
                            <div className="sticky top-[200px] ">
                                <h2 >
                                    Industry <br></br> Applications of AI <br></br>Threat Detection
                                </h2>
                                <Link className="btn btn-lg bg-white   btn-outline text-[#2C2C2C] mt-4 " href={"/industries"}>
                                    {" "}
                                    View all Industries
                                    <Icons.BtnArrowBlue className={"ms-2"} />
                                </Link>
                            </div>

                        </div>
                        <div className={`${style.grid.span(7)} text-white sm:ml-40`}>
                            <ProvedChips data={chipsData} />
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
                <Process
                    title="Our AI Threat Detection Process"
                    steps={stepsData}
                />
            </section>

            <AOSWrapper>
                <TechStackSection title='Tools & Technologies We Use' techStackData={techStackAiThreatData} />
            </AOSWrapper>

            <section className="bg-[url('/images/bg-white.webp')] bg-no-repeat bg-cover bg-fixed py-16 px-3 2xl:px-0">
                <h2 className="text-center text-dark">Need Help Choosing the Right<span className="text-primary mx-2">AI Security</span>Stack?</h2>
                <div className="text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Talk to an Expert   {" "}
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
            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover   py-20 px-3 2xl:px-0">
                <div className="container mx-auto">
                    <h2 className="text-center mb-6">Frequently asked questions</h2>

                    <FAQAccordion faqs={faqs} accordionName="my-accordion-3" />
                </div>
            </section>

            <section className="bg-[url('/images/bg-white.webp')] bg-no-repeat bg-cover bg-fixed py-16 px-3 2xl:px-0">
                <h2 className="text-center text-dark">Start Securing Your<span className="text-primary ms-2">Business with AI</span></h2>
                <p className="text-center mx-auto max-w-5xl">Whether you're exploring AI-based protection or scaling your existing security stack, our cybersecurity experts will guide you to remain resilient against evolving threats.</p>
                <div className="text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Talk to our Expert{" "}
                        <span className="text-primary">
                            <Icons.BtnArrow />
                        </span>
                    </Link>
                </div>
            </section>

        </main>
    );
}