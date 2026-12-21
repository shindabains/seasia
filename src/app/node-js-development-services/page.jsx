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
import {
    chipsData,
    stepsData,
    features,
    features2,
    offerings,
    faqs,
    caseStudiesData,
    needsData,
} from "../data/nodejs-data"
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
//57
// export const metadata = {
//     title: "Node JS Development Company - Seasia Infotech",
//     description: "Partner with a Node JS web development company to build scalable web apps. Hire skilled Node.js developers today to bring your project to life.",
// };


export default function ArtificialIntelligenceConsulting() {
    const nodeDevelopmentData = [
        {
            "category": "Frameworks & Runtimes",
            "items": [
                { "name": "", "icon": "/images/icons/expressjs.svg" },
                { "name": "NestJS", "icon": "/images/icons/nestjs.svg" },
                { "name": "Fastify", "icon": "/images/icons/fastify.svg" },
                { "name": "Koa.js", "icon": "/images/icons/koa.svg" }
            ]
        },
        {
            "category": "Databases",
            "items": [
                { "name": "MongoDB", "icon": "/images/icons/mongodb.svg" },
                { "name": "PostgreSQL", "icon": "/images/icons/postgresql.svg" },
                { "name": "MySQL", "icon": "/images/icons/mySql.svg" },
                { "name": "Redis", "icon": "/images/icons/redis.svg" },
                { "name": "DynamoDB", "icon": "/images/icons/dynamoDB.svg" }
            ]
        },
        {
            "category": "Cloud & DevOps",
            "items": [
                { "name": "", "icon": "/images/icons/aws.svg" },
                { "name": "Azure", "icon": "/images/icons/azure.svg" },
                { "name": "Google Cloud", "icon": "/images/icons/googleCloud.svg" },
                { "name": "Docker", "icon": "/images/icons/docker.svg" },
                { "name": "Kubernetes", "icon": "/images/icons/kubernetes.svg" },
                { "name": "Terraform", "icon": "/images/icons/terraform.svg" }
            ]
        },
        {
            "category": "APIs & Integrations",
            "items": [
                { "name": "", "icon": "/images/icons/rest.svg" },
                { "name": "GraphQL", "icon": "/images/icons/graphQl.svg" },
                { "name": "gRPC", "icon": "/images/icons/grpc.svg" },
                { "name": "WebSockets", "icon": "/images/icons/websockets.svg" },
                { "name": "", "icon": "/images/icons/stripe.svg" },
                { "name": "", "icon": "/images/icons/twilio.svg" }
            ]
        },
        {
            "category": "Custom Add-ons",
            "items": [
                { "name": "", "icon": "/images/icons/nodePlugin.svg" }
            ]
        }
    ]

    return (
        <main>

            <section className={style.bannerBack.base}>
                <div className="container mx-auto h-full flex items-center">
                    <InnerBanner
                        highlight=""
                        title={
                            <>
                                High-Performance
                                <span className="text-primary"> Node.js Development Services for Scalable</span> , Real-Time Applications
                            </>
                        }
                        description="Utilize our skilled Node.js Development Services to achieve unmatched speed and scalability. We create data-intensive, lightning-fast solutions for the contemporary web. Our primary goal is to provide reliable and secure Node.js web application development that fuels company expansion."
                        buttonText="Discuss Your Project Vision"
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
                            "200+ Node.js Projects Delivered",
                            "Top-Rated on GoodFirms & Clutch",
                            "ISO 27001 | CMMI Level 5 | AWS Partner",

                        ]}
                    />
                </div>
            </section>


            <section className="container mx-auto backdrop-blur-lg bg-white/10 py-4 offering-sec my-[80px] relative overflow-visible" style={{ boxShadow: '0px 4px 14px 0px #0000000A' }}>

                <div className="relative z-10">
                    <h2 className="sm:text-center mt-8 px-3 2xl:p-0">Node.js Development Services We Offer</h2>
                    <p className="sm:text-center ">We provide a wide selection of Node.js services to address every stage of the development of your application.</p>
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
                    Discuss Node.js Project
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
                                Why Choose Seasia Infotech for Node.js Development?
                            </h2>
                            <p className="text-white">Clients consider us the best Node.js development company in the USA because we deliver tangible, high-impact results.</p>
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
                    title="Choose the Right Database Engagement Model"

                    items={needsData}
                />
                {/* <div className="text-center  mt-16">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Book a Security Consultation
                        <span className="text-primary">
                            <Icons.BtnArrow />
                        </span>
                    </Link>
                </div> */}
            </section>



            <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
                <div className="container mx-auto">
                    <div
                        className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                            }`}
                    >
                        <div className={`${style.grid.span(5)} text-white   self-stretch`}>
                            <div className="sticky top-[200px] ">
                                <h2 >
                                    Industry-Specific Node.js Solutions
                                </h2>
                                <p className="mb-5" >We deliver specialized Node.js solutions across key industries:</p>

                                <Link href="/industries" className="btn bg-white text-black btn-outline">
                                    Explore more

                                    <span className="text-primary">
                                        <Icons.BtnArrow />
                                    </span>
                                </Link>
                            </div>
                        </div>
                        <div className={`${style.grid.span(7)} text-white sm:ml-40`}>
                            <ProvedChips data={chipsData} />
                        </div>
                    </div>
                </div>
            </section>


            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
                <div className="container mx-auto flex justify-between">
                    <div>
                        <h2>Client Success Stories</h2>
                        <p className="max-w-4xl">
                            Discover how our scalable Node.js web application development for enterprises has helped clients increase performance by over 60%, reduce server costs, and launch new features in record time. Our case studies showcase our commitment to delivering excellence.
                        </p>
                    </div>
                    <div className=" text-end">
                        <Link className="btn btn-lg bg-white  btn-outline  " href={"/case-study"}>
                            {" "}
                            View More
                            <Icons.BtnArrowBlue className={"ms-2"} />
                        </Link>
                    </div>


                </div>
            </section>
            <HomePortfolioSection />
            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
                <Process
                    title="Our Node.js Development Process"
                    subtitle="Our transparent, five-phase process ensures high-quality results on a predictable schedule."
                    steps={stepsData}
                />
            </section>


            <AOSWrapper>
                <TechStackSection title='Technologies & Tools We Work With' titleDescription="We use a modern, powerful tech stack to build best-in-class Node.js applications" techStackData={nodeDevelopmentData} />
            </AOSWrapper>

            {/* <section className="bg-[url('/images/bg-white.webp')] bg-no-repeat bg-cover bg-fixed py-16 px-3 2xl:px-0">
                <h2 className="text-center text-dark">Need Help Choosing the Right<span className="text-primary mx-2">AI Security</span>Stack?</h2>
                <div className="text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Talk to an Expert   {" "}
                        <span className="text-primary">
                            <Icons.BtnArrow />
                        </span>
                    </Link>
                </div>
            </section> */}
            <section className="cotainer mx-auto ">
                <WhatTheySay />
            </section>
            <section className="container mx-auto ">
                <InsightsResources />
            </section>
            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover   py-20 px-3 2xl:px-0">
                <div className="container mx-auto">
                    <h2 className="text-center">Frequently asked questions</h2>
                    {/* <p className="mt-3 mb-6 sm:text-center sm:max-w-4xl sm:mx-auto">
                        Absolutely. Its scalability, non-blocking I/O, and support for microservices make it perfect for high-performance enterprise applications.
                    </p> */}
                    <FAQAccordion faqs={faqs} accordionName="my-accordion-3" />
                </div>
            </section>

            <section className="bg-[url('/images/bg-white.webp')] bg-no-repeat bg-cover bg-fixed py-16 px-3 2xl:px-0">
                <h2 className="text-center text-dark">Ready to Build a High-Performance<span className="text-primary ms-2"> Node.js Application?</span></h2>
                <p className="sm:text-center mx-auto max-w-5xl">Partner with us to transform your idea into a powerful, scalable, and secure reality. Whether you need to hire Node.js developers or require an end-to-end build, our experts are ready to deliver. Let's create an application that sets a new standard in your industry.</p>
                <div className="text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Get Expert Help
                        <span className="text-primary">
                            <Icons.BtnArrow />
                        </span>
                    </Link>
                </div>
            </section>

        </main>
    );
}