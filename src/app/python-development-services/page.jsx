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
import ProvenResults from "../components/ProvenResults";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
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
    caseStudiesData,
} from "../data/python-development-services"

// 27
export default function ArtificialIntelligenceConsulting() {
    const pythonDevelopmentData = [
        {
            "category": "Frameworks & Libraries",
            "items": [
                { "name": "Django", "icon": "/images/icons/django.svg" },
                { "name": "Flask", "icon": "/images/icons/flask.svg" },
                { "name": "FastAPI", "icon": "/images/icons/fastapi.svg" },
                { "name": "Pandas", "icon": "/images/icons/pandas.svg" },
                { "name": "NumPy", "icon": "/images/icons/numpy.svg" },
                { "name": "TensorFlow", "icon": "/images/icons/tensorflow.svg" },
                { "name": "PyTorch", "icon": "/images/icons/pytorch.svg" }
            ]
        },
        {
            "category": "Databases",
            "items": [
                { "name": "PostgreSQL", "icon": "/images/icons/postgresql.svg" },
                { "name": "MySQL", "icon": "/images/icons/mySql.svg" },
                { "name": "MongoDB", "icon": "/images/icons/mongodb.svg" },
                { "name": "Redis", "icon": "/images/icons/redis.svg" },
                { "name": "Elasticsearch", "icon": "/images/icons/elasticSearch.svg" }
            ]
        },
        {
            "category": "Cloud & DevOps",
            "items": [
                { "name": "", "icon": "/images/icons/aws.svg" },
                { "name": "Azure", "icon": "/images/icons/azure.svg" },
                { "name": "GCP", "icon": "/images/icons/googleCloud.svg" },
                { "name": "Docker", "icon": "/images/icons/docker.svg" },
                { "name": "Kubernetes", "icon": "/images/icons/kubernetes.svg" },
                { "name": "Jenkins", "icon": "/images/icons/jenkins.svg" },
                { "name": "GitHub Actions", "icon": "/images/icons/gitHub-action.svg" }
            ]
        },
        {
            "category": "Testing & QA",
            "items": [
                { "name": "PyTest", "icon": "/images/icons/pytest.svg" },
                { "name": "Selenium", "icon": "/images/icons/selenium.svg" },
                { "name": "Postman", "icon": "/images/icons/postman.svg" },
                { "name": "JMeter", "icon": "/images/icons/jMeter.svg" }
            ]
        },
        {
            "category": "Data & AI Tools",
            "items": [
                { "name": "scikit-learn", "icon": "/images/icons/scikit-learn.svg" },
                { "name": "OpenAI API", "icon": "/images/icons/openAi.svg" },
                { "name": "Matplotlib", "icon": "/images/icons/matplotlib.svg" },
                { "name": "Airflow", "icon": "/images/icons/airFlow.svg" }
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
                            <>Python Development<br /> Services for
                                <span className="text-primary "> Future-Ready Businesses</span>
                            </>
                        }
                        description="At Seasia Infotech, we craft intelligent, scalable solutions through our expert Python Development Services.  Our team delivers secure, high-performance software tailored to your goals in case you need AI-powered data insights, dynamic web platforms, or enterprise-grade applications."
                        buttonText="Book a Consult"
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
                            "20+ Years of Software Excellence ",
                            "Certified Django & Flask Experts ",
                            "ISO 27001 | CMMI Level 5 ",
                        ]}
                    />
                </div>
            </section>


            <section className="container mx-auto backdrop-blur-lg bg-white/10 py-4 offering-sec my-[80px] relative overflow-visible" style={{ boxShadow: '0px 4px 14px 0px #0000000A' }}>

                <div className="relative z-10 mb-5">
                    <h2 className="text-center mt-8 px-3 2xl:p-0">Python Development Services We Offer</h2>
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
                            Discuss Python Project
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
                                Why Choose Seasia Infotech for Python Development Services?
                            </h2>
                            <p className="text-white">Partner with Seasia for enterprise-grade Python solutions that power growth and innovation.</p>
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
                    title="Flexible Engagement Models to Match Your Goals"

                    items={needsData}
                />
                <div className=" text-center mt-2 sm:mt-20">
                    <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                        Discover Python Model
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
                                <h2>  Industry-Specific Python Development Services</h2>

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
                    desc="See how enterprises cut deployment times by 60%, achieved 99.99% uptime, and boosted conversions with headless CMS with microservices. "
                    linkText="View Case Studies"
                    linkHref="/case-studies"
                    caseStudies={caseStudiesData}
                />
            </section>

            <HomePortfolioSection />

            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
                <Process
                    title="Our Phython Development Process"
                    steps={stepsData}
                />
            </section>

            <section className="py-20">

                <AOSWrapper>
                    <TechStackSection title='Technologies & Tools We Leverage' techStackData={pythonDevelopmentData} />
                </AOSWrapper>

                <section className="bg-[url('/images/bg-white.webp')] bg-no-repeat bg-cover bg-fixed py-16 px-3 2xl:px-0">
                    <h2 className="text-center text-dark">Need Help Choosing Your <span className="text-primary">Python Stack</span></h2>
                    <div className="text-center  mt-5">
                        <Link href="/contact" className="btn bg-white  btn-outline">
                            Request Technical Advisory{" "}
                            <span className="text-primary">
                                <Icons.BtnArrow />
                            </span>
                        </Link>
                    </div>
                </section>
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
                <h2 className="text-center text-dark">Let’s Build Your Next <span className="text-primary">Python Success Story</span></h2>
                <p className="mt-5 mb-5 w-full sm:w-[70%] mx-auto text-center ">
                    Your vision deserves more than just code. At Seasia, we combine strategy, innovation, and custom Python application development to deliver platforms that are intelligent, secure, and built to scale. From AI-powered analytics to enterprise-grade backends, we help you launch solutions that create real business impact.
                </p>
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