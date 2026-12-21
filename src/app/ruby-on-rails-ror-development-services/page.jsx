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
} from "../data/ruby-data"

//60
// export const metadata = {
//     title: "Ruby On Rails Ror Development Services - Seasia Infotech",
//     description: "Seasia is a leading Ruby on Rails development company, building scalable, secure, and efficient web applications for your business.",
// };


export default function ArtificialIntelligenceConsulting() {
    const rubyRailsDevelopmentData = [
        {
            "category": "Frameworks & Libraries",
            "items": [
                { "name": "Ruby on Rails", "icon": "/images/icons/ruby-on-rails.svg" },
                { "name": "", "icon": "/images/icons/hotwire.svg" },
                { "name": "StimulusJS", "icon": "/images/icons/stimulusjs.svg" },
                { "name": "RSpec", "icon": "/images/icons/rspec.svg" },
                { "name": "Sidekiq", "icon": "/images/icons/sidekiq.svg" }
            ]
        },
        {
            "category": "Databases",
            "items": [
                { "name": "PostgreSQL", "icon": "/images/icons/postgresql.svg" },
                { "name": "MySQL", "icon": "/images/icons/mySql.svg" },
                { "name": "MongoDB", "icon": "/images/icons/mongodb.svg" },
                { "name": "Redis", "icon": "/images/icons/redis.svg" }
            ]
        },
        {
            "category": "Frontend Integration",
            "items": [
                { "name": "React.js", "icon": "/images/icons/react-native.svg" },
                { "name": "Vue.js", "icon": "/images/icons/vue.svg" },
                { "name": "Bootstrap", "icon": "/images/icons/bootstrap.svg" },
                { "name": "Tailwind CSS", "icon": "/images/icons/tailwindcss.svg" }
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
            "category": "Cloud Hosting",
            "items": [
                { "name": "", "icon": "/images/icons/aws.svg" },
                { "name": "Azure", "icon": "/images/icons/azure.svg" },
                { "name": "Google Cloud", "icon": "/images/icons/googleCloud.svg" }
            ]
        },
        {
            "category": "Third-Party Integrations",
            "items": [
                { "name": "", "icon": "/images/icons/stripe.svg" },
                { "name": "PayPal", "icon": "/images/icons/paypal.svg" },
                { "name": "", "icon": "/images/icons/twilio.svg" },
                { "name": "SendGrid", "icon": "/images/icons/sendgrid.svg" },
                { "name": "AWS S3", "icon": "/images/icons/aws-s3.svg" }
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
                                Accelerate Your Web <br /> Projects with
                                <span className="text-primary"> Ruby on <br /> Rails Development <br /> Services </span>
                            </>
                        }
                        description="Seasia Infotech delivers high-quality Ruby on Rails Development Services to help businesses build robust, scalable, and secure web applications. In case, you’re launching a startup platform or upgrading an existing system, our RoR experts combine technical precision with business-driven insights to ensure fast, reliable, and future-ready solutions."
                        buttonText="Request Rails Consultation"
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
                            "200+ Successful RoR Projects Across Industries",
                            "Trusted by Clients in Over 30 Countries",
                            "Top-Rated on GoodFirms",

                        ]}
                    />
                </div>
            </section>


            <section className="container mx-auto backdrop-blur-lg bg-white/10 py-4 offering-sec my-[80px] relative overflow-visible" style={{ boxShadow: '0px 4px 14px 0px #0000000A' }}>

                <div className="relative z-10">
                    <h2 className="sm:text-center mt-8 px-3 2xl:p-0">Ruby on Rails Development Services We Provide</h2>
                    {/* <p className="sm:text-center ">Seasia Infotech delivers end-to-end React Native Development Services to build scalable, high-performance mobile apps for iOS and Android.</p> */}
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
            <section className="bg-[url('/images/bg-white.webp')] bg-no-repeat bg-cover bg-fixed py-16 px-3 2xl:px-0">
                <h2 className="sm:text-center text-dark">Ready to Start Your<span className="text-primary ms-2"> RoR Project?</span></h2>
                {/* <p className="sm:text-center mx-auto max-w-5xl">Transform your idea into a robust Ruby on Rails application from MVPs to enterprise solutions with Seasia Infotech. We combine scalable architecture and seamless performance to deliver real business impact.</p> */}
                <div className="text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Let’s Talk
                        <span className="text-primary">
                            <Icons.BtnArrow />
                        </span>
                    </Link>
                </div>
            </section>


            <section className="bg-[url('/images/ror.webp')] bg-no-repeat bg-cover bg-fixed py-16">
                <div className="container mx-auto p-3 2xl:p-0">
                    <div className={`${style.grid.base}  items-center `}>
                        <div className={`${style.grid.span(4)} `}>
                            <Icons.Nodejs className={"mb-4"} />
                            <h2 className="text-white">
                                Why Choose <br /> Seasia for Ruby on Rails Development Services?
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
                    title="Engagement Models Tailored to Your Goals"

                    items={needsData}
                />
                <div className="text-center  mt-16">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Book a Project Discovery Call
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
                                <h2 className="mb-5" >
                                    Industry-Specific Ruby on Rails Solutions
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
                    title="Client Stories"
                    linkText="View More"
                    linkHref="/case-studies"
                    caseStudies={caseStudiesData}
                />
            </section>

            <HomePortfolioSection />

            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
                <Process
                    title="Our Ruby on Rails Development Process"

                    steps={stepsData}
                />
            </section>

            <AOSWrapper>
                <TechStackSection title='Our Ruby on Rails Tech Stack' techStackData={rubyRailsDevelopmentData} />
            </AOSWrapper>

            <section className="bg-[url('/images/bg-white.webp')] bg-no-repeat bg-cover bg-fixed py-16 px-3 2xl:px-0">
                <h2 className="text-center text-dark">Build Your Next Ruby On Rails Project With A<span className="text-primary "> Stack <br />Trusted By Startups And Enterprises Alike.</span></h2>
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
                    {/* <p className="mt-3 mb-6 sm:text-center sm:max-w-4xl sm:mx-auto">
                       Absolutely. Its scalability, non-blocking I/O, and support for microservices make it perfect for high-performance enterprise applications. 
                    </p> */}
                    <FAQAccordion faqs={faqs} accordionName="my-accordion-3" />
                </div>
            </section>

            <section className="bg-[url('/images/bg-white.webp')] bg-no-repeat bg-cover bg-fixed py-16 px-3 2xl:px-0">
                <h2 className="sm:text-center text-dark">Start Your Ruby on<span className="text-primary ms-2"> Rails Journey</span></h2>
                <p className="sm:text-center mx-auto max-w-5xl">Transform your idea into a robust Ruby on Rails application from MVPs to enterprise solutions with Seasia Infotech. We combine scalable architecture and seamless performance to deliver real business impact.</p>
                <div className="text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Talk to Our RoR Experts
                        <span className="text-primary">
                            <Icons.BtnArrow />
                        </span>
                    </Link>
                </div>
            </section>

        </main>
    );
}