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
//     title: "IT Support Services | 24/7 Support Services - Seasia",
//     description: "Seasia team offers reliable IT support services, including 24/7 support. Count on us for expert IT assistance and solutions.",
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
} from "../data/it-support"

// 27
export default function ArtificialIntelligenceConsulting() {
    const techStackItSupportData = [
        {
            category: "Platforms & Systems",
            items: [
                { name: "Windows", icon: "/images/icons/windows.svg" },
                { name: "macOS", icon: "/images/icons/macos.svg" },
                { name: "Linux", icon: "/images/icons/linux.svg" },
                { name: "", icon: "/images/icons/aws.svg" },
                { name: "Azure", icon: "/images/icons/azure.svg" },
                { name: "GCP", icon: "/images/icons/googleCloud.svg" },
            ],
        },
        {
            category: "Security Tools",
            items: [
                { name: "CrowdStrike", icon: "/images/icons/crowdStrike.svg" },
                { name: "Norton", icon: "/images/icons/norton.svg" },
                { name: "Bitdefender", icon: "/images/icons/bitdefender.svg" },
                { name: "Fortinet", icon: "/images/icons/fortinet.svg" },
            ],
        },
        {
            category: "IT Management Tools",
            items: [
                { name: "ServiceNow", icon: "/images/icons/serviceNow.svg" },
                { name: "Zendesk", icon: "/images/icons/zendesk.svg" },
                { name: "Jira Service Desk", icon: "/images/icons/jiraService.svg" },
            ],
        },
        {
            category: "Networking Solutions",
            items: [
                { name: "Cisco", icon: "/images/icons/cisco.svg" },
                { name: "", icon: "/images/icons/juniper.svg" },
                { name: "Aruba Networks", icon: "/images/icons/arubaNetwork.svg" },
            ],
        },
    ];
    return (
        <main>

            <section className={style.bannerBack.base}>
                <div className="container mx-auto h-full flex items-center">
                    <InnerBanner
                        highlight=""
                        title={
                            <>Reliable IT Support<br /> Services That Ensure
                                <span className="text-primary "> Zero Downtime for Your<br></br> Business</span>
                            </>
                        }
                        description="Seasia Infotech delivers comprehensive IT support services, including 24/7 managed IT services, technical support, and IT infrastructure monitoring empowering startups, enterprises, and growing businesses to stay secure, agile, and future-ready."
                        buttonText="Request IT Consultation"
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
                            "20+ Years in IT Services",
                            "Top-Rated on Clutch & GoodFirms",
                            "ISO 27001 | CMMI Level 5",
                        ]}
                    />
                </div>
            </section>


            <section className="container mx-auto backdrop-blur-lg bg-white/10 py-4 offering-sec my-[80px] relative overflow-visible" style={{ boxShadow: '0px 4px 14px 0px #0000000A' }}>

                <div className="relative z-10 mb-5">
                    <h2 className="2xl:text-center mt-8 px-3 2xl:p-0">IT Support Services Tailored to Your Business</h2>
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
                           Get Free IT Audit
                            <Icons.BtnArrowBlue className={"ms-2"} />
                        </Link>
                    </div>
                </div>
            </section>


            <section className="bg-[url('/images/microservices.webp')] bg-no-repeat bg-cover bg-fixed py-16">
                <div className="container mx-auto p-3 2xl:p-0">
                    <div className={`${style.grid.base}  items-center `}>
                        <div className={`${style.grid.span(4)} `}>
                            <Icons.MicroSupport className={"mb-4"} />
                            <h2 className="text-white">
                                What Makes Seasia a Trusted Partner for IT Support Services?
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
                    title="Flexible IT Engagement Models That Fit Your Business Needs"
                    items={needsData}
                />
                <div className=" text-center sm:mt-20">
                    <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                        Book a Free IT Support Consultation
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
                            <h2 className="sticky top-[200px] pb-5">
                                Smart IT Support Solutions for Every Industry
                                <p className="text-white mt-5 pt-5 font-medium">Seasia Infotech delivers targeted IT support services across key sectors, ensuring security, scalability, and compliance through industry best practices and managed IT support services.</p>
                                <Link className="btn btn-lg bg-white  btn-outline text-black sm:mt-4" href={"/industries"}>
                                    {" "}
                                    View All Industries
                                    <Icons.BtnArrowBlue className={"ms-2"} />
                                </Link>
                            </h2>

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
                    linkText="Explore All Python Development Case Studies"
                    linkHref="/case-studies"
                    caseStudies={caseStudiesData}
                />
            </section>

            <HomePortfolioSection />

            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
                <Process
                    title="How Our IT Support Process Works"
                    description="A streamlined approach to delivering dependable IT support services."
                    steps={stepsData}
                />
            </section>

            <AOSWrapper>
                <TechStackSection title='Tools & Technologies That Power Our Support' titleDescription="We work with leading platforms, security systems, and IT management tools to ensure seamless, secure, and high-performance support for your business." techStackData={techStackItSupportData} />
            </AOSWrapper>

            <div className="text-center  mt-0 mb-12">
                <Link href="/contact" className="btn bg-white  btn-outline">
                    Request IT Consult{" "}
                    <span className="text-primary">
                        <Icons.BtnArrow />
                    </span>
                </Link>
            </div>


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

            <section className="bg-[url('/images/bg-white.webp')] bg-no-repeat bg-cover bg-fixed py-16 px-3 2xl:px-0">
                <h2 className="text-center text-dark">Ready to Elevate Your <span className="text-primary">IT Support?</span></h2>
                <p className="mt-5 mb-5 w-full 2xl:w-[60%] mx-auto text-center">
                    Need ongoing managed IT services, on-demand assistance, or a complete infrastructure overhaul? Seasia Infotech delivers reliable, business-aligned IT support services tailored to your goals.
                </p>
                <div className="text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                       Talk Our IT Experts{" "}
                        <span className="text-primary">
                            <Icons.BtnArrow />
                        </span>
                    </Link>
                </div>
            </section>

        </main>
    );
}