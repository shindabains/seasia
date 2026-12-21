import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import * as SoftIcons from "../system-design-architecture/softIcons";
import Link from "next/link";
import Image from "next/image";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import InnerBanner from "../components/InnerBanner";
import FeatureList from "../components/FeatureList";
import FlexiCard from "../components/FlexiCard";
import ProvedChips from "../components/ProvedChips";
import TrustedExcellence from "../components/TrustedExcellence";
import Process from '../components/Process';
import FAQAccordion from "../components/FAQAccordion";
import HomePortfolioSection from "../components/HomePortfolioSection";
import EveryNeed from "../components/EveryNeed";
import ProvenResults from "../components/ProvenResults";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
// export const metadata = {
//     title: "Solution Architecture | Enterprise Architecture Services - Seasia",
//     description: "At Seasia, We offer tailored software & solution enterprise architecture services. Explore our services and stay ahead in the world of enterprise solutions.",
// };

import {
    chipsData,
    stepsData,
    features,
    features2,
    offerings,
    faqs,
    needsData,
    caseStudiesData,
} from "../data/system-design-architecture"

// 27
export default function ArtificialIntelligenceConsulting() {
    const techStackCloudArchitectureData = [
        {
            "category": "Cloud Platforms",
            "items": [
                { "name": "", "icon": "/images/icons/aws.svg" },
                { "name": "Azure", "icon": "/images/icons/azure.svg" },
                { "name": "Google Cloud", "icon": "/images/icons/googleCloud.svg" }
            ]
        },
        {
            "category": "Architecture Patterns",
            "items": [
                { "name": "Microservices", "icon": "/images/icons/microServices.svg" },
                { "name": "Serverless", "icon": "/images/icons/serverless.svg" },
                { "name": "Event-Driven", "icon": "/images/icons/eventdriven.svg" },
                { "name": "Layered Architecture", "icon": "/images/icons/layeredarchitecture.svg" }
            ]
        },
        {
            "category": "Databases",
            "items": [
                { "name": "PostgreSQL", "icon": "/images/icons/postgresql.svg" },
                { "name": "MySQL", "icon": "/images/icons/mySql.svg" },
                { "name": "MongoDB", "icon": "/images/icons/mongodb.svg" },
                { "name": "Cassandra", "icon": "/images/icons/cassandra.svg" },
                { "name": "Redis", "icon": "/images/icons/redis.svg" }
            ]
        },
        {
            "category": "Integration & API Tools",
            "items": [
                { "name": "GraphQL", "icon": "/images/icons/graphQl.svg" },
                { "name": "", "icon": "/images/icons/rest.svg" },
                { "name": "Kafka", "icon": "/images/icons/kafka.svg" },
                { "name": "RabbitMQ", "icon": "/images/icons/rabbitmq.svg" }
            ]
        },
        {
            "category": "DevOps & CI/CD",
            "items": [
                { "name": "Jenkins", "icon": "/images/icons/jenkins.svg" },
                { "name": "GitHub Actions", "icon": "/images/icons/githubAction.svg" },
                { "name": "Docker", "icon": "/images/icons/docker.svg" },
                { "name": "Kubernetes", "icon": "/images/icons/kubernetes.svg" },
                { "name": "Terraform", "icon": "/images/icons/terraform.svg" }
            ]
        }
    ];

    return (
        <main>
            <section className={style.bannerBack.base}>
                <div className="container mx-auto h-full flex items-center">
                    <InnerBanner
                        highlight=""
                        title={
                            <>System
                                <span className="text-primary"> Design & <br></br> Architecture </span>
                                Services<br></br> for Digital Growth
                            </>
                        }
                        description="Seasia Infotech provides tailored system design and architecture services aligning technology with business goals to ensure adaptability, reliability, and long-term success."
                        buttonText="Request Your Consultation"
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
                            "20+ Years of Proven Architecture Expertise",
                            "500+ Enterprise-Grade Systems Successfully Delivered",
                            "AWS & Azure Accredited Architects",
                        ]}
                    />
                </div>
            </section>


            <section className="container mx-auto backdrop-blur-lg bg-white/10 py-4 offering-sec my-[80px] relative overflow-visible" style={{ boxShadow: '0px 4px 14px 0px #0000000A' }}>

                <div className="relative z-10 mb-5">
                    <h2 className="text-center mt-8 px-3 2xl:p-0">Comprehensive System Design & Architecture Solutions</h2>
                    <div
                        className={`${style.grid.base}  items-start mt-10 offerings-custom 2xl:px-16`}
                        style={{ gap: "0" }}
                    >
                        {offerings.map((offering, index) => {
                            const IconComponent = SoftIcons[offering.iconName];
                            return (
                                <div
                                    className={`${style.grid.span(4)} items`}
                                    key={offering.id}
                                >
                                    <FlexiCard
                                        title={offering.title}
                                        description={offering.description}
                                        icon={IconComponent ? <IconComponent /> : null}
                                        iconPosition="left"
                                    >

                                    </FlexiCard>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>


            <section className="bg-[url('/images/microservices.webp')] bg-no-repeat bg-cover bg-fixed py-16">
                <div className="container mx-auto p-3 2xl:p-0">
                    <div className={`${style.grid.base}  items-center `}>
                        <div className={`${style.grid.span(4)} `}>
                            <SoftIcons.SystemMicro className={"mb-4"} />
                            <h2 className="text-white">
                                Why Partner with Seasia Infotech for System Design and Architecture Services?
                            </h2>
                            <div className="  mt-2 sm:mt-20">
                                <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                                    Book Architecture Call
                                    <Icons.BtnArrowBlue className={"ms-2"} />
                                </Link>
                            </div>
                        </div>
                        <div className={`${style.grid.span(1)} `} />
                        <div
                            className={`${style.grid.span(
                                7
                            )} backdrop-blur-[35px] shadow-2xl bg-blue/10 p-0 sm:p-12`}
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
                                        const IconComponent = SoftIcons[feature.iconName];
                                        return (
                                            <FeatureList
                                                key={feature.id}
                                                title={feature.title}
                                                description={feature.description}
                                                icon={IconComponent ? <IconComponent /> : null}
                                            />
                                        );
                                    })}
                                </div>
                                <div
                                    className={`${style.grid.span(
                                        6
                                    )} border-t xl:border-t-0 xl:border-l border-white pl-0`}
                                >
                                    {features.map((feature, index) => {
                                        const IconComponent = SoftIcons[feature.iconName];
                                        return (
                                            <FeatureList
                                                key={feature.id}
                                                title={feature.title}
                                                description={feature.description}
                                                icon={IconComponent ? <IconComponent /> : null}
                                            />
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
                <EveryNeed
                    title="Engagement Models for Architecture Services"

                    items={needsData}
                />
                <div className=" text-center mt-2 sm:mt-20">
                    <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                        Schedule a Call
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
                                    Industry-Specific System Design and Architecture Services
                                </h2>
                                <Link
                                    className="flex mt-5 max-w-fit btn btn-lg bg-white btn-outline text-[#2C2C2C]"
                                    href="/industries"
                                >
                                    See all Industries
                                    <Icons.BtnArrowBlue className="ms-2" />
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
                    title="Client Stories"
                    linkText="View Case Studies"
                    linkHref="/case-studies"
                    caseStudies={caseStudiesData}
                />
            </section>

            <HomePortfolioSection />

            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
                <Process
                    title="Our System Design & Architecture Process"
                    steps={stepsData}
                />
            </section>

            <AOSWrapper>
                <TechStackSection title='Technologies & Tools We Leverage' techStackData={techStackCloudArchitectureData} />
            </AOSWrapper>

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

            <section className="bg-[url('/images/bg-white.webp')] bg-no-repeat bg-cover bg-fixed py-16 px-3 2xl:px-0">
                <h2 className="text-center text-dark">Build Your Competitive Edge with Expert <br></br> <span className="text-primary">System Design and Architecture Services </span></h2>
                <p className="mt-5 mb-5 w-full 2xl:w-[60%] mx-auto text-center ">Seasia delivers the architecture that powers growth, security, and innovation ranging from cloud-native applications to enterprise-grade platforms.</p>
                <div className="text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Talk to Our Experts
                        {" "}
                        <span className="text-primary">
                            <Icons.BtnArrow />
                        </span>
                    </Link>
                </div>
            </section>

        </main>
    );
}