import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import * as CrossIcons from "../cross-platform-mobile-app-development/crossIcons";
import Link from "next/link";
import Image from "next/image";
import HomePortfolioSection from "../components/HomePortfolioSection";
import InnerBanner from "../components/InnerBanner";
import FeatureList from "../components/FeatureList";
import FlexiCard from "../components/FlexiCard";
import ProvedChips from "../components/ProvedChips";
import ProvenResults from "../components/ProvenResults";
import TrustedExcellence from "../components/TrustedExcellence";
import Process from '../components/Process';
import FAQAccordion from "../components/FAQAccordion";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";

import {
    chipsData,
    caseStudiesData,
    stepsData,
    features,
    features2,
    offerings,
    faqs,
} from "../data/cross-latform"
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";

// Update metadata for infrastructure services
// export const metadata = {
//     title: "Cross-Platform App Development Services - Seasia Infotech",
//     description: "We provide cross-platform mobile app development services to build high-performance apps that run seamlessly on iOS, Android, and other platforms.",
// };

export default function InfrastructureServices() {
    const techStackCrossPlatformData = [
        {
            "category": "Frameworks",
            "items": [
                { "name": "Flutter", "icon": "/images/icons/flutter.svg" },
                { "name": "React Native", "icon": "/images/icons/react-native.svg" },
                { "name": "Kotlin Multiplatform", "icon": "/images/icons/kotlinMultiplatform.svg" },
                { "name": "Xamarin", "icon": "/images/icons/xamarin.svg" }
            ]
        },
        {
            "category": "Backend",
            "items": [
                { "name": "", "icon": "/images/icons/nodejs.svg" },
                { "name": ".NET", "icon": "/images/icons/dotNet.svg" },
                { "name": "Java", "icon": "/images/icons/java.svg" },
                { "name": "Python", "icon": "/images/icons/python.svg" }
            ]
        },
        {
            "category": "Databases",
            "items": [
                { "name": "Firebase", "icon": "/images/icons/firebase.svg" },
                { "name": "PostgreSQL", "icon": "/images/icons/postgresql.svg" },
                { "name": "MongoDB", "icon": "/images/icons/mongodb.svg" },
                { "name": "MySQL", "icon": "/images/icons/mySql.svg" }
            ]
        },
        {
            "category": "DevOps",
            "items": [
                { "name": "Jenkins", "icon": "/images/icons/jenkins.svg" },
                { "name": "GitHub Actions", "icon": "/images/icons/githubAction.svg" },
                { "name": "Docker", "icon": "/images/icons/docker.svg" },
                { "name": "Kubernetes", "icon": "/images/icons/kubernetes.svg" }
            ]
        },
        {
            "category": "Integrations",
            "items": [
                { "name": "Stripe", "icon": "/images/icons/stripe.svg" },
                { "name": "PayPal", "icon": "/images/icons/paypal.svg" },
                { "name": "Razorpay", "icon": "/images/icons/razorpay.svg" },
                { "name": "Google Maps", "icon": "/images/icons/google-maps.svg" },
                { "name": "AWS IoT", "icon": "/images/icons/awsiot.svg" },
                { "name": "ARCore", "icon": "/images/icons/arcore.svg" },
                { "name": "ARKit", "icon": "/images/icons/arkit.svg" }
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
                                <span>Seamless </span>
                                <span className="text-primary">Cross Platform App Development</span>
                                <span> for Flawless Performance on Every Device</span>
                            </>
                        }
                        description="Seasia Infotech empowers startups and enterprises to build apps that run smoothly across iOS, Android, web, and more. Using Flutter, React Native, and Kotlin Multiplatform, we reduce development time and costs by up to 40%, without sacrificing user experience. Trust our Cross Platform App Development experts to deliver high-quality, future-ready solutions for your business."
                        buttonText="Build a Cross-Platform App"
                        buttonIcon={<Icons.BtnArrowBlue />}
                        redirectTo="/contact"
                    />
                </div>
            </section>

            <section className="bg-[url('/images/glimpse.webp')] bg-no-repeat bg-position">
                <div className="container mx-auto">
                    <TrustedExcellence
                        title={"Trusted Excellence"}
                        items={[
                            "500+ Cross-Platform Apps Delivered",
                            "Top-Rated On Clutch & GoodFirms",
                            "ISO 27001",
                            "CMMI Level 5 Certified",
                        ]}
                    />
                </div>
            </section>


            <section className="container mx-auto backdrop-blur-lg bg-white/10 py-4 offering-sec my-[80px] relative overflow-visible" style={{ boxShadow: '0px 4px 14px 0px #0000000A' }}>
                <div className="relative z-10">
                    <h2 className="2xl:text-center mt-8 px-3 2xl:p-0">Multi-Platform Mobile Solutions Tailored for Performance </h2>
                    <div
                        className={`${style.grid.base}  items-start mt-10 offerings-custom mb-15`}
                        style={{ gap: "0" }}
                    >
                        {offerings.map((offering, index) => {
                            const IconComponent = CrossIcons[offering.iconName];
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

            <section className="bg-[url('/images/backsroll.webp')] bg-no-repeat bg-cover bg-fixed py-16">
                <div className="container mx-auto p-3 2xl:p-0">
                    <div className={`${style.grid.base}  items-center `}>
                        <div className={`${style.grid.span(4)} `}>
                            <Icons.AiSeasia className={"mb-4"} />
                            <h2 className="text-white">
                                What Makes Seasia the Right Choice for Cross-Platform Success?
                            </h2>
                        </div>
                        <div className={`${style.grid.span(1)} `} />
                        <div
                            className={`${style.grid.span(
                                7
                            )} backdrop-blur-lg shadow-2xl bg-blue/10 p-0 2xl:p-12`}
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
                                            // icon={<IconComponent />}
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
                                            // icon={<IconComponent />}
                                            />
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
                <Process
                    title="Our Proven Infrastructure Development Framework"
                    steps={stepsData}
                />
            </section> */}

            {/* Engagement Models Section */}
            <section className="relative w-full py-20 bg-[url('/images/bgimage.webp')] bg-no-repeat bg-cover">
                <div className="container mx-auto">
                    <h2 className="text-center text-3xl md:text-4xl font-bold mb-16">Select the Right Engagement Model for Your App Vision </h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

                        {/* Prototype & MVP Development */}
                        <div className="rounded-xl shadow-lg px-8 py-[60px] flex flex-col items-center text-center bg-white/40 backdrop-blur-[17.5px] border border-[#CDCDCD]">
                            <h6 className="font-semibold text-[22px] leading-[34px] mb-4">Prototype & MVP Development</h6>
                            <img src="/images/longarrow.webp" alt="Arrow Down" className="mx-auto my-2 h-20" />
                            <div className="bg-[#2563eb] text-white rounded-md px-4 py-1 mb-3 text-sm font-medium">Best For</div>
                            <p className="mb-3 text-gray-700">Startups testing market fit</p>
                            <img src="/images/longarrow.webp" alt="Arrow Down" className="mx-auto my-2 h-20" />
                            <div className="bg-[#2563eb] text-white rounded-md px-4 py-1 mb-3 text-sm font-medium">Key Deliverables</div>
                            <p className="text-gray-700">Wireframes, interactive prototypes, essential features</p>
                        </div>

                        {/* Full-Cycle Development */}
                        <div className="rounded-xl shadow-lg px-8 py-[60px] flex flex-col items-center text-center bg-white/40 backdrop-blur-[17.5px] border border-[#CDCDCD]">
                            <h6 className="font-semibold text-[22px] leading-[34px] mb-4">Full-Cycle Development</h6>
                            <img src="/images/longarrow.webp" alt="Arrow Down" className="mx-auto my-2 h-20" />
                            <div className="bg-[#2563eb] text-white rounded-md px-4 py-1 mb-3 text-sm font-medium">Best For</div>
                            <p className="mb-3 text-gray-700">Businesses wanting end-to-end solutions</p>
                            <img src="/images/longarrow.webp" alt="Arrow Down" className="mx-auto my-2 h-20" />
                            <div className="bg-[#2563eb] text-white rounded-md px-4 py-1 mb-3 text-sm font-medium">Key Deliverables</div>
                            <p className="text-gray-700">Discovery, development, launch, analytics, and ASO</p>
                        </div>

                        {/* Dedicated Development Teams */}
                        <div className="rounded-xl shadow-lg px-8 py-[60px] flex flex-col items-center text-center bg-white/40 backdrop-blur-[17.5px] border border-[#CDCDCD]">
                            <h6 className="font-semibold text-[22px] leading-[34px] mb-4">Dedicated Development Teams</h6>
                            <img src="/images/longarrow.webp" alt="Arrow Down" className="mx-auto my-2 h-20" />
                            <div className="bg-[#2563eb] text-white rounded-md px-4 py-1 mb-3 text-sm font-medium">Best For</div>
                            <p className="mb-3 text-gray-700">Companies expanding app portfolios</p>
                            <img src="/images/longarrow.webp" alt="Arrow Down" className="mx-auto my-2 h-20" />
                            <div className="bg-[#2563eb] text-white rounded-md px-4 py-1 mb-3 text-sm font-medium">Key Deliverables</div>
                            <p className="text-gray-700">Skilled Seasia engineers embedded as your in-house team</p>
                        </div>

                        {/* Maintenance & Support */}
                        <div className="rounded-xl shadow-lg px-8 py-[60px] flex flex-col items-center text-center bg-white/40 backdrop-blur-[17.5px] border border-[#CDCDCD]">
                            <h6 className="font-semibold text-[22px] leading-[34px] mb-4">Maintenance & Support</h6>
                            <img src="/images/longarrow.webp" alt="Arrow Down" className="mx-auto my-2 h-20" />
                            <div className="bg-[#2563eb] text-white rounded-md px-4 py-1 mb-3 text-sm font-medium">Best For</div>
                            <p className="mb-3 text-gray-700">Live apps needing ongoing care</p>
                            <img src="/images/longarrow.webp" alt="Arrow Down" className="mx-auto my-2 h-20" />
                            <div className="bg-[#2563eb] text-white rounded-md px-4 py-1 mb-3 text-sm font-medium">Key Deliverables</div>
                            <p className="text-gray-700">Updates, optimizations, compatibility, and monitoring</p>
                        </div>

                    </div>

                    <div className="flex justify-center mx-auto align-items-center">
                        <Link href="/contact" className="btn bg-white  btn-outline mt-[80px] d-flex justify-center mx-auto align-items-center">
                            Start Your Project Now{" "}
                            <span className="text-primary ms-4">
                                <Icons.BtnArrow />
                            </span>
                        </Link>
                    </div>
                </div>
            </section>


            <div className={style.spacer.base}></div>
            <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
                <div className="container mx-auto">
                    <div
                        className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                            }`}
                    >
                        <div className={`${style.grid.span(5)} text-white   self-stretch`}>
                            <div className="sticky top-[200px]">
                                <h2 >
                                    Tailored Cross-Platform Solutions for Key Industries
                                </h2>
                                <Link className="btn btn-lg bg-white  btn-outline text-black sm:mt-4" href={"/industries"}>
                                    {" "}
                                    View All Industries
                                    <Icons.BtnArrowBlue className={"ms-2"} />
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
                    title="Client Stories"
                    linkText="View Our Stories"
                    linkHref="/View More"
                    caseStudies={caseStudiesData}
                />
            </section>
            {/* <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover bg-fixed py-20 pb-0">
                    <div className="container mx-auto">
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-6">
                        <div className="flex-1">
                          <h2 className="!leading-tight font-bold mb-2 text-gray-900">Client Stories & Case Studies </h2>
                          <p>
                            “<strong>45% Faster Time-to-Market for a Fitness Brand</strong>  Seasia’s cross-platform app development services enabled the launch of a fitness app on both iOS and Android simultaneously, reducing development time and cutting overall costs by 35%.  ”  <strong>— Product Manager, RetailTech Solutions Solutions </strong>
                          </p>
                        </div>
            
                        <Link
                          href={"/portfolio"}
                          className="btn btn-lg bg-white btn-outline text-[#2C2C2C]"
                        >
                          View More
                          <Icons.BtnArrowBlue className="ms-2 [&_path]:fill-[#337BFF]" />
                        </Link>
            
                      </div>
                    </div>
            
                  </section> */}
            <HomePortfolioSection />
            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
                <Process
                    title="Streamlined Cross-Platform Development Workflow  "
                    subtitle=""
                    steps={stepsData}
                />
            </section>



            <AOSWrapper>
                <TechStackSection title='Cross Platform App Development Technologies' techStackData={techStackCrossPlatformData} />
            </AOSWrapper>

            <section className="bg-[url('/images/bg-white.webp')] bg-no-repeat bg-cover bg-fixed py-16 px-3 2xl:px-0">
                <div className="text-center  ">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Let’s Discuss Your Stack {" "}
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
                    <h2 className="text-center mb-6">Frequently asked questions</h2>

                    <FAQAccordion faqs={faqs} accordionName="my-accordion-3" />
                </div>
            </section>

            <section className="bg-[url('/images/bg-white.webp')] bg-no-repeat bg-cover bg-fixed py-16 px-3 2xl:px-0 text-center">
                <h2 className="text-center text-dark">Launch Powerful<span className="text-primary ms-2"> Multi-Platform Apps</span> with Confidence</h2>
                <p>Seasia Infotech delivers cross platform app development and enterprise-grade cross platform app <br /> solutions that engage users, scale effortlessly, and drive measurable business growth.</p>
                <div className="text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Connect Our Experts{" "}
                        <span className="text-primary">
                            <Icons.BtnArrow />
                        </span>
                    </Link>
                </div>
            </section>

        </main>
    );
}