import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import * as AndIcons from "../it-consulting-services/androidIcons"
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
import Keyhighlight from "../components/Keyhighlight";
import ProvenResults from "../components/ProvenResults";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
// export const metadata = {
//     title: "It Consulting Services | Technology Consulting - Seasia Infotech",
//     description: "Seasia offers IT consulting services to businesses of all sizes. Our Technology Consulting ensures technology aligns seamlessly with your business needs.",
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
} from "../data/it-consulting-services"

// 27
export default function ArtificialIntelligenceConsulting() {
    const techStackItConsultingData = [

        {
            category: "Cloud Platforms",
            items: [
                { name: "", icon: "/images/icons/aws.svg" },
                { name: "Azure", icon: "/images/icons/azure.svg" },
                { name: "Google Cloud", icon: "/images/icons/googleCloud.svg" },
            ],
        },
        {
            category: "Architecture & Integration",
            items: [

                { name: "UML Tools", icon: "/images/icons/umlTools.svg" },
                { name: "API Gateways", icon: "/images/icons/apiGateway.svg" },
            ],
        },
        {
            category: "Automation & Governance",
            items: [
                { name: "Terraform", icon: "/images/icons/terraform.svg" },
                { name: "CI/CD Pipelines", icon: "/images/icons/ciCdPipline.svg" },
            ],
        },
        {
            category: "Business Intelligence",
            items: [
                { name: "Power BI", icon: "/images/icons/powerBi.svg" },
                { name: "Tableau", icon: "/images/icons/tableau.svg" },
            ],
        },
        {
            category: "Security & Compliance",
            items: [

                { name: "Risk Profiling Tools", icon: "/images/icons/riskProfiling.svg" },
                { name: "Secure Architecture Standard", icon: "/images/icons/secureArchitecture.svg" },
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
                            <>Seize Opportunities with Strategic
                                <span className="text-primary "> IT Consulting Services Today</span>
                            </>
                        }
                        description="Align your technology with business goals through expert-led IT consulting services. We deliver customized and  future-ready solutions that drive innovation and growth."
                        buttonText="Book Free IT Consultation"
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
                            "20+ Years of Global IT Advisory Experience",
                            "Trusted by Enterprises Across 36+ Countries",
                            "ISO 27001 & CMMI Level 5 Certified",
                            "Client-Centric, Future-Focused, and Scalable Solutions",
                        ]}
                    />
                </div>
            </section>


            <section className="container mx-auto backdrop-blur-lg bg-white/10 py-4 offering-sec xl:my-[80px] relative overflow-visible" style={{ boxShadow: '0px 4px 14px 0px #0000000A' }}>

                <div className="relative z-10 mb-5">
                    <h2 className="2xl:text-center mt-8 px-3 2xl:p-0">Tailored IT Consulting Services for Scalable Business Success</h2>
                    <div
                        className={`${style.grid.base}  items-start mt-10 offerings-custom 2xl:px-16`}
                        style={{ gap: "0" }}
                    >
                        {offerings.map((offering, index) => {
                            const IconComponent = AndIcons[offering.iconName];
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
                                    ></FlexiCard>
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
                            <Icons.MicroConsulting className={"mb-4"} />
                            <h2 className="text-white">
                                What Sets Seasia Apart in IT Consulting Services?
                            </h2>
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
                                        const IconComponent = Icons[feature.iconName];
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
                                    )} border-t xl:border-0 xl:border-l border-white pl-0`}
                                >
                                    {features.map((feature, index) => {
                                        const IconComponent = Icons[feature.iconName];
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
                    title="Flexible IT Consulting Engagement Models Designed for Your Business"


                    items={needsData}
                />
            </section>


            <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
                <div className="container mx-auto">
                    <div
                        className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                            }`}
                    >
                        <div className={`${style.grid.span(5)} text-white   self-stretch`}>
                            <div className="sticky top-[200px]">
                                <h2>Industry-Specific IT Consulting Services That Deliver Result</h2>

                                <Link
                                    className="btn btn-lg mt-10 bg-white btn-outline text-[#2C2C2C]"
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
                    title="Client Stories & Case Studies"
                    linkText="Discover all client case studies"
                    linkHref="/case-studies"
                    caseStudies={caseStudiesData}
                />
            </section>

            <HomePortfolioSection />

            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
                <Process
                    title="Our Streamlined IT Consulting Process"
                    description="A streamlined approach to delivering dependable IT support services."
                    steps={stepsData}
                />
            </section>

            <AOSWrapper>
                <TechStackSection title='Cutting-Edge Tools & Frameworks Driving Innovation' techStackData={techStackItConsultingData} />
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
                <h2 className="text-center text-dark">Secure Your Competitive Edge with <span className="text-primary">Expert IT Consulting</span></h2>
                <p className="mt-5 mb-5 w-full 2xl:w-[60%] mx-auto text-center">
                    Partner with Seasia Infotech for comprehensive IT strategy consulting, advanced digital transformation services, and continuous IT advisory crafted to align technology with your strategic business objectives.
                </p>
                <div className="text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Connect With Us {" "}
                        <span className="text-primary">
                            <Icons.BtnArrow />
                        </span>
                    </Link>
                </div>
            </section>

        </main>
    );
}