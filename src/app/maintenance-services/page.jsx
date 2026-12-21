import * as style from "../components/primitives/common";
import Link from "next/link";
import FAQAccordion from "../components/FAQAccordion";
import * as Icons from "../components/icons";
import * as MaintenanceIcons from "../maintenance-services/maintenanceIcons";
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
} from "../data/maintenance-services"

const techStackML = [
    {
        "category": "Platforms",
        "items": [
            { "name": "", "icon": "/images/icons/aws.svg" },
            { "name": "Azure", "icon": "/images/icons/azure.svg" },
            { "name": "GCP advanced partnerships", "icon": "/images/icons/googleCloud.svg" },
            { "name": "Heroku", "icon": "/images/icons/heroku.svg" }
        ]
    },
    {
        "category": "DevOps Tools",
        "items": [
            { "name": "Docker", "icon": "/images/icons/docker.svg" },
            { "name": "Kubernetes", "icon": "/images/icons/kubernetes.svg" },
            { "name": "Jenkins", "icon": "/images/icons/jenkins.svg" },
            { "name": "GitHub Actions", "icon": "/images/icons/gitHub-action.svg" }
        ]
    },
    {
        "category": "Security Tools",
        "items": [
            { "name": "Prisma Cloud", "icon": "/images/icons/prismaCloud.svg" },
            { "name": "Vault", "icon": "/images/icons/vault.svg" },
            { "name": "Nessus", "icon": "/images/icons/nessus.svg" }
        ]
    },
    {
        "category": "QA & Testing Tools",
        "items": [
            { "name": "Selenium", "icon": "/images/icons/selenium.svg" },
            { "name": "Postman", "icon": "/images/icons/postman.svg" },
            { "name": "TestRail", "icon": "/images/icons/testrail.svg" }
        ]
    }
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
                                Reliable Software <br />Maintenance Services<br /> to Keep
                                <span className="text-primary mx-3">Your Business <br /> Function Seamlessly</span>
                            </>
                        }
                        description="We deliver end-to-end software maintenance solutions designed to enhance system performance, ensure high availability, and extend the lifecycle of your applications and infrastructure."
                        buttonIcon={<Icons.BtnArrowBlue />}
                        redirectTo="/contact"
                        buttonText={"Request Maintenance Audit"}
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
                            "20+ Years of Excellence",
                            "150+ Global Clients Served",
                        ]}
                    />
                </div>
            </section>

            <section className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
                <div className="container mx-auto">
                    <div className=" backdrop-blur-lg shadow-2xl bg-black/10 px-3 2xl:p-20">
                        <h2 className="text-center text-white">
                            The Seasia Advantage in Software Maintenance & Support
                        </h2>
                        <p className="text-center text-white sm:w-[70%] sm:mx-auto mt-2">Seasia delivers reliable, efficient, and secure maintenance that keeps your systems running with zero guesswork and full accountability.</p>
                        <div className={`${style.grid.base} mt-1 xl:mt-10 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"24/7 Monitoring & Real-Time Alerts -"}
                                    description={
                                        <>
                                            {" "}
                                            Round-the-clock system monitoring with instant alerts for faster issue resolution.
                                        </>
                                    }
                                    icon={<MaintenanceIcons.Bullseye />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Predictive & Preventive Maintenance -"}
                                    description={
                                        <>
                                            Proactive strategies powered by modern DevOps practices.
                                        </>
                                    }
                                    icon={<MaintenanceIcons.BuiltIn />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Built-In Security & Compliance -"}
                                    description={
                                        "We follow strict protocols to protect your data and meet global standards."
                                    }
                                    icon={<MaintenanceIcons.Domain />}
                                />
                            </div>

                            <div className={`${style.grid.span(6)} text-white legacy-item`}>
                                <FlexiCard
                                    title={"Unified Team Collaboration -"}
                                    description={
                                        "Seamless workflow across design, development, QA, and operations."
                                    }
                                    icon={<MaintenanceIcons.Unified />}
                                />
                            </div>

                            <div className={`${style.grid.span(6)} text-white legacy-item`}>
                                <FlexiCard
                                    title={"Tailored SLAs -"}
                                    description={
                                        "Flexible service-level agreements aligned with your business priorities."
                                    }
                                    icon={<MaintenanceIcons.Tailored />}
                                />
                            </div>
                        </div>

                        <div className="text-center  my-15">
                            <Link href="/contact" className="btn bg-white  btn-outline">
                                Get Custom Plan
                                <span className="text-primary">
                                    <Icons.BtnArrow />
                                </span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <div
                className="bg-white  bg-cover pb-8"
                style={{ backgroundPosition: "center" }}
            >
                <section
                    className="container mx-auto backdrop-blur-lg   bg-white/10 py-16"
                    style={{ backdropFilter: "blur(17.5px" }}
                >
                    <h2 className="2xl:text-center mt-8 px-3 2xl:p-0">
                        Comprehensive Maintenance Solutions Tailored for Your Success
                    </h2>
                    <p className="text-center sm:w-[70%] sm:mx-auto mt-2">Modular maintenance solutions to keep your applications, infrastructure, and systems optimized, secure, and up to date. </p>

                    <div
                        className={`${style.grid.base}  items-start mt-10 offerings-custom 2xl:px-16`}
                        style={{ gap: "0" }}
                    >
                        {offerings.map((offering, index) => {
                            const IconComponent = MaintenanceIcons[offering.iconName];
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
                        Request a Custom Plan
                        <span className="text-primary ms-6">
                            <Icons.BtnArrow />
                        </span>
                    </Link>
                </div>
            </div>

            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
                <Process
                    title="Our Delivery Framework for Seamless Maintenance"
                    subtitle="We Discover your challenges, diagnose root causes, optimize performance, monitor continuously, and evolve with your business needs. 
                    Our structured, data-driven approach ensures your software and systems operate at peak efficiency with full transparency and intelligent automation at every stage. "
                    steps={stepsData}
                />
            </section>

            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover bg-fixed py-20">
                <ProvenResults
                    title="What Our Clients Achieved with Seasia"
                    linkText="View Case studies"
                    linkHref="/case-studies"
                    caseStudies={caseStudiesData}
                />
            </section>

            <HomePortfolioSection />

            <section className="bg-[url('/images/engagement-bg.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
                <EveryNeed
                    title="Flexible Support Models Built for Your Business"
                    subtitle="Choose the right engagement approach based on your system needs, team structure, and business goals."
                    items={needsData}
                    lgCols={3}
                />
                <div className="text-center mt-12">
                    <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                        {" "}
                        Select Support Model
                        <Icons.BtnArrowBlue className={"ms-2"} />
                    </Link>
                </div>
            </section>


            <AOSWrapper>
                <TechStackSection title='Tech Stack & Tools We Support' titleDescription='We work with a wide range of modern technologies to deliver secure, and scalable software maintenance and support across diverse infrastructures.' techStackData={techStackML} />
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

            <section className="bg-white py-20 px-3 2xl:px-0">
                <div className="container mx-auto text-center">
                    <h2>
                        Ready to Make Your Systems <span className="text-primary"> Future-Ready?</span>
                    </h2>
                    <p className="mt-5 mb-5 w-full 2xl:w-[80%] mx-auto">
                        Let’s keep your applications running smooth, secure, and scalable with expert-led support every step of the way. Get expert advice tailored to your infrastructure, apps, and goals.
                    </p>
                    <div className="text-center mt-12">
                        <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                            {" "}
                            Contact Our Specialists
                            <Icons.BtnArrowBlue className={"ms-2"} />
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}