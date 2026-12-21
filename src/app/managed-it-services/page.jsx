"use client";

import { motion } from "framer-motion";
import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import * as AndIcons from "../managed-it-services/androidIcons";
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
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
import {
    chipsData,
    caseStudiesData,
    stepsData,
    features,
    features2,
    offerings,
    faqs,
} from "../data/managed-it-service"

// Update metadata for digital commerce services
const metadata = {
    title: "Managed IT Services Provider - Seaisa Infotech",
    description: "Seasia provides managed IT services, helping businesses handle administration and management tasks smoothly by working with experienced experts.",
};

export default function DigitalCommerceServices() {
    const techStackManagedItData = [
        {
            category: "Infrastructure & Networks",
            items: [
                { name: "", icon: "/images/icons/cisco.svg" },
                { name: "", icon: "/images/icons/juniper.svg" },
                { name: "Fortinet", icon: "/images/icons/fortinet.svg" },
                { name: "HPE Aruba", icon: "/images/icons/hpeAruba.svg" },
            ],
        },
        {
            category: "Cloud Platforms",
            items: [

                { name: "", icon: "/images/icons/aws.svg" },
                { name: "Azure", icon: "/images/icons/azure.svg" },
                { name: "Google Cloud Platform", icon: "/images/icons/googleCloud.svg" },
            ],
        },
        {
            category: "Monitoring Tools",
            items: [
                { name: "", icon: "/images/icons/nagios.svg" },
                { name: "", icon: "/images/icons/zabbix.svg" },
                { name: "SolarWinds", icon: "/images/icons/solarWinds.svg" },
            ],
        },
        {
            category: "Security Tools",
            items: [
                { name: "CrowdStrike", icon: "/images/icons/crowdStrike.svg" },
                { name: "Sophos", icon: "/images/icons/sophos.svg" },
                { name: "McAfee", icon: "/images/icons/mcaFree.svg" },
                { name: "Qualys", icon: "/images/icons/qualys.svg" },
            ],
        },
        {
            category: "Helpdesk Platforms",
            items: [

                { name: "ServiceNow", icon: "/images/icons/serviceNow.svg" },
                { name: "Zendesk", icon: "/images/icons/zendesk.svg" },
                { name: "Jira Service Management", icon: "/images/icons/jiraService.svg" },
            ],
        },
    ];
    return (
        <main>
            {/* Banner Section - Fade Down */}
            <motion.section
                className={style.bannerBack.base}
                initial={{ opacity: 0, y: -40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
                <motion.div
                    className="container mx-auto h-full flex items-center"
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                >
                    <InnerBanner
                        highlight=""
                        title={
                            <>
                                <span>Managed IT Services That</span>
                                <br />
                                <span>Power Growth, Minimize Downtime, and</span>
                                <br />
                                <span className="text-primary ms-3">Secure Your Business</span>
                            </>
                        }
                        description="Experts at Seasia Infotech deliver reliable Managed IT Services that reduce downtime, enhance security, and optimize performance so you can focus on growing your business."
                        buttonText="Request a Free IT Consultation"
                        buttonIcon={<Icons.BtnArrowBlue />}
                        redirectTo="/contact"
                    />
                </motion.div>
            </motion.section>

            {/* Trusted Excellence Section - Fade Up */}
            <motion.section
                className="bg-[url('/images/glimpse.webp')] bg-no-repeat bg-position"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
                <motion.div
                    className="container mx-auto"
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                >
                    <TrustedExcellence
                        title={"Trusted Excellence"}
                        items={[
                            "20+ Years in IT Managed Services",
                            "24/7 IT Support & Monitoring",
                            "ISO 27001 | CMMI Level 5 Certified",
                        ]}
                    />
                </motion.div>
            </motion.section>

            {/* Offerings Section - Staggered Fade In */}
            <motion.section
                className="container mx-auto backdrop-blur-lg bg-white/10 py-4 offering-sec my-[80px] relative overflow-visible"
                style={{ boxShadow: '0px 4px 14px 0px #0000000A' }}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <motion.div
                    className="relative z-10"
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                >
                    <h2 className="text-center mt-8 px-3 2xl:p-0">Comprehensive Managed <br />
                        IT Services Built for Your Business</h2>
                    <p className="mb-2 text-center m-auto">Seasia empowers your business with end-to-end Managed IT Services that drive uptime, boost performance, and safeguard every layer of your tech ecosystem.</p>
                    <motion.div
                        className={`${style.grid.base}  items-start mt-10 offerings-custom mb-15`}
                        style={{ gap: "0" }}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={{
                            hidden: {},
                            visible: {
                                transition: { staggerChildren: 0.15 }
                            }
                        }}
                    >
                        {offerings.map((offering, index) => {
                            const IconComponent = AndIcons[offering.iconName];
                            return (
                                <motion.div
                                    key={offering.id}
                                    className={`${style.grid.span(4)} items`}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.7, delay: index * 0.1 }}
                                >
                                    <FlexiCard
                                        title={offering.title}
                                        description={offering.description}
                                        iconPosition="left"
                                        icon={<IconComponent />}
                                    />
                                </motion.div>
                            )

                        })}
                    </motion.div>
                </motion.div>
            </motion.section>

            {/* Why Leading Brands Trust Section - Fade Right */}
            <motion.section
                className="bg-[url('/images/backsroll.webp')] bg-no-repeat bg-cover bg-fixed py-16"
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
                <div className="container mx-auto p-3 2xl:p-0">
                    <motion.div
                        className={`${style.grid.base}  items-center `}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                    >
                        <div className={`${style.grid.span(4)} `}>
                            <Icons.AiSeasia className={"mb-4"} />
                            <h2 className="text-white">
                                What Sets Seasia Apart in Managed IT Services?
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
                    </motion.div>
                </div>
            </motion.section>
            {/* Engagement Models Section */}
            <section className="relative w-full py-20 bg-[url('/images/bgimage.webp')] bg-no-repeat bg-cover">
                <motion.div
                    className="container mx-auto"
                    initial={{ opacity: 0, y: -40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.h2
                        className="text-center text-3xl md:text-4xl font-bold mb-16"
                        initial={{ opacity: 0, x: -60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        Flexible IT Engagement Models That Fit Your Business
                    </motion.h2>
                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-4 gap-8"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={{
                            hidden: {},
                            visible: {
                                transition: { staggerChildren: 0.15 }
                            }
                        }}
                    >


                        {/* Fully Outsourced IT Support */}
                        <motion.div
                            className=" bg-[rgba(15,68,156,0.04)] backdrop-blur-[17.5px] p-6 pt-16 pb-8 shadow-sm text-center"
                            initial={{ opacity: 0, y: -40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                        >
                            <motion.h6
                                className="font-semibold text-[22px] leading-[34px] mb-4"
                                initial={{ opacity: 0, x: -40 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5 }}
                            >
                                Fully Outsourced IT Support
                            </motion.h6>
                            <motion.img
                                src="/images/longarrow.webp"
                                alt="Arrow Down"
                                className="mx-auto my-2 h-20"
                                initial={{ opacity: 0, y: -30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                            />
                            <motion.div
                                className="inline-block bg-blue-500 text-white px-4 py-2 font-semibold"
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                            >
                                Ideal For
                            </motion.div>
                            <motion.p
                                className="mt-3 text-gray-700 sm:max-w-[80%] mx-auto min-h-[81px]"
                                initial={{ opacity: 0, x: 40 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.3 }}
                            >
                                Businesses without in-house IT teams
                            </motion.p>
                            <motion.img
                                src="/images/longarrow.webp"
                                alt="Arrow Down"
                                className="mx-auto my-2 h-20"
                                initial={{ opacity: 0, y: -30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.4 }}
                            />
                            <motion.div
                                className="inline-block bg-blue-500 text-white px-4 py-2 font-semibold"
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.4 }}
                            >
                                What's Includes
                            </motion.div>
                            <motion.p
                                className="mt-3 text-gray-700 sm:max-w-[80%] mx-auto "
                                initial={{ opacity: 0, x: 40 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.5 }}
                            >
                                Complete IT infrastructure, cloud, and helpdesk management.
                            </motion.p>
                        </motion.div>

                        {/* Co-Managed IT Services */}
                        <motion.div
                            className=" bg-[rgba(15,68,156,0.04)] backdrop-blur-[17.5px] p-6 pt-16 pb-8 shadow-sm text-center"
                            initial={{ opacity: 0, y: -40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                        >
                            <h6 className="font-semibold text-[22px] leading-[34px] mb-4">Co-Managed IT Services</h6>
                            <motion.img
                                src="/images/longarrow.webp"
                                alt="Arrow Down"
                                className="mx-auto my-2 h-20"
                                initial={{ opacity: 0, y: -30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                            />
                            <div className="inline-block bg-blue-500 text-white px-4 py-2 font-semibold">Ideal For</div>
                            <p className="mt-3 text-gray-700 sm:max-w-[80%] mx-auto min-h-[81px]">Internal IT teams needing extra support</p>
                            <motion.img
                                src="/images/longarrow.webp"
                                alt="Arrow Down"
                                className="mx-auto my-2 h-20"
                                initial={{ opacity: 0, y: -30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.3 }}
                            />
                            <div className="inline-block bg-blue-500 text-white px-4 py-2 font-semibold">What's Includes</div>
                            <p className="mt-3 text-gray-700 sm:max-w-[80%] mx-auto ">Additional monitoring, security, and resource optimization.</p>
                        </motion.div>

                        {/* 24/7 Managed IT Support */}
                        <motion.div
                            className=" bg-[rgba(15,68,156,0.04)] backdrop-blur-[17.5px] p-6 pt-16 pb-8 shadow-sm text-center"
                            initial={{ opacity: 0, y: -40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                        >
                            <h6 className="font-semibold text-[22px] leading-[34px] mb-4">24/7 Managed IT Support</h6>
                            <motion.img
                                src="/images/longarrow.webp"
                                alt="Arrow Down"
                                className="mx-auto my-2 h-20"
                                initial={{ opacity: 0, y: -30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                            />
                            <div className="inline-block bg-blue-500 text-white px-4 py-2 font-semibold">Ideal For</div>
                            <p className="mt-3 text-gray-700 sm:max-w-[80%] mx-auto min-h-[81px]">Enterprises requiring zero downtime</p>
                            <motion.img
                                src="/images/longarrow.webp"
                                alt="Arrow Down"
                                className="mx-auto my-2 h-20"
                                initial={{ opacity: 0, y: -30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.3 }}
                            />
                            <div className="inline-block bg-blue-500 text-white px-4 py-2 font-semibold">What's Includes</div>
                            <p className="mt-3 text-gray-700 sm:max-w-[80%] mx-auto">Round-the-clock monitoring, issue resolution, and maintenance.</p>
                        </motion.div>

                        {/* Project-Based IT Services */}
                        <motion.div
                            className=" bg-[rgba(15,68,156,0.04)] backdrop-blur-[17.5px] p-6 pt-16 pb-8 shadow-sm text-center"
                            initial={{ opacity: 0, y: -40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                        >
                            <h6 className="font-semibold text-[22px] leading-[34px] mb-4">Project-Based IT Services</h6>
                            <motion.img
                                src="/images/longarrow.webp"
                                alt="Arrow Down"
                                className="mx-auto my-2 h-20"
                                initial={{ opacity: 0, y: -30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                            />
                            <div className="inline-block bg-blue-500 text-white px-4 py-2 font-semibold">Ideal For</div>
                            <p className="mt-3 text-gray-700 sm:max-w-[80%] mx-auto min-h-[81px]">One-time IT deployments or upgrades</p>
                            <motion.img
                                src="/images/longarrow.webp"
                                alt="Arrow Down"
                                className="mx-auto my-2 h-20"
                                initial={{ opacity: 0, y: -30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.3 }}
                            />
                            <div className="inline-block bg-blue-500 text-white px-4 py-2 font-semibold">What's Includes</div>
                            <p className="mt-3 text-gray-700 sm:max-w-[80%] mx-auto">IT consulting, infrastructure setup, and system migrations.</p>
                        </motion.div>
                    </motion.div>

                    {/* Animated Button */}
                    <motion.div
                        className="flex justify-center mx-auto align-items-center"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.6 }}
                    >
                        <Link href="/contact" className="btn bg-white btn-outline mt-[80px] d-flex justify-center mx-auto align-items-center">
                            Free IT Consultation{" "}
                            <span className="text-primary ms-4">
                                <Icons.BtnArrow />
                            </span>
                        </Link>
                    </motion.div>
                </motion.div>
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
                                <h2> Smart IT Solutions for Your Industry</h2>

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
                    title="Client Success Stories"
                    linkText="View Our Stories"
                    linkHref="/case-studies"
                    caseStudies={caseStudiesData}
                />
            </section>
            <HomePortfolioSection />
            {/* Process Section - Zoom In */}
            <motion.section
                className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
                <Process
                    title="How We Deliver Managed IT Services That Work"
                    steps={stepsData}
                />
            </motion.section>

            <AOSWrapper>
                <TechStackSection title='Tools & Tech Behind Our Managed IT Services' techStackData={techStackManagedItData} />
            </AOSWrapper>

            <section className="bg-[url('/images/bg-white.webp')] bg-no-repeat bg-cover bg-fixed py-16 px-3 2xl:px-0">
                <div className="text-center  ">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Let’s Discuss  {" "}
                        <span className="text-primary">
                            <Icons.BtnArrow />
                        </span>
                    </Link>
                </div>
            </section>
            <div className={style.spacer.base}></div>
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
                <h2 className="text-center text-dark">Let’s Take Your IT Operations to <span className="text-primary ms-2">the Next Level </span></h2>
                <p className="mt-3 mb-6 text-center">Seasia Infotech delivers affordable managed IT solutions with proactive monitoring, expert support, and enterprise-grade security so <br /> your business runs smarter, faster, and more securely. </p>
                <div className="text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Talk to Experts{" "}
                        <span className="text-primary">
                            <Icons.BtnArrow />
                        </span>
                    </Link>
                </div>
            </section>

        </main>
    );
}