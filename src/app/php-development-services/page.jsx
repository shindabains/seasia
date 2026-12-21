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
//     title: "PHP Development Company  - Seasia Infotech",
//     description: "Seasia, a leading PHP Development Company, offers reliable PHP Development Services tailored to unique business needs with proven industry expertise.",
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
} from "../data/php-devlopment-services"

// 27
export default function ArtificialIntelligenceConsulting() {
    const phpDevelopmentServiceData = [
        {
            "category": "Frameworks",
            "items": [
                { "name": "Laravel", "icon": "/images/icons/laravel.svg" },
                { "name": "CodeIgniter", "icon": "/images/icons/codeigniter.svg" },
                { "name": "Symfony", "icon": "/images/icons/symfony.svg" },
                { "name": "CakePHP", "icon": "/images/icons/cakephp.svg" },
                { "name": "Zend", "icon": "/images/icons/zend.svg" }
            ]
        },
        {
            "category": "Databases",
            "items": [
                { "name": "MySQL", "icon": "/images/icons/mySql.svg" },
                { "name": "PostgreSQL", "icon": "/images/icons/postgresql.svg" },
                { "name": "MongoDB", "icon": "/images/icons/mongodb.svg" },
                { "name": "MariaDB", "icon": "/images/icons/mariadb.svg" },
                { "name": "Redis", "icon": "/images/icons/redis.svg" }
            ]
        },
        {
            "category": "Front-End",
            "items": [
                { "name": "HTML5", "icon": "/images/icons/html.svg" },
                { "name": "CSS3", "icon": "/images/icons/css.svg" },
                { "name": "JavaScript", "icon": "/images/icons/javaScript.svg" },
                { "name": "Vue.js", "icon": "/images/icons/vue.svg" },
                { "name": "React.js", "icon": "/images/icons/react-native.svg" }
            ]
        },
        {
            "category": "DevOps & CI/CD",
            "items": [
                { "name": "Docker", "icon": "/images/icons/docker.svg" },
                { "name": "Kubernetes", "icon": "/images/icons/kubernetes.svg" },
                { "name": "GitHub Actions", "icon": "/images/icons/gitHub-action.svg" },
                { "name": "Jenkins", "icon": "/images/icons/jenkins.svg" }
            ]
        },
        {
            "category": "Integrations",
            "items": [
                { "name": "PayPal", "icon": "/images/icons/paypal.svg" },
                { "name": "", "icon": "/images/icons/stripe.svg" },
                { "name": "Razorpay", "icon": "/images/icons/razorpay.svg" },
                { "name": "", "icon": "/images/icons/aws.svg" },
                { "name": "", "icon": "/images/icons/rest.svg" },
                { "name": "GraphQL APIs", "icon": "/images/icons/graphQl.svg" }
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
                            <>Custom PHP Development Services for <br />
                                <span className="text-primary "> High-Performance Web Solutions </span>
                            </>
                        }
                        description="Seasia Infotech provides expert PHP Development Services for startups and enterprises. We deliver custom web applications, e-commerce platforms, enterprise systems, and API integrations designed to perform efficiently and generate measurable ROI."
                        buttonText="Book PHP Consultation"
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
                            "20+ Years of Web Development Expertise",
                            "1000+ PHP Projects Delivered Globally",
                            "ISO 27001 / CMMI Level 5",
                            "Recognized on GoodFirms",
                        ]}
                    />
                </div>
            </section>


            <section className="container mx-auto backdrop-blur-lg bg-white/10 py-4 offering-sec my-[80px] relative overflow-visible" style={{ boxShadow: '0px 4px 14px 0px #0000000A' }}>

                <div className="relative z-10">
                    <h2 className="text-center mt-8 px-3 2xl:p-0">Our PHP Development Expertise</h2>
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
                </div>
            </section>


            <section className="bg-[url('/images/microservices.webp')] bg-no-repeat bg-cover bg-fixed py-16">
                <div className="container mx-auto p-3 2xl:p-0">
                    <div className={`${style.grid.base}  items-center `}>
                        <div className={`${style.grid.span(4)} `}>
                            <Icons.Micro className={"mb-4"} />
                            <h2 className="text-white">
                                Why Choose Seasia Infotech for PHP Development?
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
                    title="Flexible PHP Engagement Models"

                    items={needsData}
                />
                <div className=" text-center mt-2 sm:mt-20">
                    <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                        Discuss PHP Project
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
                        <div className={`${style.grid.span(5)} text-white self-stretch`}>
                            <div className="sticky top-[200px] px-4">
                                <h2 className="mb-5 lg:pe-18 lg:me-10">
                                    Industry-Focused PHP Solutions
                                </h2>
                                <Link className="btn btn-lg bg-white  btn-outline text-[#2C2C2C] mt-6 " href={"/industries"}>
                                    {" "}
                                    Explore more
                                    <Icons.BtnArrowBlue className={"ms-2 [&_path]:fill-[#337BFF]"} />
                                </Link>
                            </div>
                        </div>

                        <div className={`${style.grid.span(7)} text-white`}>
                            <ProvedChips data={chipsData} />
                        </div>
                    </div>
                </div>
            </section>


            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover bg-fixed py-20">
                <ProvenResults
                    title="Case Studies & Measurable Outcomes"
                    desc=""
                    linkText="View More"
                    linkHref="/case-studies"
                    caseStudies={caseStudiesData}
                />
            </section>

            <HomePortfolioSection />

            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
                <Process
                    title="Our PHP Development Process"
                    steps={stepsData}
                />
            </section>

            <section className="py-20">
                <AOSWrapper>
                    <TechStackSection title='Technologies & Tools We Leverage' techStackData={phpDevelopmentServiceData} />
                </AOSWrapper>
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
                <h2 className="text-center text-dark">Ready to Launch Your <span className="text-primary">PHP Application?</span></h2>
                <p className="mt-5 mb-5 w-full  mx-auto text-center ">
                    Seasia transforms ideas into high-performance PHP applications for startups and enterprises, driving engagement, revenue, and sustainable growth.
                </p>
                <div className="text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Talk to PHP Experts{" "}
                        <span className="text-primary">
                            <Icons.BtnArrow />
                        </span>
                    </Link>
                </div>
            </section>

        </main>
    );
}