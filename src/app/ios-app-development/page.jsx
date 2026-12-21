import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import * as Icon from "../data/icons";
import Link from "next/link";
import Image from "next/image";
import InsightsResources from "../components/InsightsResources";
import WhatTheySay from "../components/WhatTheySay";
import TrustedExcellence from "../components/TrustedExcellence";
import InnerBanner from "../components/InnerBanner";
import FeatureList from "../components/FeatureList";
import FlexiCard from "../components/FlexiCard";
import EngagementCard from "../components/EngagementCard";
import FAQAccordion from "../components/FAQAccordion";
import Keyhighlight from "../components/Keyhighlight"
import ProvedChips from "../components/ProvedChips";
import ProvenResults from "../components/ProvenResults";
import HomePortfolioSection from "../components/HomePortfolioSection";
import Process from "../components/Process";
import EveryNeed from "../components/EveryNeed";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
export const metadata = {
    title: "iOS App Development Services - Seasia Infotech",
    description: "Seasia is a top iOS app development company, offering iOS application services. Hire our iPhone developers to bring your next app idea to life."
}
//68
import {
    chipsData,
    caseStudiesData,
    stepsData,
    features,
    offerings,
    needsData,
    faqs,
    features2,
    whyModernize,
} from "../data/ios-data";
export default function aiCognitiveTechnologies() {
    const techStackIosAppData = [
        {
            "category": "Languages & Frameworks",
            "items": [
                { "name": "Swift", "icon": "/images/icons/swift.svg" },
                { "name": "Objective-C", "icon": "/images/icons/objectiveC.svg" },
                { "name": "SwiftUI", "icon": "/images/icons/swiftui.svg" },
                { "name": "UIKit", "icon": "/images/icons/uikit.svg" }
            ]
        },
        {
            "category": "Backend",
            "items": [
                { "name": "", "icon": "/images/icons/nodejs.svg" },
                { "name": ".NET", "icon": "/images/icons/dotNet.svg" },
                { "name": "Python", "icon": "/images/icons/python.svg" },
                { "name": "Firebase", "icon": "/images/icons/firebase.svg" }
            ]
        },
        {
            "category": "Testing",
            "items": [
                { "name": "XCTest", "icon": "/images/icons/xctest.svg" },
                { "name": "Appium", "icon": "/images/icons/appium.svg" },
                { "name": "XCUITest", "icon": "/images/icons/xcuitest.svg" }
            ]
        },
        {
            "category": "Integrations",
            "items": [
                { "name": "Apple Pay", "icon": "/images/icons/applePay.svg" },
                { "name": "HealthKit", "icon": "/images/icons/healthkit.svg" },
                { "name": "ARKit", "icon": "/images/icons/arkit.svg" },
                { "name": "CoreML", "icon": "/images/icons/coreml.svg" },
                { "name": "SiriKit", "icon": "/images/icons/sirikit.svg" },
                { "name": "MapKit", "icon": "/images/icons/mapkit.svg" }
            ]
        },
        {
            "category": "CI/CD",
            "items": [
                { "name": "Fastlane", "icon": "/images/icons/fastlane.svg" },
                { "name": "Jenkins", "icon": "/images/icons/jenkins.svg" },
                { "name": "GitHub Actions", "icon": "/images/icons/githubAction.svg" }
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
                                Flawless iOS App Development for the
                                <span className="text-primary">  Entire Apple Ecosystem  </span>

                            </>
                        }
                        description="Delivering seamless user experiences on iPhone, iPad, Apple Watch, and beyond with secure, high-performance native apps. Seasia Infotech creates high-performance iOS apps using Swift and Objective C optimized for speed, security, and seamless integration across all Apple devices. Launch a brand-new product or scale an existing solution with end-to-end iOS app development services tailored to your business goals and built for App Store success."
                        buttonText={"Request iOS App Consultation"}
                        buttonIcon={<Icons.BtnArrowBlue />}
                        redirectTo="/contact"
                    />
                </div>
            </section>

            <section>
                <div className="container mx-auto">
                    <TrustedExcellence
                        title={"Trusted Excellence"}
                        items={[
                            "Trusted by 200+ Businesses Worldwide",
                            "200+ iOS Apps Delivered",
                            "Top-Rated on Good Firms",
                            "ISO 27001",
                            "Certified CMMI Level 5",

                        ]}
                    />
                </div>
            </section>
            <div className={style.spacer.base}></div>
            <div
                className="bg-[url('/images/offeringbg.webp')]  bg-cover "
                style={{ backgroundPosition: "center" }}
            >
                <section
                    className="container mx-auto backdrop-blur-lg   bg-white/10 -mt-10 py-16"
                    style={{ backdropFilter: "blur(17.5px" }}
                >
                    <h2 className="sm:text-center mt-8 px-3 2xl:p-0">
                        iOS Application Development Services
                    </h2>
                    <p className="sm:text-center  px-3 2xl:p-0">Seasia delivers end-to-end custom iOS app development across all Apple platforms built for performance, security, and scalability.</p>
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

                    <div className="text-center mt-12">
                        <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                            Let’s Discuss Your Idea
                            <Icons.BtnArrowBlue className={"ms-2"} />
                        </Link>
                    </div>
                </section>
            </div>

            <section className="bg-[url('/images/iOs-dev.webp')] bg-no-repeat bg-cover bg-fixed py-20">
                <div className="container mx-auto">
                    <div className={`${style.grid.base} items-center`}>
                        <div className={`${style.grid.span(4)} p-3 2xl:p-0`}>
                            <Icons.iOs />
                            <h2 className="text-white">What Sets Seasia Apart in iOS App Development?</h2>
                            <p className="text-white sm:max-w-[80%]">Seasia Infotech combines deep expertise in native iOS app development with full-lifecycle delivery ensuring speed, security, and App Store success.</p>
                        </div>
                        <div className={`${style.grid.span(1)} `} />
                        <div className={`${style.grid.span(7)}`}>
                            <div
                                className={`${style.grid.base} items-start mt-6 offerings-odd bg-[#0F193382] text-white p-6 backdrop-blur-md !border-l-0`}
                                style={{ gap: "0" }}
                            >
                                {whyModernize.map((item, index) => {
                                    const IconComponent = Icons[item.iconName];
                                    return (
                                        <div
                                            className={`${style.grid.span(6)} items`}
                                            key={index}
                                        >
                                            <FlexiCard
                                                title={item.title}
                                                description={item.description}
                                                icon={<IconComponent />}
                                                iconPosition="left"
                                            />
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="bg-[url('/images/engagement-bg.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
                <EveryNeed
                    title1="Tailored iOS Development Models for Every Business Need"
                    subtitle="Seasia offers flexible models to match your pace, budget, and goals while launching a prototype or scaling enterprise apps."

                    items={needsData}
                />
                <div className="text-center mt-12">
                    <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                        Book a Discovery Call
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
                            <div className="sticky top-[200px]">
                                <h2 >
                                    iOS App Solutions <br /> Tailored To Your <br /> Industry
                                </h2>
                                <p className="sm:max-w-[60%]">We build industry-ready iOS apps that meet compliance, performance, and user expectations</p>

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
                    title="Client Success Stories"
                    linkText="View All iOS Development Case Studies"
                    linkHref="/case-studies"
                    caseStudies={caseStudiesData} okh

                />
            </section>
            <HomePortfolioSection />

            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
                <Process
                    title="How We Build High-Quality iOS Apps "
                    subtitle="A streamlined, collaborative process that takes your idea from concept to App Store-and beyond."
                    steps={stepsData}
                />
            </section>

            <AOSWrapper>
                <TechStackSection title='The Tech Behind Our iOS Apps' titleDescription="Modern tools, trusted frameworks, and scalable architecture built to deliver performance and reliability." techStackData={techStackIosAppData} />
            </AOSWrapper>

            <section>
                <div className="container mx-auto text-center sm:pb-20">
                    <div className="text-center mt-12">
                        <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                            Request Tech Stack Advisory
                            <Icons.BtnArrowBlue className={"ms-2"} />
                        </Link>
                    </div>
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

            <section className=" bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
                <div className="container mx-auto sm:text-center">
                    <h2>
                        Ready to Build an iOS App That
                        <span className="text-primary"> Performs and Scales? </span>

                    </h2>
                    <p className="sm:max-w-[60%] sm:mx-auto">Startups with bold ideas and enterprises with complex needs trust Seasia Infotech to deliver high-impact iOS apps built for speed, security, and App Store success.</p>
                    <div className="text-center mt-12">
                        <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                            {" "}
                            Talk to Our iOS Experts
                            <Icons.BtnArrowBlue className={"ms-2"} />
                        </Link>
                    </div>
                </div>
            </section>

        </main>
    );
}

{
    /* <div className="engagemodel">
   <div className={`${style.flexGrid.base} mt-10`}>
              <div className={`${style.flexGrid.item} text-white`}>
                <Icons.Legacy />
                <h5 className="my-4">AI Center of Excellence</h5>
                <ul>
                  <li className="mb-4 p-3 bg-primary">
                    <p>You want to build in-house capability.</p>
                  </li>
                  <li className="mb-4">
                    <p>
                      Includes: Full-time cross-functional squad, shared OKRs.
                    </p>
                  </li>
                </ul>
              </div>
  
              <div className={`${style.flexGrid.item} text-white legacy-item`}>
                <Icons.Legacy />
                <h5 className="my-4">Dedicated AI Team</h5>
                <ul>
                  <li className="mb-4 p-3 bg-white/10">
                    <p>Ideal When: You need sustained roadmap execution.</p>
                  </li>
                  <li className="mb-4">
                    <p>Includes: Hiring support, process playbooks, training.</p>
                  </li>
                </ul>
              </div>
              <div className={`${style.flexGrid.item} text-white `}>
                <Icons.Legacy />
                <h5 className="my-4">PoC/MVP Build</h5>
                <ul>
                  <li className="mb-4 p-3 bg-primary">
                    <p>Ideal When: You must validate business value fast.</p>
                  </li>
                  <li className="mb-4">
                    <p>
                      Includes: 8-week sprint, success metrics, executive demo.
                    </p>
                  </li>
                </ul>
              </div>
  
              <div className={`${style.flexGrid.item} text-white  `}>
                <div>
                  <Icons.Legacy />
                  <h5 className="my-4">PoC/MVP Build</h5>
                  <ul>
                    <li className="mb-4 p-3 bg-primary">
                      <p>Ideal When: You must validate business value fast.</p>
                    </li>
                    <li className="mb-4">
                      <p>
                        Includes: 8-week sprint, success metrics, executive demo.
                      </p>
                    </li>
                  </ul>
                </div>
              </div>
  
              <div className={`${style.flexGrid.item} text-white `}>
                <Icons.Legacy />
                <h5 className="my-4">On-Demand Prompt Engineering</h5>
                <ul>
                  <li className="mb-4 p-3 bg-primary">
                    <p>Ideal When: Your team needs expert LLM tuning.</p>
                  </li>
                  <li className="mb-4">
                    <p>Includes: Hourly or sprint-based micro-engagements.</p>
                  </li>
                </ul>
              </div>
            </div>
  </div> */
}
