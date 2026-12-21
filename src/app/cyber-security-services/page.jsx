import * as style from "../components/primitives/common";
import Link from "next/link";
import Image from "next/image";
import FAQAccordion from "../components/FAQAccordion";
import * as Icons from "../components/icons";
import FeatureList from "../components/FeatureList";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import InnerBanner from "../components/InnerBanner";
import FlexiCard from "../components/FlexiCard";
import TrustedExcellence from "../components/TrustedExcellence";
import ProvedChips from "../components/ProvedChips";
import ProvenResults from "../components/ProvenResults";
import HomePortfolioSection from "../components/HomePortfolioSection";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
import * as dataIcons from "../data/icon-shav";
import EveryNeed from "../components/EveryNeed";
// 18
// export const metadata = {
//     title: "Enterprise Cybersecurity Solutions - Seasia Infotech",
//     description: "Seasia offers robust Enterprise Cybersecurity Solutions with real-time threat intelligence, compliance tools, and advanced risk management.",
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
    whyCloudSecurity,
} from "../data/enterprise-cyber-security"

export default function ArtificialIntelligenceConsulting() {
    const techStackCyberSecurityData = [

        {
            category: "Partnered With",
            items: [
                { name: "Microsoft", icon: "/images/icons/microsoft.svg" },
                { name: "", icon: "/images/icons/aws.svg" },
                { name: "Google Cloud", icon: "/images/icons/googleCloud.svg" },
                { name: "Fortinet", icon: "/images/icons/fortinet.svg" },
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
                            <>
                                Protect What Matters <br></br> with  Enterprise-Grade
                                <span className="text-primary"> Cybersecurity Solutions</span>
                            </>
                        }
                        description="Stay ahead of evolving threats with scalable enterprise cybersecurity services designed for today’s businesses and tomorrow’s challenges."
                        buttonText="Talk to a Cybersecurity Expert"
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
                            "ISO 27001 Certified",
                            "CMMI Level 5",
                            "20+ Years in Enterprise IT Security",
                        ]}
                    />
                </div>
            </section>

            <div
                className="bg-[url('/images/offeringbg.webp')]  bg-cover "
                style={{ backgroundPosition: "center" }}
            >
                <section
                    className="container mx-auto backdrop-blur-lg   bg-white/10 py-16"
                    style={{ backdropFilter: "blur(17.5px" }}
                >
                    <h2 className="sm:text-center sm:mx-3 mt-8 px-3 2xl:p-0">
                        Our Enterprise Cybersecurity Capabilities, Securing Every Layer of Your Business
                    </h2>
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
                                        <Link href={offering.href} className="text-primary font-[600] flex">
                                            Read More <Icons.BtnArrow className={"ms-4"} />
                                        </Link>
                                    </FlexiCard>
                                </div>
                            );
                        })}
                    </div>

                </section>
            </div>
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
                                    Industries We Protect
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
                    title="Real Business Impact"
                    linkText="Explore All Case Studies"
                    linkHref="/case-studies"
                    caseStudies={caseStudiesData}
                />
            </section>


            <HomePortfolioSection />
            <section className="bg-[url('/images/it.webp')] bg-no-repeat bg-cover bg-fixed py-20">
                <div className="container mx-auto">
                    <div className={`${style.grid.base}  items-center`}>
                        <div className={`${style.grid.span(4)} p-3 2xl:p-0`}>
                            <dataIcons.CloudSecurityWhychoose />
                            <h2 className="text-white">How We Deliver Enterprise IT Security</h2>
                        </div>
                        <div className={`${style.grid.span(1)} `} />
                        <div className={`${style.grid.span(7)}`}>
                            <div
                                className={`${style.grid.base}  items-start mt-6 offerings-odd text-white p-6 backdrop-blur-md !border-l-0 `}
                                style={{ gap: "0" }}
                            >
                                {whyCloudSecurity.map((modernize, index) => {
                                    const IconComponent = dataIcons[modernize.iconName];
                                    return (
                                        <div
                                            className={`${style.grid.span(6)} items `}
                                            key={index}
                                        >
                                            <FlexiCard
                                                title={modernize.title}
                                                description={modernize.description}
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
                    title="Engagement Models for Every Need"
                    subtitle=""

                    items={needsData}
                />
                <div className="text-center mt-24">
                    <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                        {" "}
                        Book an Engagement Discovery Call
                        <Icons.BtnArrowBlue className={"ms-2"} />
                    </Link>
                </div>
            </section>

            <AOSWrapper>
                <TechStackSection title='Certifications, Awards & Recognition' techStackData={techStackCyberSecurityData} />
            </AOSWrapper>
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

            <section className="bg-white py-20 px-3 2xl:px-0">
                <div className="container mx-auto text-center">
                    <h2>
                        Let’s Build a <span className="text-primary"> Secure Future</span>
                    </h2>
                    <p className="mt-5 mb-5 w-full 2xl:w-[80%] mx-auto">
                        From scalable security architecture to managed protection, Seasia Infotech has got you covered. Partner with us to safeguard your enterprise!.
                    </p>
                    <div className="text-center mt-12">
                        <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                            {" "}
                            Contact Our Security Experts{" "}
                            <Icons.BtnArrowBlue className={"ms-2"} />
                        </Link>
                    </div>
                </div>
            </section>

        </main>
    );
}