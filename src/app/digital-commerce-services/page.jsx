"use client";

import { motion } from "framer-motion";
import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import * as Icon from "../data/icons";
// import * as dataIcons from "../data/icon-ravi";
// import * as Icon from "../components/customicon";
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
} from "../data/digital-commerce-services"


export default function DigitalCommerceServices() {
    const techStackItConsultingData = [
  {
    category: "Platforms",
    items: [
      { name: "Magento", icon: "/images/icons/magento.svg" },
      { name: "Shopify", icon: "/images/icons/spotify.svg" },
      { name: "WooCommerce", icon: "/images/icons/wooCommerce.svg" },
      { name: "Salesforce Commerce Cloud", icon: "/images/icons/salesforce.svg" },
      { name: "BigCommerce", icon: "/images/icons/bigCommerce.svg" },
    ],
  },
  {
    category: "Languages & Frameworks",
    items: [
      { name: "PHP", icon: "/images/icons/php.svg" },
      { name: "Node.js", icon: "/images/icons/nodejs.svg" },
      { name: "React", icon: "/images/icons/react-native.svg" },
      { name: "Angular", icon: "/images/icons/angular.svg" },
      { name: "Vue.js", icon: "/images/icons/vueJs.svg" },
    ],
  },
  {
    category: "Databases",
    items: [
      { name: "MySQL", icon: "/images/icons/mySql.svg" },
      { name: "MongoDB", icon: "/images/icons/mongodb.svg" },
      { name: "PostgreSQL", icon: "/images/icons/postgresql.svg" },
      { name: "Redis", icon: "/images/icons/redis.svg" },
    ],
  },
  {
    category: "Integrations",
    items: [
      { name: "SAP", icon: "/images/icons/sap.svg" },
      { name: "Salesforce", icon: "/images/icons/salesforce.svg" },
      { name: "Oracle", icon: "/images/icons/oracle-icon.svg" },
      { name: "Stripe", icon: "/images/icons/stripe.svg" },
      { name: "PayPal", icon: "/images/icons/paypal.svg" },
      { name: "Razorpay", icon: "/images/icons/razorpay.svg" },
      { name: "ShipStation", icon: "/images/icons/shipStation.svg" },
      { name: "Klaviyo", icon: "/images/icons/klaviyo.svg" },
    ],
  },
  {
    category: "Headless & API-First",
    items: [
      { name: "GraphQL", icon: "/images/icons/graphQl.svg" },
      { name: "REST", icon: "/images/icons/rest.svg" },
    { name: "CommerceTools", icon: "/images/icons/commercetools.svg" },
    { name: "Contentful", icon: "/images/icons/contentful.svg" },
    ],
  },
  {
    category: "DevOps & Automation",
    items: [
      { name: "Docker", icon: "/images/icons/docker.svg" },
      { name: "Jenkins", icon: "/images/icons/jenkins.svg" },
      { name: "Kubernetes", icon: "/images/icons/kubernetes.svg" },
      { name: "GitHub Actions", icon: "/images/icons/gitHub-action.svg" },
    ],
  },
  {
    category: "Analytics & Optimization Tools",
    items: [
      { name: "GA4", icon: "/images/icons/ga4.svg" },
      { name: "Hotjar", icon: "/images/icons/hotjar.svg" },
      { name: "Adobe Analytics", icon: "/images/icons/adobeAnalytics.svg" },
      { name: "Mixpanel", icon: "/images/icons/mixpanel.svg" },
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
                                <span>Unlock Scalable Success with Digital Commerce Services for</span>
                                <span className="text-primary ms-3">Retail, B2B & D2C Brands</span>
                            </>
                        }
                        description="Seasia delivers scalable, future-ready digital commerce solutions for sustainable growth, seamless integrations, and standout customer experiences."
                        buttonText="Book Your Digital Commerce Strategy Session"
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
                            "20+ Years Of Ecommerce Expertise",
                            "100+ Tailored Commerce Solutions Delivered",
                            "Robust, Enterprise-Grade System Integrations",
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
                    <h2 className="text-center mt-8 px-3 2xl:p-0">Core Digital Commerce Services</h2>
                    <p className="text-center m-auto mb-2">Smart and Scalable Solutions for Modern Commerce</p>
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
                            const IconComponent = Icon[offering.iconName];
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
                                Why Leading Brands Trust Seasia for Digital Commerce Services?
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
                    </motion.div>
                </div>
            </motion.section>

            {/* Process Section - Zoom In */}
            <motion.section
                className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
                <Process
                    title="Our Process of Proven Digital Commerce Development Framework"
                    steps={stepsData}
                />
            </motion.section>

            <div className={style.spacer.base}></div>
            <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
                <div className="container mx-auto">
                    <div
                        className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                            }`}
                    >
                        <div className={`${style.grid.span(5)} text-white   self-stretch`}>
                            <h2 className="sticky top-[200px]">
                                We Serve Industry-Specific Digital Commerce Solutions
                            </h2>
                        </div>
                        <div className={`${style.grid.span(7)} text-white `}>
                            <ProvedChips data={chipsData} />
                        </div>
                    </div>
                </div>
            </section>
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
                        Engagement Models Flexible Options to Match Your Needs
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
                        {/* Strategy & Consulting */}
                        <motion.div
                            className="rounded-xl shadow-lg px-8 py-[60px] flex flex-col items-center text-center bg-white/40 backdrop-blur-[17.5px] border border-[#CDCDCD]"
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
                                Strategy & Consulting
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
                                className="bg-[#2563eb] text-white rounded-md px-4 py-1 mb-3 text-sm font-medium"
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                            >
                                Ideal For
                            </motion.div>
                            <motion.p
                                className="mb-3 text-gray-700"
                                initial={{ opacity: 0, x: 40 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.3 }}
                            >
                                Early planning or platform migration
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
                                className="bg-[#2563eb] text-white rounded-md px-4 py-1 mb-3 text-sm font-medium"
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.4 }}
                            >
                                What's Includes
                            </motion.div>
                            <motion.p
                                className="text-gray-700"
                                initial={{ opacity: 0, x: 40 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.5 }}
                            >
                                Technical assessment, business alignment, and strategic roadmap
                            </motion.p>
                        </motion.div>

                        {/* Full-Cycle Development */}
                        <motion.div
                            className="rounded-xl shadow-lg px-8 py-[60px] flex flex-col items-center text-center bg-white/40 backdrop-blur-[17.5px] border border-[#CDCDCD]"
                            initial={{ opacity: 0, y: -40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                        >
                            <h6 className="font-semibold text-[22px] leading-[34px] mb-4">Full-Cycle Development</h6>
                            <motion.img
                                src="/images/longarrow.webp"
                                alt="Arrow Down"
                                className="mx-auto my-2 h-20"
                                initial={{ opacity: 0, y: -30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                            />
                            <div className="bg-[#2563eb] text-white rounded-md px-4 py-1 mb-3 text-sm font-medium">Ideal For</div>

                            <p className="mb-3 text-gray-700">Medium to large-scale projects</p>
                            <motion.img
                                src="/images/longarrow.webp"
                                alt="Arrow Down"
                                className="mx-auto my-2 h-20"
                                initial={{ opacity: 0, y: -30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.3 }}
                            />

                            <div className="bg-[#2563eb] text-white rounded-md px-4 py-1 mb-3 text-sm font-medium">What's Includes</div>
                            <p className="text-gray-700">End-to-end execution: planning, design, build, launch, and support</p>
                        </motion.div>

                        {/* Team Extension */}
                        <motion.div
                            className="rounded-xl shadow-lg px-8 py-[60px] flex flex-col items-center text-center bg-white/40 backdrop-blur-[17.5px] border border-[#CDCDCD]"
                            initial={{ opacity: 0, y: -40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                        >
                            <h6 className="font-semibold text-[22px] leading-[34px] mb-4">Team Extension</h6>
                            <motion.img
                                src="/images/longarrow.webp"
                                alt="Arrow Down"
                                className="mx-auto my-2 h-20"
                                initial={{ opacity: 0, y: -30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                            />
                            <div className="bg-[#2563eb] text-white rounded-md px-4 py-1 mb-3 text-sm font-medium">Ideal For</div>
                            <p className="mb-3 text-gray-700">Scaling or complementing in-house teams</p>
                            <motion.img
                                src="/images/longarrow.webp"
                                alt="Arrow Down"
                                className="mx-auto my-2 h-20"
                                initial={{ opacity: 0, y: -30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.3 }}
                            />
                            <div className="bg-[#2563eb] text-white rounded-md px-4 py-1 mb-3 text-sm font-medium">What's Includes</div>
                            <p className="text-gray-700">On-demand access to developers, testers, and technical specialists</p>
                        </motion.div>

                        {/* Support & Optimization */}
                        <motion.div
                            className="rounded-xl shadow-lg px-8 py-[60px] flex flex-col items-center text-center bg-white/40 backdrop-blur-[17.5px] border border-[#CDCDCD]"
                            initial={{ opacity: 0, y: -40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                        >
                            <h6 className="font-semibold text-[22px] leading-[34px] mb-4">Support & Optimization</h6>
                            <motion.img
                                src="/images/longarrow.webp"
                                alt="Arrow Down"
                                className="mx-auto my-2 h-20"
                                initial={{ opacity: 0, y: -30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                            />
                            <div className="bg-[#2563eb] text-white rounded-md px-4 py-1 mb-3 text-sm font-medium">Ideal For</div>
                            <p className="mb-3 text-gray-700">Running or evolving existing systems</p>
                            <motion.img
                                src="/images/longarrow.webp"
                                alt="Arrow Down"
                                className="mx-auto my-2 h-20"
                                initial={{ opacity: 0, y: -30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.3 }}
                            />
                            <div className="bg-[#2563eb] text-white rounded-md px-4 py-1 mb-3 text-sm font-medium">What's Includes</div>
                            <p className="text-gray-700">Ongoing monitoring, updates, user experience improvements, and reporting</p>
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
                            Choose the Right Model for Your Business{" "}
                            <span className="text-primary ms-4">
                                <Icons.BtnArrow />
                            </span>
                        </Link>
                    </motion.div>
                </motion.div>
            </section>

            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover bg-fixed py-20">
                <ProvenResults
                    title="Client Stories"
                    linkText="View Our Stories"
                    linkHref="/case-studies"
                    caseStudies={caseStudiesData}
                />
            </section>

            <HomePortfolioSection />

           
             <AOSWrapper>
                <TechStackSection title='Technologies We Work With' techStackData={techStackItConsultingData} />
            </AOSWrapper>

           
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
                <h2 className="text-center text-dark">Let’s Build the Future of <span className="text-primary ms-2">Commerce Together</span></h2>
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