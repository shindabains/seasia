import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import Link from "next/link";
import Image from "next/image";
import InnerBanner from "../components/InnerBanner";
import FeatureList from "../components/FeatureList";
import FlexiCard from "../components/FlexiCard";
import FAQAccordion from "../components/FAQAccordion";
import TrustedExcellence from "../components/TrustedExcellence";
import ProvedChips from "../components/ProvedChips";
import ProvenResults from "../components/ProvenResults";
import HomePortfolioSection from "../components/HomePortfolioSection";
import Process from '../components/Process';
import EveryNeed from "../components/EveryNeed";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import * as dataIcons from "../data/icon-shav";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
// 5

// export const metadata = {
//     title: "Intelligent Robotic Process Automation | RPA Services - Seasia",
//     description: "Seasia is an RPA development company delivering Intelligent Robotic Process Automation to automate and scale business workflows efficiently.",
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
} from "../data/intelligent-rpa"

export default function ArtificialIntelligenceConsulting() {
    const techStackrpaSolutionData = [
        {
            category: "RPA Platforms",
            items: [
                { name: "UiPath", icon: "/images/icons/uiPath.svg" },
                { name: "Automation Anywhere", icon: "/images/icons/automationAnywhere.svg" },
                { name: "Blue Prism", icon: "/images/icons/bluePrism.svg" },
                { name: "Microsoft Power Automate", icon: "/images/icons/microsoftPowerAutomate.svg" },
            ],
        },
        {
            category: "AI/ML",
            items: [
                { name: "TensorFlow", icon: "/images/icons/tensorflow.svg" },
                { name: "PyTorch", icon: "/images/icons/pytorch.svg" },
                { name: "Scikit-learn", icon: "/images/icons/scikit-learn.svg" },
                { name: "AWS SageMaker", icon: "/images/icons/awsSageMaker.svg" },
            ],
        },
        {
            category: "Cloud",
            items: [
                { name: "", icon: "/images/icons/aws.svg" },
                { name: "Azure", icon: "/images/icons/azure.svg" },
                { name: "GCP advanced partnerships", icon: "/images/icons/googleCloud.svg" },
                { name: "on-prem & hybrid", icon: "/images/icons/onpremHybrid.svg" },
            ],
        },
        {
            category: "Process Mining",
            items: [
                { name: "Celonis", icon: "/images/icons/celonis.svg" },
                { name: "SAP Signavio", icon: "/images/icons/sapSignavio.svg" },
                { name: "ProcessGold", icon: "/images/icons/processGold.svg" },
            ],
        },
        {
            category: "Monitoring & QA",
            items: [
                { name: "Control Room", icon: "/images/icons/controlRoom.svg" },
                { name: "Orchestrator", icon: "/images/icons/orchestrator.svg" },
                { name: "MLflow", icon: "/images/icons/ml-flow.svg" },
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
                                Enterprise-Grade Intelligent RPA
                                <span className="text-primary ">  Solutions for Scalable Automation</span>
                            </>
                        }
                        description="Leverage AI-powered, cloud-based RPA services with integrated machine learning to automate workflows, slash costs, and transform business operations, everything tailored to your industry."
                        buttonText="Get RPA Consultation"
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
                            "100+ Enterprise RPA projects",
                            "Multi-industry expertise",
                            "ISO 27001 certified",
                        ]}
                    />
                </div>
            </section>


            <section className="container mx-auto backdrop-blur-lg bg-white/10 py-4 offering-sec sm:my-[80px] relative overflow-visible" style={{ boxShadow: '0px 4px 14px 0px #0000000A' }}>
                <div className="relative z-10">
                    <h2 className="sm:text-center mx-auto mt-8 px-3 sm:p-0 sm:max-w-[90%]" >Intelligent Robotic Process Automation Development Services We Offer </h2>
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
                                    >

                                    </FlexiCard>
                                </div>
                            );
                        })}
                    </div>
                    <div className="text-center mb-5">
                        <Link href="/contact" className="btn bg-white  btn-outline">
                            Build Automation Framework
                            <span className="text-primary">
                                <Icons.BtnArrow />
                            </span>
                        </Link>
                    </div>
                </div>
            </section>
            <section className="bg-[url('/images/rpa-bg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
                <div className="container mx-auto">
                    <div className={`${style.grid.base}  items-center`}>
                        <div className={`${style.grid.span(4)} p-3 2xl:p-0`}>
                            <dataIcons.RPA />
                            <h2 className="text-white">Why Choose Seasia for Intelligent RPA?</h2>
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
                    title="Choose an Engagement Model that Works for You"

                    items={needsData}
                />
                <div className="text-center mt-20">
                    <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                        {" "}
                        Choose Your Model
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
                                <h2 >
                                    How Your Industry  <br /> Could Benefit from  <br /> Intelligent RPA
                                </h2>
                                <Link className="btn btn-lg bg-white mt-2 btn-outline text-[#2C2C2C] " href={"/industries"}>
                                    View All Industries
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
                    linkText="Explore All Case Studies"
                    linkHref="/case-studies"
                    caseStudies={caseStudiesData}
                />
            </section>

            <HomePortfolioSection />

            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
                <Process
                    title="Our Intelligent RPA Development Process"
                    steps={stepsData}
                />
            </section>

            <AOSWrapper>
                <TechStackSection title='Tools & Technologies We Leverage' techStackData={techStackrpaSolutionData} />
            </AOSWrapper>

            <section className=" bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
                <div className="container mx-auto text-center">
                    <h2>
                        Want to build an<span className="text-primary me-2"> Intelligent Automation Stack?</span>
                    </h2>
                    <div className="text-center mt-12">
                        <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                            {" "}
                            Let's Connect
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
                    <h2 className="text-center">Frequently asked questions</h2>
                    <FAQAccordion faqs={faqs} accordionName="my-accordion-3" />
                </div>
            </section>



            <section className=" py-20 px-3 2xl:px-0">
                <div className="container mx-auto text-center">
                    <h2>
                        Build Scalable <span className="text-primary me-2">Intelligent RPA</span>
                        Solutions
                    </h2>

                    <p className="mb-5 w-full 2xl:w-[60%] mx-auto">
                        Transform your business operations with AI-driven robotic process automation that learns, adapts, and scales. Choose Seasia Infotech as your partner for future-proof, intelligent RPA software development.
                    </p>
                    <div className="text-center mt-12">
                        <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                            {" "}
                            Get AI RPA Solutions
                            <Icons.BtnArrowBlue className={"ms-2"} />
                        </Link>
                    </div>
                </div>
            </section>

        </main>
    );
}