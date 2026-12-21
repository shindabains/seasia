import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import * as SoftIcons from "../software-development-services/softIcons"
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
//     title: "Software Development Services – Seasia Infotech",
//     description: "Seasia Infotech offers expertise in custom software development services and providing businesses worldwide with tailored software solutions.",
// };

import {
    chipsData,
    stepsData,
    features,
    features2,
    offerings,
    keyHighlight,
    faqs,
    needsData,
    caseStudiesData,
} from "../data/software-development-services"

// 27
export default function ArtificialIntelligenceConsulting() {
    const techStackSoftwareData = [
        {
            "category": "Programming Languages",
            "items": [
                { "name": "Java", "icon": "/images/icons/java.svg" },
                { "name": "Python", "icon": "/images/icons/python.svg" },
                { "name": "C#", "icon": "/images/icons/cHash.svg" },
                { "name": "JavaScript", "icon": "/images/icons/javaScript.svg" },
                { "name": "", "icon": "/images/icons/go.svg" },
                { "name": "", "icon": "/images/icons/php.svg" }
            ]
        },
        {
            "category": "Frameworks",
            "items": [
                { "name": "", "icon": "/images/icons/dotNet.svg" },
                { "name": "Spring Boot", "icon": "/images/icons/springboot.svg" },
                { "name": "Angular", "icon": "/images/icons/angular17.svg" },
                { "name": "React", "icon": "/images/icons/react-native.svg" },
                { "name": "Vue.js", "icon": "/images/icons/vueJs.svg" },
                { "name": "", "icon": "/images/icons/nodejs.svg" }
            ]
        },
        {
            "category": "Databases",
            "items": [
                { "name": "MySQL", "icon": "/images/icons/mySql.svg" },
                { "name": "PostgreSQL", "icon": "/images/icons/postgresql.svg" },
                { "name": "MongoDB", "icon": "/images/icons/mongodb.svg" },
                { "name": "Redis", "icon": "/images/icons/redis.svg" },
                { "name": "", "icon": "/images/icons/oracle.svg" }
            ]
        },
        {
            "category": "Cloud Platforms",
            "items": [
                { "name": "", "icon": "/images/icons/aws.svg" },
                { "name": "Azure", "icon": "/images/icons/azure.svg" },
                { "name": "Google Cloud", "icon": "/images/icons/googleCloud.svg" },
                { "name": "DigitalOcean", "icon": "/images/icons/digitalocean.svg" }
            ]
        },
        {
            "category": "DevOps Tools",
            "items": [
                { "name": "Docker", "icon": "/images/icons/docker.svg" },
                { "name": "Kubernetes", "icon": "/images/icons/kubernetes.svg" },
                { "name": "Jenkins", "icon": "/images/icons/jenkins.svg" },
                { "name": "GitHub Actions", "icon": "/images/icons/githubAction.svg" }
            ]
        },
        {
            "category": "APIs & Integrations",
            "items": [
                { "name": "", "icon": "/images/icons/rest.svg" },
                { "name": "GraphQL", "icon": "/images/icons/graphQl.svg" },
                { "name": "SOAP", "icon": "/images/icons/soap.svg" },
                { "name": "Payment APIs", "icon": "/images/icons/paymentApis.svg" },
                { "name": "AI APIs", "icon": "/images/icons/aiapi.svg" }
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
                            <>Software Development<br /> Services That<br></br>
                                <span className="text-primary"> Transform Ideas into Growth-</span><br></br>
                                Oriented Digital Solutions
                            </>
                        }
                        description="Seasia Infotech specializes in high-performance, future-ready software development services, including custom enterprise platforms, SaaS products, and cloud-based applications."
                        buttonText="Request Software Consultation"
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
                            "1000+ Software Projects Delivered",
                            "Top-Rated on Clutch & GoodFirms",
                            "ISO 27001",
                            "CMMI Level 5 Certified",
                        ]}
                    />
                </div>
            </section>


            <section className="container mx-auto backdrop-blur-lg bg-white/10 py-4 offering-sec my-[80px] relative overflow-visible" style={{ boxShadow: '0px 4px 14px 0px #0000000A' }}>

                <div className="relative z-10 mb-5">
                    <h2 className="2xl:text-center mt-8 px-3 2xl:p-0">Software Development Services We Provide</h2>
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
                    <div className=" text-center mt-2 sm:mt-20">
                        <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                            Let’s Discuss
                            <Icons.BtnArrowBlue className={"ms-2"} />
                        </Link>
                    </div>
                </div>
            </section>


            <section className="bg-[url('/images/microservices.webp')] bg-no-repeat bg-cover bg-fixed py-16">
                <div className="container mx-auto p-3 2xl:p-0">
                    <div className={`${style.grid.base}  items-center `}>
                        <div className={`${style.grid.span(4)} `}>
                            <Icons.Micro className={"mb-4"} />
                            <h2 className="text-white">
                                Why Choose Seasia Infotech for Software Development?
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
                                    )} border-l border-white pl-0`}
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
                    title="Flexible Engagement Models"

                    items={needsData}
                />
                <div className=" text-center mt-2 sm:mt-20">
                    <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                        Book a Project Model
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
                                    Industry-Specific Software Solutions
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
                    title="Client Stories & Case Studies"
                    linkText="View Case Studies"
                    linkHref="/case-studies"
                    caseStudies={caseStudiesData}
                />
            </section>

            <HomePortfolioSection />

            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
                <Process
                    title="Our Software Development Process"
                    steps={stepsData}
                />
            </section>


            <AOSWrapper>
                <TechStackSection title='Technologies & Tools We Leverage' techStackData={techStackSoftwareData} />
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
                <h2 className="text-center text-dark">Ready to Build Scalable <span className="text-primary">Software Solutions?</span></h2>
                <p className="mt-5 mb-5 w-full 2xl:w-[60%] mx-auto text-center font-regular">Seasia Infotech, a trusted software development company, builds high-performance digital products through custom software development and sustainability insights for fleet operators and logistics that delivers measurable business impact.</p>
                <div className="text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Talk to Our Software Experts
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