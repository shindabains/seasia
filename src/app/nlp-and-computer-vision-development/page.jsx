import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import Link from "next/link";
import Image from "next/image";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import InnerBanner from "../components/InnerBanner";
import FlexiCard from "../components/FlexiCard";
import TrustedExcellence from "../components/TrustedExcellence";
import FAQAccordion from "../components/FAQAccordion";
import ProvedChips from "../components/ProvedChips";
import ProvenResults from "../components/ProvenResults";
import HomePortfolioSection from "../components/HomePortfolioSection";
import Process from '../components/Process';
import FeatureList from "../components/FeatureList";
import EveryNeed from "../components/EveryNeed";
import * as dataIcons from "../data/icon-shav";
// 4
// export const metadata = {
//     title: "Computer Vision Development | NLP Solutions - Seasia",
//     description: "Seasia delivers Computer Vision Development & NLP Solutions, enabling real-time gesture recognition tailored to unique business needs and high-tech growth.",
// };

import {
    chipsData,
    caseStudiesData,
    stepsData,
    features,
    features2,
    offerings,
    faqs,
    needsData,
    whyCloudSecurity,
} from "../data/nlp-computer-vision"
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
export default function ArtificialIntelligenceConsulting() {
    const techStackNlpConputerVisionData = [
        {
            category: "NLP",
            items: [
                { name: "", icon: "/images/icons/spacy.svg" },
                { name: "NLTK", icon: "/images/icons/nltk.svg" },
                { name: "Hugging Face", icon: "/images/icons/hugFace.svg" },
                { name: "GPT-4", icon: "/images/icons/openAi.svg" },
                { name: "Azure", icon: "/images/icons/azure.svg" },
            ],
        },
        {
            category: "Computer Vision",
            items: [
                { name: "OpenCV", icon: "/images/icons/openCv.svg" },
                { name: "YOLOv8", icon: "/images/icons/yolo.svg" },
                { name: "Detectron2", icon: "/images/icons/detectron.svg" },
                { name: "TensorFlow Vision", icon: "/images/icons/tensorflow.svg" },
            ],
        },
        {
            category: "Multimodal AI",
            items: [
                { name: "CLIP", icon: "/images/icons/clip.svg" },
                { name: "BLIP-2", icon: "/images/icons/blip.svg" },
                { name: "", icon: "/images/icons/flamingo.svg" },
                { name: "LLaVA", icon: "/images/icons/llava.svg" },
            ],
        },
        {
            category: "Speech & Audio",
            items: [
                { name: "Whisper", icon: "/images/icons/whisper.svg" },
                { name: "DeepSpeech", icon: "/images/icons/deepsearch.svg" },
                { name: "Google Speech AI", icon: "/images/icons/googleSpeech.svg" },
            ],
        },
        {
            category: "MLOps & Deployment",
            items: [
                { name: "AWS SageMaker", icon: "/images/icons/awsSageMaker.svg" },
                { name: "Azure ML", icon: "/images/icons/azure.svg" },
                { name: "GCP Vertex AI", icon: "/images/icons/gcpVertexAi.svg" },
                { name: "Kubernetes", icon: "/images/icons/kubernetes.svg" },
            ],
        },
        {
            category: "Monitoring & QA",
            items: [
                { name: "MLflow", icon: "/images/icons/ml-flow.svg" },
                { name: "DVC", icon: "/images/icons/dvc.svg" },
                { name: "Triton", icon: "/images/icons/triton.svg" },
                { name: "Evidently", icon: "/images/icons/evidently.svg" },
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
                                Enterprise-Grade
                                <span className="text-primary mx-3">NLP & Computer Vision Solutions</span><br></br>
                                for Intelligent Automation
                            </>
                        }
                        description="Leverage AI-powered natural language and image understanding to automate, analyze, and optimize data-driven processes that are specifically tailored for your industry and business goals."
                        buttonText="Talk to an Expert"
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
                            "100+ NLP projects deliver",
                            "Clients in 20+ industries",
                            "ISO 27001 certified",
                            "CMMI Level 5",
                        ]}
                    />
                </div>
            </section>


            <section className="container mx-auto backdrop-blur-lg bg-white/10 py-4 offering-sec my-[80px] relative overflow-visible" style={{ boxShadow: '0px 4px 14px 0px #0000000A' }}>

                <div className="relative z-10">
                    <h2 className="sm:text-center mt-8 px-3 2xl:p-0">Our Comprehensive Suite of NLP & Computer Vision Development Services</h2>
                    <div
                        className={`${style.grid.base}  items-start mt-10 offerings-custom mb-2`}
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

            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
                <h2 className="text-center text-dark">Build an <span className="text-primary me-3">AI-Driven Analysis</span>Pipeline</h2>
                <div className="text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Start your PoC Today{" "}
                        <span className="text-primary">
                            <Icons.BtnArrow />
                        </span>
                    </Link>
                </div>
            </section>


            <section className="bg-[url('/images/nlp-vision.webp')] bg-no-repeat bg-cover bg-fixed py-20">
                <div className="container mx-auto">
                    <div className={`${style.grid.base}  items-center`}>
                        <div className={`${style.grid.span(4)} p-3 2xl:p-0`}>
                            <dataIcons.CloudSecurityWhychoose />
                            <h2 className="text-white">Why Choose Seasia Infotech for NLP & Vision AI? </h2>
                        </div>
                        <div className={`${style.grid.span(1)} `} />
                        <div className={`${style.grid.span(7)}`}>
                            <div
                                className={`${style.grid.base}  items-start mt-6 offerings-odd text-white p-6 backdrop-blur-md !border-l-0 `}
                                style={{ gap: "0" }}
                            >
                                {whyCloudSecurity.map((modernize, index) => {
                                    const IconComponent = Icons[modernize.iconName];
                                    return (
                                        <div
                                            className={`${style.grid.span(6)} items `}
                                            key={index}

                                        >
                                            <FlexiCard
                                                title={modernize.title}
                                                description={modernize.description}
                                                icon={<IconComponent />}
                                                iconPosition="left"
                                            />
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
                <EveryNeed
                    title="Engagement Models We Offer for NLP & Computer Vision Projects "

                    items={needsData}
                />
                <div className="text-center mt-5">
                    <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                        {" "}
                        Discuss Your Use Case
                        <Icons.BtnArrowBlue className={"ms-2"} />
                    </Link>
                </div>
            </section>


            <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
                <div className="container mx-auto">
                    <div
                        className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                            }`}
                    >
                        <div className={`${style.grid.span(5)} text-white   self-stretch`}>
                            <div className="sticky top-[200px]">
                                <h2>
                                    High Impact NLP & Computer Vision Use Cases for Every <br />   Industry
                                </h2>
                                <Link className="btn btn-lg bg-white mt-2 btn-outline text-[#2C2C2C] " href={"/industries"}>
                                    {" "}
                                    View all Industries
                                    <Icons.BtnArrowBlue className={"ms-2"} />
                                </Link>
                            </div>

                        </div>
                        <div className={`${style.grid.span(7)} text-white `}>
                            <ProvedChips data={chipsData} />
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover bg-fixed py-20">
                <ProvenResults
                    title="Client Results & Case Studies"
                    linkText="View Case Studies"
                    linkHref="/case-studies"
                    caseStudies={caseStudiesData}
                />
            </section>


            <HomePortfolioSection />

            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
                <Process
                    title="Our Process - From Prototype to Production"
                    steps={stepsData}
                />
            </section>

            {/* Key Highlights Section */}
            <section className="w-full bg-[#fafbfc] py-12">
                <div className="container mx-auto flex flex-col md:flex-row items-center md:items-center gap-8">
                    <div className="md:w-1/4 w-full flex items-center justify-center md:justify-start mb-6 md:mb-0 gap-10">
                        <h2 className="font-bold text-2xl md:text-3xl text-dark">Key Highlights</h2>
                    </div>
                    <div className="md:w-3/4 w-full flex flex-row flex-wrap gap-8 justify-center md:justify-start">
                        <div className="bg-[#2563eb] w-[48%] h-[240px] flex flex-col items-center justify-center text-white">
                            <Icons.Kh1 width={20} height={20} className="text-white" />
                            <div className="mt-4 text-center text-2xl font-medium">Supports real-time & batch<br></br> inference</div>
                        </div>
                        <div className="bg-[#2563eb] w-[48%] h-[240px] flex flex-col items-center justify-center text-white">
                            <Icons.Kh2 width={20} height={20} className="text-white" />
                            <div className="mt-4 text-center text-2xl font-medium">Continuous improvement with HITL<br></br> feedback loops </div>
                        </div>
                    </div>
                </div>
            </section>


            <AOSWrapper>
                <TechStackSection title='Tools & Technologies We Leverage' techStackData={techStackNlpConputerVisionData} />
            </AOSWrapper>

            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
                <div className="container mx-auto text-center">
                    <h2>Want a Custom <span className="text-primary">Multimodal AI Stack?</span></h2>
                    <div className="text-center mt-12">
                        <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                            {" "}
                            Request Advisory Now{" "}
                            <Icons.BtnArrowBlue className={"ms-2"} />
                        </Link>
                    </div>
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

            <section className="bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
                <div className="container mx-auto text-center">
                    <h2>
                        Build <span className="text-primary me-2">Smarter AI</span>
                        with NLP & Computer Vision
                    </h2>
                    <p className="mt-5 mb-2 w-full 2xl:w-[60%] mx-auto font-bold">
                        “Transform raw text and images into real-time business intelligence.”
                    </p>
                    <p className="mb-5 w-full sm:w-[90%] mx-auto">
                        Whether you need automated text extraction and image recognition, social-media insights, or a full-scale computer vision development program, Seasia Infotech delivers. Start turning data into action today with our AI-powered NLP and vision technologies, purpose-built for enterprise scale.
                    </p>
                    <div className="text-center mt-12">
                        <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                            {" "}
                            Power with NLP
                            <Icons.BtnArrowBlue className={"ms-2"} />
                        </Link>
                    </div>
                </div>
            </section>


        </main>
    );
}
