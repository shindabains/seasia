import * as style from "../components/primitives/common";
import Link from "next/link";
import FAQAccordion from "../components/FAQAccordion";
import * as Icons from "../components/icons";
import Image from "next/image";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import InnerBanner from "../components/InnerBanner";
import FeatureList from "../components/FeatureList";
import FlexiCard from "../components/FlexiCard";
import TrustedExcellence from "../components/TrustedExcellence";
import ProvedChips from "../components/ProvedChips";
import ProvenResults from "../components/ProvenResults";
import HomePortfolioSection from "../components/HomePortfolioSection";
import Process from '../components/Process';
import EveryNeed from "../components/EveryNeed";
import Keyhighlight from "../components/Keyhighlight";
import * as dataIcons from "../data/icon-shav";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
// export const metadata = {
//     title: "Machine Learning Model Development Services - Seasia",
//     description: "Seasia provides expert Machine Learning Model Development Services to help businesses automate processes, cut costs, and drive innovation.",
// };

import {
    chipsData,
    caseStudiesData,
    stepsData,
    features,
    features2,
    offerings,
    keyHighlight,
    faqs,
    needsData,
    whyCloudSecurity,
} from "../data/machine-learning-model-development"

const techStackML = [
    {
        category: "Frameworks",
        items: [
            { name: "TensorFlow", icon: "/images/icons/tensorflow.svg" },
            { name: "PyTorch", icon: "/images/icons/pytorch.svg" },
            { name: "Scikit-learn", icon: "/images/icons/scikit-learn.svg" },
            { name: "", icon: "/images/icons/xgboost.svg" },
        ],
    },
    {
        category: "Auto ML / Low-Code",
        items: [
            { name: "Google AutoML", icon: "/images/icons/google-automl.svg" },
            { name: "DataRobot", icon: "/images/icons/datarobot.svg" },
            { name: "Azure ML Studio", icon: "/images/icons/azureMl.svg" },
        ],
    },
    {
        category: "Cloud ML Solutions",
        items: [
            { name: "AWS SageMaker", icon: "/images/icons/awsSageMaker.svg" },
            { name: "Azure ML", icon: "/images/icons/azureMl.svg" },
            { name: "GCP Vertex AI", icon: "/images/icons/gcpVertexAi.svg" },
            { name: "Databricks", icon: "/images/icons/dataBrick.svg" },
        ],
    },
    {
        category: "Monitoring & Ops",
        items: [
            { name: "", icon: "/images/icons/mlFlow.svg" },
            { name: "", icon: "/images/icons/dvc.svg" },
            { name: "Kubeflow", icon: "/images/icons/Kubeflow.svg" },
            { name: "ClearML", icon: "/images/icons/clearml.svg" },
        ],
    },
];


export default function ArtificialIntelligenceConsulting() {
    return (
        <main>

            <section className={style.bannerBack.base}>
                <div className="container mx-auto h-full flex items-center">
                    <InnerBanner

                        highlight=""
                        title={
                            <>
                                Custom
                                <span className="text-primary mx-3">Machine Learning Model Development</span>
                                for Intelligent Decision-Making
                            </>
                        }
                        description="Build scalable, secure, explainable ML models that fuel growth. From predictive analytics model development to generative AI model development, we deliver end-to-end machine learning solutions tailored to your enterprise."
                        buttonText="Request ML Consultation"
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
                            "200 + ML projects delivered",
                            "GoodFirms Rated",
                            "ISO 27001 |CMMI Level 5",
                            "Gartner-recognized",
                        ]}
                    />
                </div>
            </section>

            <div
                className="bg-[url('/images/offeringbg.webp')]  bg-cover "
                style={{ backgroundPosition: "center" }}
            >
                <section
                    className="container mx-auto backdrop-blur-lg   bg-white/10 py-16"
                    style={{ backdropFilter: "blur(17.5px" }}
                >
                    <h2 className="2xl:text-center mt-8 px-3 2xl:p-0">
                        End-to-End ML Development Services We Offer
                    </h2>
                    <div
                        className={`${style.grid.base}  items-start mt-10 offerings-custom 2xl:px-16`}
                        style={{ gap: "0" }}
                    >
                        {offerings.map((offering, index) => {
                            const IconComponent = Icons[offering.iconName];
                            return (
                                <div
                                    className={`${style.grid.span(4)} items`}
                                    key={offering.id}
                                >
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
                </section>
                <div className="text-center mb-[50px]">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Build Your Model
                        <span className="text-primary ms-6">
                            <Icons.BtnArrow />
                        </span>
                    </Link>
                </div>
            </div>

            <section className="bg-[url('/images/ml1.webp')] bg-no-repeat bg-cover bg-fixed py-20">
                <div className="container mx-auto">
                    <div className={`${style.grid.base}  items-center`}>
                        <div className={`${style.grid.span(4)} p-3 2xl:p-0`}>
                            <dataIcons.CloudSecurityWhychoose />
                            <h2 className="text-white">Why Choose Seasia for Machine Learning Model Development? </h2>
                        </div>
                        <div className={`${style.grid.span(1)} `} />
                        <div className={`${style.grid.span(7)}`}>
                            <div
                                className={`${style.grid.base} bg-[#0F193382] items-start mt-6 offerings-odd text-white p-6 backdrop-blur-md !border-l-0 `}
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
            <section className="bg-[url('/images/engagement-bg.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
                <EveryNeed
                    title="Our Engagement Models for ML Development"

                    items={needsData}
                />
                <div className="text-center mt-12">
                    <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                        {" "}
                        Book Discovery Call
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
                                    Industry-Specific <br /> ML Solution Made <br /> Simpler
                                </h2>
                                <Link className="btn btn-lg bg-white mt-2 btn-outline text-[#2C2C2C] " href={"/industries"}>
                                    {" "}
                                    View more Industries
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
                    linkText="View Case studies"
                    linkHref="/case-studies"
                    caseStudies={caseStudiesData}
                />
            </section>


            <HomePortfolioSection />

            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
                <Process
                    title="Our ML Development Process"
                    steps={stepsData}
                />
            </section>

            <section className="py-20 px-3  2xl:px-0">
                <div className="container mx-auto flex flex-col md:flex-row md:items-center gap-10">
                    <h2 className="font-bold md:w-1/4 mb-8 md:mb-0">
                        Key Highlights
                    </h2>
                    <div className="md:w-3/4">
                        <div className={`${style.flexGridKey.base}`}>
                            {keyHighlight.map((item, index) => (
                                <Keyhighlight isTwoCards={true} key={index} {...item} />
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <AOSWrapper>
                <TechStackSection title='Tools & Platforms We Work With' techStackData={techStackML} />
            </AOSWrapper>

            <section className=" py-20 px-3 2xl:px-0">
                <div className="container mx-auto text-center">
                    <h2>
                        Need Help Choosing the<span className="text-primary"> Right ML Stack?</span>
                    </h2>
                    <p className="mt-5 mb-5 w-full 2xl:w-[80%] mx-auto">
                        From strategy to scale, Seasia Infotech delivers custom ML model development that transforms data into decisive action.
                    </p>
                    <div className="text-center mt-12">
                        <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                            {" "}
                            Request Advisory{" "}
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

            <section className="bg-white py-20 px-3 2xl:px-0">
                <div className="container mx-auto text-center">
                    <h2>
                        Build Scalable <span className="text-primary"> ML Models </span>
                        with Seasia
                    </h2>
                    <p className="mt-5 mb-5 w-full 2xl:w-[80%] mx-auto">
                        From strategy to scale, Seasia Infotech delivers custom ML model development that transforms data into decisive action.
                    </p>
                    <div className="text-center mt-12">
                        <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                            {" "}
                            Talk to an ML Architect
                            <Icons.BtnArrowBlue className={"ms-2"} />
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}