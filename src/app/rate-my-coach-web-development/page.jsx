import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import Link from "next/link";
import Image from "next/image";
import Digitalcard from "../components/Digitalcard"
import PortfolioInnerBanner from "../components/HeroSection";
import FeatureList from "../components/FeatureList";
import FlexiCard from "../components/FlexiCard";
import ProvedChips from "../components/ProvedChips";
import ProvenResults from "../components/ProvenResults";
import TrustedExcellence from "../components/TrustedExcellence";
import Process from '../components/Process';
import FAQAccordion from "../components/FAQAccordion";
import CaseStudies from "../components/CaseStudies";
import EveryNeed from "../components/EveryNeed";
import * as styleHome from "../components/primitives/home";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import Corevalue from "../components/Corevalue";
import Feature from "../components/Feature";
import HeroSection from "../components/HeroSection";
import ProjectOverview from "../components/ui/ProjectOverview";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
// export const metadata = {
//     title: "Rate My Coach Web Development - Seasia",
//     description: "Seasia built RateMyCoach, an athlete-powered review platform enabling anonymous, credible coach ratings with secure, scalable, and transparent sports tech.",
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
    corevalue,

} from "../data/ratemycoach-data"


export default function ArtificialIntelligenceConsulting() {
    const techStackRateCoachData = [
        {
            category: "Frontend",
            items: [
                { name: "React Js", icon: "/images/icons/react-native.svg" },
                { name: "MUI", icon: "/images/icons/mui.svg" },
                { name: "Reactstrap", icon: "/images/icons/react-native.svg" },
            ],
        },
        {
            category: "Backend",
            items: [
                { name: "Laravel (PHP)", icon: "/images/icons/laravel.svg" },
            ],
        },
        {
            category: "Database",
            items: [
                { name: "MySQL", icon: "/images/icons/mySql.svg" },
            ],
        },
    ];
    return (
        <main>

            <HeroSection
                imageSrc="/images/rmc3-new.jpg"
                split
                imageBleed
                imageClass="object-cover object-left"
                title={`Elevating Coaching Through an <span class='text-primary'>Athlete-Powered</span> Review Platform`}
                paragraph="Give every player a trusted voice and every coach a crystal-clear roadmap to growth. RateMyCoach is a coach rating website that blends anonymous reviews, smart moderation, and duplicate-proof profiles to create a safer, more accountable sports culture one rating at a time!"
                buttonText="Start the Change"
                buttonLink="/contact"
                paddingY="2xl:py-7 py-16"
            />
            {/* <div className={style.spacer.base}></div> */}
            <section className="2xl:px-2 lg:px-4 px-6 xl:px-10">
                <ProjectOverview
                    bgImage=""
                    title="Overview"
                    paragraphs={[
                        "RateMyCoach is a community-driven web platform that lets athletes anonymously rate coaches and institutions. By turning candid, first-hand experiences into searchable insights, it introduces transparency and accountability into training environments and fosters safer, higher-quality coaching cultures. Rate your coach and witness how custom web development services can drive transformations across every industry!",

                    ]}
                    industryLabel="INDUSTRY"
                    industryName="SportsTech"
                    durationLabel="PROJECT DURATION"
                    durationValue={`6 Months 
                        `}
                    mainImage="/images/rate.png"
                />
            </section>

            <section className="bg-[url('/images/feature-bg.webp')] bg-no-repeat 2xl:py-20 lg:py-10 py-6 2xl:bg-cover bg-contain">
                <div className="2xl:py-20 lg:py-12 py-8 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Business Challenge</h2>
                    <Feature
                        title="Business Challenge"
                        linkText=""
                        linkHref=""
                        caseStudies={caseStudiesData}
                    />
                </div>
            </section>
            <section className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed 2xl:py-20 md:py-10 py-8">
                <div className="container mx-auto">
                    <div className=" backdrop-blur-lg shadow-2xl bg-black/10 px-3 2xl:p-20">
                        <h2 className="text-center text-white">
                            Seasia’s Solution
                        </h2>

                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(3)} text-white legacy-item`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Ran discovery workshops to translate the vision into user stories, privacy rules, and a sprint roadmap before getting started with review platform development.
                                        </>
                                    }
                                    icon={<Icons.Ran />}
                                />
                            </div>

                            <div className={`${style.grid.span(3)} text-white legacy-item`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Architected a React JS + Laravel micro-service stack with robust role-based access and moderation workflows, demonstrating exceptional Laravel web development services.
                                        </>
                                    }
                                    icon={<Icons.Architected />}
                                />
                            </div>

                            <div className={`${style.grid.span(3)} text-white legacy-item legacy-item-right`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Implemented intelligent duplicate detection logic that merges identical coach profiles across institutions. "
                                    }
                                    icon={<Icons.Implemented />}
                                />
                            </div>

                            <div className={`${style.grid.span(3)} text-white legacy-item`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Deployed CI/CD pipelines and auto-scaling infrastructure to facilitate quick releases and high uptime in this sports tech solution."
                                    }
                                    icon={<Icons.Deployed2 />}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <AOSWrapper>
                <TechStackSection title='Tech Stack We Leveraged for Rating Platform Development' techStackData={techStackRateCoachData} />
            </AOSWrapper>
            <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 2xl:px-3 lg:px-4 px-6">
                <div className="container mx-auto">
                    <div
                        className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                            }`}
                    >
                        <div className={`${style.grid.span(5)} text-white   self-stretch`}>
                            <h3 className="sticky top-[200px]">
                                Key Features Delivered Through Community Platform Development
                            </h3>
                        </div>
                        <div className={`${style.grid.span(7)} text-white `}>
                            <ProvedChips data={chipsData} />
                        </div>
                    </div>
                </div>
            </section>
            <section className="py-16 sm:py-25 px-3  2xl:px-0">
                <div className="container mx-auto items-center">
                    <h2 className="font-bold  text-center mb-4">
                        Tangible Impact of Custom SaaS Platform Development
                    </h2>
                    {/* <p className="text-center mb-8">The healthcare industry is at a tipping point, driven by patient expectations, digital-first care models, and rising security demands. </p> */}
                    <div className="">
                        <div className={`${style.corevalue.base}`}>
                            {corevalue.map((item, index) => (
                                <Corevalue isTwoCards={true} key={index} {...item} />
                            ))}
                        </div>
                    </div>
                </div>
            </section>
            <section className="bg-[url('/images/cta-bg.webp')] py-20 px-3 2xl:px-0">
                <h2 className="sm:text-center text-dark">Reimagining Coaching  </h2>
                <h2 className="sm:text-center ">Culture with this <span className="text-primary">Smart Digital Ecosystem</span> Review Platform</h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:w-[80%] mx-auto">
                    Seasia’s proactive, consultative mindset turned a raw idea into a secure, production-grade platform. By challenging assumptions around anonymity, data integrity, and duplicate handling early, the team delivered a product that athletes can trust, and the client can scale with confidence! Looking for a similar solution?
                </p>
                <div className="sm:text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Let’s Discuss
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
