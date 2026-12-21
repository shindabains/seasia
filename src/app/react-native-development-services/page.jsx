import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import * as Icon from "../components/customicon";
import Link from "next/link";
import Image from "next/image";
import WhatTheySay from "../components/WhatTheySay";
import InnerBanner from "../components/InnerBanner";
import FeatureList from "../components/FeatureList";
import FlexiCard from "../components/FlexiCard";
import ProvedChips from "../components/ProvedChips";
import TrustedExcellence from "../components/TrustedExcellence";
import Process from '../components/Process';
import FAQAccordion from "../components/FAQAccordion";
import EveryNeed from "../components/EveryNeed";
import InsightsResources from "../components/InsightsResources";
import ProvenResults from "../components/ProvenResults";
import HomePortfolioSection from "../components/HomePortfolioSection";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
import {
    chipsData,
    stepsData,
    features,
    features2,
    offerings,
    faqs,
    caseStudiesData,
    needsData,
} from "../data/react-data"

//59
// export const metadata = {
//     title: "AI Threat Detection | AI Cybersecurity Solutions - Seasia",
//     description: "Seasia delivers AI Cybersecurity Solutions with AI Threat Detection to identify complex attacks using ML, deep learning, and automation.",
// };


export default function ArtificialIntelligenceConsulting() {
    const reactNativeDevelopment = [
        {
            "category": "Frameworks & Languages",
            "items": [
                { "name": "React Native", "icon": "/images/icons/react-native.svg" },
                { "name": "JavaScript", "icon": "/images/icons/javaScript.svg" },
                { "name": "TypeScript", "icon": "/images/icons/typescript.svg" },
                { "name": "Redux", "icon": "/images/icons/redux.svg" }
            ]
        },
        {
            "category": "Backend",
            "items": [
                { "name": "", "icon": "/images/icons/nodejs.svg" },
                { "name": "Python", "icon": "/images/icons/python.svg" },
                { "name": ".NET", "icon": "/images/icons/dotNet.svg" },
                { "name": "Java", "icon": "/images/icons/java.svg" }
            ]
        },
        {
            "category": "Databases",
            "items": [
                { "name": "Firebase", "icon": "/images/icons/firebase.svg" },
                { "name": "MongoDB", "icon": "/images/icons/mongodb.svg" },
                { "name": "MySQL", "icon": "/images/icons/mySql.svg" },
                { "name": "PostgreSQL", "icon": "/images/icons/postgresql.svg" }
            ]
        },
        {
            "category": "DevOps & Deployment",
            "items": [
                { "name": "GitHub Actions", "icon": "/images/icons/gitHub-action.svg" },
                { "name": "Jenkins", "icon": "/images/icons/jenkins.svg" },
                { "name": "Docker", "icon": "/images/icons/docker.svg" },
                { "name": "Kubernetes", "icon": "/images/icons/kubernetes.svg" }
            ]
        },
        {
            "category": "Analytics & Monitoring",
            "items": [
                { "name": "Firebase Analytics", "icon": "/images/icons/firebase-analytic.svg" },
                { "name": "Sentry", "icon": "/images/icons/sentry.svg" },
                { "name": "Mixpanel", "icon": "/images/icons/mixpanel.svg" }
            ]
        },
        {
            "category": "Integrations",
            "items": [
                { "name": "", "icon": "/images/icons/stripe.svg" },
                { "name": "PayPal", "icon": "/images/icons/paypal.svg" },
                { "name": "Google Maps", "icon": "/images/icons/google-maps.svg" },
                { "name": "", "icon": "/images/icons/aws.svg" },
                { "name": "ARKit", "icon": "/images/icons/arkit.svg" },
                { "name": "OpenAI APIs", "icon": "/images/icons/openAi.svg" }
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
                            <>
                                Build Smarter Apps <br />with
                                <span className="text-primary"> React Native Development Services</span>
                            </>
                        }
                        description="With Seasia’s expert React Native Development Services, you get fast, reliable, and secure cross-platform apps that feel native on both iOS and Android delivered on time and within budget. Our React Native specialists build scalable, high-performance mobile solutions that are future ready from startups to enterprises."
                        buttonText="Build with React Native Now"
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
                            "100+ Apps Delivered Successfully",
                            "Awarded Top React Native Company",
                            "ISO 27001 & CMMI Level 5 Certified Processes",

                        ]}
                    />
                </div>
            </section>


            <section className="container mx-auto backdrop-blur-lg bg-white/10 py-4 offering-sec my-[80px] relative overflow-visible" style={{ boxShadow: '0px 4px 14px 0px #0000000A' }}>

                <div className="relative z-10">
                    <h2 className="sm:text-center mt-8 px-3 2xl:p-0">React Native Development Services</h2>
                    <p className="sm:text-center ">Seasia Infotech delivers end-to-end React Native Development Services to build scalable, high-performance mobile apps for iOS and Android.</p>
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
                                    />
                                </div>
                            );
                        })}
                    </div>

                </div>

            </section>
            <div className="text-center mt-2 mb-[80px]">
                <Link href="/contact" className="btn bg-white  btn-outline">
                    Talk to Our Experts
                    <span className="text-primary">
                        <Icons.BtnArrow />
                    </span>
                </Link>
            </div>


            <section className="bg-[url('/images/nodejs-bg.webp')] bg-no-repeat bg-cover bg-fixed py-16">
                <div className="container mx-auto p-3 2xl:p-0">
                    <div className={`${style.grid.base}  items-center `}>
                        <div className={`${style.grid.span(4)} `}>
                            <Icons.Nodejs className={"mb-4"} />
                            <h2 className="text-white">
                                Why Partner <br /> with  Seasia for <br />React Native Development?
                            </h2>
                            {/* <p className="text-white">Clients consider us the best Node.js development company in the USA because we deliver tangible, high-impact results.</p> */}
                        </div>
                        <div className={`${style.grid.span(1)} `} />
                        <div
                            className={`${style.grid.span(
                                7
                            )} backdrop-blur-[35px] bg-[#0F193382] shadow-2xl bg-blue/10 p-0 2xl:p-12`}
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



            <section className="bg-[url('/images/engagement-bg.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
                <EveryNeed
                    title="Flexible Engagement Models"

                    items={needsData}
                />
                <div className="text-center  mt-16">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Choose Your Model
                        <span className="text-primary">
                            <Icons.BtnArrow />
                        </span>
                    </Link>
                </div>
            </section>



            <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
                <div className="container mx-auto">
                    <div
                        className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                            }`}
                    >
                        <div className={`${style.grid.span(5)} text-white   self-stretch`}>
                            <div className="sticky top-[200px] ">
                                <h2 className="mb-5">
                                    Industry-Focused React Native Mobile App Development
                                </h2>

                                <Link href="/industries" className="btn bg-white text-black btn-outline">
                                    Explore more

                                    <span className="text-primary">
                                        <Icons.BtnArrow />
                                    </span>
                                </Link>
                                {/* <p >We deliver specialized Node.js solutions across key industries:</p> */}
                            </div>
                        </div>
                        <div className={`${style.grid.span(7)} text-white sm:ml-40`}>
                            <ProvedChips data={chipsData} />
                        </div>
                    </div>
                </div>
            </section>


            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover bg-fixed py-20">
                <ProvenResults
                    title="Client Success Stories"
                    linkText="View More"
                    linkHref="/case-studies"
                    caseStudies={caseStudiesData}
                />
            </section>

            <HomePortfolioSection />

            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
                <Process
                    title="Our React Native App Development Process"

                    steps={stepsData}
                />
            </section>

            <AOSWrapper>
                <TechStackSection title='Technologies & Tools We Work With' techStackData={reactNativeDevelopment} />
            </AOSWrapper>

            <section className="bg-[url('/images/bg-white.webp')] bg-no-repeat bg-cover bg-fixed py-16 px-3 2xl:px-0">
                <h2 className="text-center text-dark">Need Guidance on Choosing The<span className="text-primary mx-2">Right React <br /> Native Tech tack?</span></h2>
                <div className="text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Request a Technical Advisory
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
                <h2 className="sm:text-center text-dark">Bring Your React Native<span className="text-primary ms-2"> App Idea to Life</span></h2>
                <p className="sm:text-center mx-auto max-w-7xl">Turn your vision into a high-performance mobile app with Seasia Infotech. Our React Native development expertise ensures faster time-to-market, cost-efficient delivery, and seamless experiences across iOS and Android. Let’s create an app that users love and scales with your business.</p>
                <div className="text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Contact Our Experts
                        <span className="text-primary">
                            <Icons.BtnArrow />
                        </span>
                    </Link>
                </div>
            </section>

        </main>
    );
}