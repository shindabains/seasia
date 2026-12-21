import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import * as SolarIcons from "./solarIcons";
import Link from "next/link";
import Image from "next/image";
import FeatureList from "../components/FeatureList";
import FlexiCard from "../components/FlexiCard";
import ProvedChips from "../components/ProvedChips";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import Feature from "../components/Feature";
import HeroSection from "../components/HeroSection";
import Bulletsection from "../components/Bulletsection";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
// export const metadata = {
//     title: "GIS Mapping & Data Management For Gas Pipelines - Seasia",
//     description: "An interactive GIS mapping platform using big data analytics to provide geo-spatial data, pipeline info, service zones, and more for enhanced user insights.",
// };

import {
    chipsData,
    caseStudiesData,


} from "../data/ai-quiz-app-development";
import ProjectOverview from "../components/ui/ProjectOverview";

export default function QuizApp() {
    const techStackData = [
    {
        category: "Backend",
        items: [
        { name: "Node.js", icon: "/images/icons/nodejs.svg" },
        { name: "Express.js", icon: "/images/icons/express.svg" },
        { name: "TypeScript", icon: "/images/icons/typescript.svg" },
        ],
    },
    {
        category: "Database",
        items: [
        { name: "MongoDB", icon: "/images/icons/mongodb.svg" },
        { name: "Mongoose", icon: "/images/icons/mongoose.svg" },
        ],
    },
    {
        category: "Security",
        items: [
        { name: "JWT", icon: "/images/icons/jwt.svg" },
        { name: "bcryptjs", icon: "/images/icons/bcryptjs.svg" },
        { name: "Helmet", icon: "/images/icons/helmetjs.svg" },
        { name: "CORS", icon: "/images/icons/cors.svg" },
        ],
    },
    {
        category: "AI",
        items: [
        { name: "Google Generative AI SDK", icon: "/images/icons/gemini.svg" },
        { name: "Gemini 1.5 Flash", icon: "/images/icons/gemini.svg" },
        { name: "Gemini 1.5 Pro", icon: "/images/icons/gemini.svg" },
        ],
    },
    {
        category: "Translation",
        items: [
        { name: "Google Translate Engine", icon: "/images/icons/google-translate.svg" },
        ],
    },
    {
        category: "Mobile Development",
        items: [
        { name: "React Native", icon: "/images/icons/react-native.svg" },
        { name: "Expo", icon: "/images/icons/expo.svg" },
        { name: "TypeScript", icon: "/images/icons/typescript.svg" },
        ],
    },
    {
        category: "Navigation",
        items: [
        { name: "React Navigation", icon: "/images/icons/react-navigation.svg" },
        ],
    },
    {
        category: "State Management & Theme",
        items: [
        { name: "React Context", icon: "/images/icons/react-native.svg" },
        ],
    },
    {
        category: "Media & Email",
        items: [
        { name: "Multer", icon: "/images/icons/multer.svg" },
        { name: "Nodemailer", icon: "/images/icons/email.svg" },
        ],
    },
    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/casestudies/quizapp-banner1.png"
                title={`AI-Powered Quiz App Development for Gamified Learning & Engagement`}
                paragraph="We developed a feature-rich quiz app platform for iOS and Android, combining gamification, multilingual content, AI-powered assistance, and adaptive difficulty progression in a single mobile experience. Built with a scalable RESTful API architecture, the platform supports content generation across 15+ knowledge categories."
                buttonText="Build Your Quiz App"
                buttonLink="/contact"
                paddingY="2xl:py-7 py-16"
                blurEffect=""
            />
            {/* <div className={style.spacer.base}></div> */}
            <style>{`
              .quizapp-overview img,
              .quizapp-overview img[class*="object-contain"] {
                object-fit: cover !important;
                object-position: top center !important;
                padding-left: 0 !important;
                padding-right: 0 !important;
              }
              .quizapp-overview img.Ai-learn-overviewimg {
                height: calc(100% - 136px) !important;
                bottom: auto !important;
                width: 100% !important;
                object-fit: cover !important;
                object-position: top center !important;
              }
              .quizapp-overview .p-5 {
                padding-top: 0;
              }
              .quizapp-challenges .provenresultcard.card {
                min-width: 340px;
                width: 340px;
              }
              @media (min-width: 768px) {
                .quizapp-challenges .provenresultcard.card {
                  min-width: 400px;
                  width: 400px;
                }
              }
              @media (min-width: 1024px) {
                .quizapp-challenges .provenresultcard.card {
                  min-width: 420px;
                  width: 420px;
                }
              }
              @media (min-width: 1280px) {
                .quizapp-challenges .provenresultcard.card {
                  min-width: 440px;
                  width: 440px;
                }
              }
              @media (min-width: 1536px) {
                .quizapp-challenges .provenresultcard.card {
                  min-width: 480px;
                  width: 480px;
                }
              }
            `}</style>
            <section className="quizapp-overview px-2 xl:px-10">
                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Overview"
                    paragraphs={[
                      "The project involved the development of a cross-platform mobile quiz experience designed to make knowledge testing more interactive and rewarding.",
                      "The application combines traditional quiz mechanics with gamification elements such as lives, coins, streaks, rewards, lifelines, difficulty progression, and category completion. It also uses AI to assist users during gameplay and to support question-bank expansion.",
                      "The platform was designed to serve both casual guest users and registered players while maintaining a scalable backend for content, analytics, user progression, and multilingual delivery.",
                    ]}
                    industryLabel="INDUSTRY"
                    industryName="EdTech/E-Learning"
                    durationLabel="PROJECT DURATION"
                    durationValue={`4 Month`}
                    mainImage="/images/casestudies/quizapp-img2.png"
                    imgClass="bg-[#1a1a1a] object-cover object-top"
                />

            </section>


            <section className="quizapp-challenges bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Project Scope & Business Challenges</h2>
 <p className="text-center mt-2 max-w-6xl mx-auto font-semibold">The project required more than conventional mobile quiz app development. The platform needed to support complex gameplay logic while keeping the experience fast, intuitive, and scalable. </p>

                    <Feature
                        title="Business Challenge"
                        linkText=""
                        linkHref=""
                        caseStudies={caseStudiesData}
                    />
                </div>
            </section>

            <section className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
                <div className="container mx-auto">
                    <div className=" backdrop-blur-lg shadow-2xl bg-black/10 px-3 2xl:p-20">
                        <h2 className="text-center text-white">
                           Solution Offered by Seasia
                        </h2>
                        <p className="text-center text-white  sm:mx-auto">Seasia delivered an end-to-end quiz app development solution covering mobile experience, backend architecture, AI assistance, multilingual content, user progression, and administrative controls.</p>
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Dual-Tier User Access"}
                                    description={
                                        <>
                                            The platform supports both guest and registered users. Guest users are identified through device-bound IDs and operate through a category-based heart system, while registered users gain access to a broader progression model involving coins, streaks, rewards, and persistent performance tracking.
                                        </>
                                    }
                                    icon={<SolarIcons.QuizIcon7 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"AI-Powered Quiz Assistance"}
                                    description={
                                        <>
                                            Google Gemini 1.5 Flash and Pro were integrated to provide contextual hints during gameplay. Static fallback hints were also implemented so users can continue receiving assistance if the AI service is unavailable.
                                        </>
                                    }
                                    icon={<SolarIcons.QuizIcon8 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                            <FlexiCard
                                    title={"Multilingual Content Delivery"}
                                    description={
                                        <>
                                            The application uses dynamic translation with MongoDB-based caching. Once translated, content can be reused instead of sending repeated translation requests, improving efficiency and reducing unnecessary processing.
                                        </>
                                    }
                                    icon={<SolarIcons.QuizIcon10 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item  border-[#434343]`}>
                            <FlexiCard
                                    title={"Gamified Learning Mechanics"}
                                    description={
                                        <>
                                            Seasia implemented a complete progression system including hearts and refill limits, coins, daily usage controls, player streaks, speed-based rewards, penalties, star ratings, and difficulty progression.
                                        </>
                                    }
                                    icon={<SolarIcons.QuizIcon11 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item  border-[#434343]`}>
                            <FlexiCard
                                    title={"Cross-Platform Mobile Experience"}
                                    description={
                                        <>
                                            The mobile application was developed using React Native, Expo, and TypeScript, providing a consistent experience across iOS and Android. The interface includes navigation flows, gesture support, theming, notifications, and internationalization.
                                        </>
                                    }
                                    icon={<SolarIcons.QuizIcon12 />}
                                />
                            </div>
                             <div className={`${style.grid.span(4)} text-white legacy-item  border-[#434343]`}>
                             <FlexiCard
                                    title={"Admin & Content Management"}
                                    description={
                                        <>
                                            Administrative tools allow teams to create and manage categories, add or update questions, perform bulk uploads, archive outdated content, seed question datasets, and manage the growing quiz library efficiently.
                                        </>
                                    }
                                    icon={<SolarIcons.QuizIcon13 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} hidden xl:block`}></div>
                          
                            <div className="hidden"></div>
                        </div>
                    </div>
                </div>
            </section>

            <AOSWrapper>
                <TechStackSection
                    title="Our Tech Stack"
                    titleDescription="The platform was built with a scalable, secure, and integration-ready technology stack covering backend services, data management, AI assistance, multilingual delivery, and cross-platform mobile development."
                    techStackData={techStackData}
                    fiveColumnExpanded
                    remainingInOneRow
                    expandLabel="View More"
                    collapseLabel="View Less"
                />
            </AOSWrapper>
            <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/section-bg.png')] bg-no-repeat bg-cover bg-fixed py-20 px-3">
                <div className="container mx-auto">
                    <div
                        className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                            }`}
                    >
                        <div className={`${style.grid.span(5)} text-white   self-stretch`}>
                            <div className="sticky top-[200px] max-w-[80%]">
                                <h2 className="">
                                Outcomes & Features Delivered 
                            </h2>
                            <p>
                             Through this AI quiz app development engagement, Seasia delivered a flexible platform that combines educational assessment with mobile gaming mechanics.
                            </p>
                            </div>
                            
                        </div>
                        <div className={`${style.grid.span(7)} text-white `}>
                            <ProvedChips data={chipsData} />
                        </div>
                    </div>
                </div>
            </section>
           
            <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-3 2xl:px-0">
                <h2 className="sm:text-center sm:max-w-[90%] sm:mx-auto">Planning an AI-Powered Quiz or <span className="text-primary"> Gamified Learning Platform </span> ?</h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[50%]  mx-auto">
                Whether you are building a knowledge-testing application, employee assessment tool, educational game, or multilingual learning experience, Seasia can help you create a scalable product around your content, engagement model, and target audience.
                </p>
               

                <div className="sm:text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Discuss Your Quiz App Idea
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
