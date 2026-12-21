import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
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

// export const metadata = {
//     title: "Microservices | Headless CMS Development Services - Seasia",
//     description: "Seasia offers Microservices and Headless CMS Development Services to build flexible, scalable, and future-ready digital experiences across platforms.",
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
} from "../data/microservices-headless-cms"
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";

// 27
export default function ArtificialIntelligenceConsulting() {
    const technologiesToolsData = [
        {
            category: "Headless CMS",
            items: [
                { name: "Contentful", icon: "/images/icons/contentful.svg" },
                { name: "Strapi", icon: "/images/icons/strapi.svg" },
                { name: "Sanity", icon: "/images/icons/sanity.svg" },
                { name: "Prismic", icon: "/images/icons/prismic.svg" },
                { name: "Storyblok", icon: "/images/icons/storyblok.svg" }
            ]
        },
        {
            category: "Microservices Frameworks",
            items: [
                { name: "", icon: "/images/icons/nodejs.svg" },
                { name: "Spring Boot", icon: "/images/icons/springboot.svg" },
                { name: ".NET Core", icon: "/images/icons/dotNet.svg" },
                { name: "Python", icon: "/images/icons/python.svg" },
                { name: "Java", icon: "/images/icons/java.svg" }
            ]
        },
        {
            category: "APIs",
            items: [
                { name: "", icon: "/images/icons/rest.svg" },
                { name: "GraphQL", icon: "/images/icons/graphQl.svg" },
                { name: "", icon: "/images/icons/grpc.svg" },
                { name: "Custom API Development", icon: "/images/icons/custom-api.svg" }
            ]
        },
        {
            category: "DevOps",
            items: [
                { name: "Docker", icon: "/images/icons/docker.svg" },
                { name: "Kubernetes", icon: "/images/icons/kubernetes.svg" },
                { name: "Jenkins", icon: "/images/icons/jenkins.svg" },
                { name: "GitHub Actions", icon: "/images/icons/githubAction.svg" }
            ]
        },
        {
            category: "Cloud",
            items: [
                { name: "", icon: "/images/icons/aws.svg" },
                { name: "Azure", icon: "/images/icons/azure.svg" },
                { name: "Google Cloud", icon: "/images/icons/googleCloud.svg" }
            ]
        },
        {
            category: "Database",
            items: [
                { name: "MongoDB", icon: "/images/icons/mongodb.svg" },
                { name: "PostgreSQL", icon: "/images/icons/postgresql.svg" },
                { name: "Firebase", icon: "/images/icons/firebase.svg" },
                { name: "Redis", icon: "/images/icons/redis.svg" }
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
                            <>Future-Ready <br />
                                <span className="text-primary "> Microservices & Headless CMS Development </span>
                                Services
                            </>
                        }
                        description="Seasia Infotech delivers scalable, flexible, and future-ready architectures that combine microservices and headless CMS to power high-performance digital solutions."
                        buttonText="Free Architecture Consult"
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
                            "20+ Years in Digital Engineering",
                            "Trusted by GoodFirms & Clutch",
                            "ISO 27001 & CMMI Level 5",
                        ]}
                    />
                </div>
            </section>


            <section className="container mx-auto backdrop-blur-lg bg-white/10 py-4 offering-sec my-[80px] relative overflow-visible" style={{ boxShadow: '0px 4px 14px 0px #0000000A' }}>

                <div className="relative z-10">
                    <h2 className="2xl:text-center mt-8 px-3 2xl:p-0">Microservices & Headless CMS Services We Offer</h2>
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
                </div>
            </section>
            <div className="text-center mt-0 mb-[60px]">
                <Link href="/contact" className="btn bg-white  btn-outline">
                    Let’s Discuss Your Architecture{" "}
                    <span className="text-primary">
                        <Icons.BtnArrow />
                    </span>
                </Link>
            </div>



            <section className="bg-[url('/images/microservices.webp')] bg-no-repeat bg-cover bg-fixed py-16">
                <div className="container mx-auto p-3 2xl:p-0">
                    <div className={`${style.grid.base}  items-center `}>
                        <div className={`${style.grid.span(4)} `}>
                            <Icons.Micro className={"mb-4"} />
                            <h2 className="text-white">
                                Why Choose Seasia for Microservices & Headless CMS?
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


            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
                <EveryNeed
                    title="Engagement Models Available"

                    items={needsData}
                />
                <div className=" text-center mt-2 sm:mt-20">
                    <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                        Book a Free Discovery Call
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
                            <h2 className="sticky top-[200px]">
                                High-Impact, Industry-Specific Solutions
                            </h2>
                        </div>
                        <div className={`${style.grid.span(7)} text-white `}>
                            <ProvedChips data={chipsData} />
                        </div>
                    </div>
                </div>
            </section>


            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
                <div className="container mx-auto">
                    <h2>Client Stories & Case Studies</h2>

                    <div className=" grid grid-cols-2 mt-4">
                        <p>
                            See how enterprises cut deployment times by 60%, achieved 99.99% uptime, and boosted conversions with headless CMS with microservices.
                        </p>
                        <div className=" text-end">
                            <Link className="btn btn-lg bg-white  btn-outline  " href={"/case-study"}>
                                {" "}
                                View Case Studies
                                <Icons.BtnArrowBlue className={"ms-2"} />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <HomePortfolioSection />

            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
                <Process
                    title="Our Development Process"
                    steps={stepsData}
                />
            </section>

            <section className="py-16 px-3  2xl:px-0">
                <div className="container mx-auto flex flex-col md:flex-row md:items-center">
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
                <TechStackSection title='Technologies & Tools We Leverage' techStackData={technologiesToolsData} />
            </AOSWrapper>

            <section className="bg-[url('/images/bg-white.webp')] bg-no-repeat bg-cover bg-fixed py-16 px-3 2xl:px-0">
                <h2 className="text-center text-dark">Need Help Choosing Your<span className="text-primary ms-2">Tech Stack?</span></h2>
                <div className="text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Request Free Advisory{" "}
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
                    <h2 className="text-center">Frequently asked questions</h2>
                    <FAQAccordion faqs={faqs} accordionName="my-accordion-3" />
                </div>
            </section>

            <section className="bg-[url('/images/bg-white.webp')] bg-no-repeat bg-cover bg-fixed py-16 px-3 2xl:px-0">
                <h2 className="text-center text-dark">Ready to Build a Scalable Architecture with<br></br> <span className="text-primary">Microservices & Headless CMS?</span></h2>
                <p className="mt-5 mb-5 w-full 2xl:w-[60%] mx-auto text-center">
                    From architecture planning to continuous optimization, Seasia turns complex requirements into high-performance digital experiences.
                </p>
                <div className="text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Talk to an Architect{" "}
                        <span className="text-primary">
                            <Icons.BtnArrow />
                        </span>
                    </Link>
                </div>
            </section>

        </main>
    );
}