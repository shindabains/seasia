"use client";

import { motion } from "framer-motion";
import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import * as Icon from "../components/customicon";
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
import * as AndIcons from "../android-app-development/androidIcons";


import {
    chipsData,
    caseStudiesData,
    stepsData,
    features,
    features2,
    offerings,
    faqs,
} from "../data/android-app-development"
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
// Update metadata for digital commerce services
const metadata = {
    title: "Android App Development Services - Seasia Infotech",
    description: "Seasia delivers custom android app development services tailored to your needs. Our expert android app developers build scalable, high-performing apps.",
};

export default function DigitalCommerceServices() {
    const techStackAndroidAppData = [
        {
            "category": "Programming Languages",
            "items": [
                { "name": "Kotlin Multiplatform", "icon": "/images/icons/kotlinMultiplatform.svg" },
                { "name": "Java", "icon": "/images/icons/java.svg" }
            ]
        },
        {
            "category": "Frameworks & SDKs",
            "items": [
                { "name": "Android SDK", "icon": "/images/icons/androidSDK.svg" },
                { "name": "Jetpack Compose", "icon": "/images/icons/jetpackCompose.svg" },
                { "name": "IoT", "icon": "/images/icons/iot.svg" }
            ]
        },
        {
            "category": "Backend Technologies",
            "items": [
                { "name": "", "icon": "/images/icons/nodejs.svg" },
                { "name": ".NET", "icon": "/images/icons/dotNet.svg" },
                { "name": "Java", "icon": "/images/icons/java.svg" },
                { "name": "Python", "icon": "/images/icons/python.svg" },
                { "name": "Go", "icon": "/images/icons/go.svg" }
            ]
        },
        {
            "category": "Databases",
            "items": [
                { "name": "Firebase", "icon": "/images/icons/firebase.svg" },
                { "name": "MySQL", "icon": "/images/icons/mySql.svg" },
                { "name": "PostgreSQL", "icon": "/images/icons/postgresql.svg" },
                { "name": "MongoDB", "icon": "/images/icons/mongodb.svg" }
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
                { "name": "Jenkins", "icon": "/images/icons/jenkins.svg" }
            ]
        },
        {
            "category": "Third-Party Integrations",
            "items": [
                { "name": "Google Maps", "icon": "/images/icons/google-maps.svg" },
                { "name": "Stripe", "icon": "/images/icons/stripe.svg" },
                { "name": "PayPal", "icon": "/images/icons/paypal.svg" },
                { "name": "Firebase ML Kit", "icon": "/images/icons/firebase.svg" },
                { "name": "ARCore", "icon": "/images/icons/arcore.svg" },
                { "name": "NFC", "icon": "/images/icons/nfc.svg" }
            ]
        }
    ]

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
                                <span>Custom </span>

                                <span className="text-primary"> Development Android for High Performance , </span>

                                <span className=" ms-3">Flexibility <br /> & Exceptional UX</span>
                            </>
                        }
                        description="High-performance Android apps built to accelerate business growth. Seasia Infotech specializes in Android development that ensures speed, security, and seamless user experiences across smartphones, tablets, wearables, and foldables. Our team blends deep Kotlin & Java expertise with modern Android SDKs, AI-driven practices, and Google Play compliance to build apps that truly scale."
                        buttonText="Book Consultation"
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
                            "500+ Android Apps Delivered",
                            "Top-Rated On GoodFirms & Clutch",
                            "ISO 27001",
                            "CMMI Level 5 Certified",
                        ]}
                    />
                </motion.div>
            </motion.section>

            {/* Offerings Section - Staggered Fade In */}
            <motion.section
                className="container mx-auto backdrop-blur-lg bg-white/10 py-4 offering-sec  relative overflow-visible"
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
                    <h2 className="2xl:text-center text-center mt-8 px-3 2xl:p-0">Android App Development Services We Offer</h2>
                    <motion.div
                        className={`${style.grid.base} items-start mt-10 offerings-custom mb-15`}
                        style={{ gap: "0" }}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={{
                            hidden: {},
                            visible: {
                                transition: { staggerChildren: 0.15 },
                            },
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
                                        icon={<IconComponent />}   // ⭐ ICON INCLUDED INSIDE MOTION
                                        iconPosition="left"
                                    />
                                </motion.div>
                            );
                        })}
                    </motion.div>

                </motion.div>
            </motion.section>
            <section className="bg-[url('/images/bg-white.webp')] bg-no-repeat bg-cover bg-fixed py-16 px-3 2xl:px-0">
                <h2 className="text-center text-dark">Let’s build your next <span className="text-primary ms-2">high-performance </span>Android app.</h2>
                <div className="text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Get in Touch Now {" "}
                        <span className="text-primary">
                            <Icons.BtnArrow />
                        </span>
                    </Link>
                </div>
            </section>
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
                                Why Choose Seasia for Android App Development?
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
                        Engagement Models Tailored to Your Needs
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


                        {/* Prototype & MVP Game Development */}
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
                                MVP & Prototype Build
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
                                Best Suited For
                            </motion.div>
                            <motion.p
                                className="mb-3 text-gray-700"
                                initial={{ opacity: 0, x: 40 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.3 }}
                            >
                                Startups validating product ideas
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
                                Includes
                            </motion.div>
                            <motion.p
                                className="text-gray-700"
                                initial={{ opacity: 0, x: 40 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.5 }}
                            >
                                UX wireframes, interactive prototypes, core features
                            </motion.p>
                        </motion.div>

                        {/* Full-Cycle Game Development */}
                        <motion.div
                            className="rounded-xl shadow-lg px-8 py-[60px] flex flex-col items-center text-center bg-white/40 backdrop-blur-[17.5px] border border-[#CDCDCD]"
                            initial={{ opacity: 0, y: -40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                        >
                            <h6 className="font-semibold text-[22px] leading-[34px] mb-4">End-to-End Development</h6>
                            <motion.img
                                src="/images/longarrow.webp"
                                alt="Arrow Down"
                                className="mx-auto my-2 h-20"
                                initial={{ opacity: 0, y: -30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                            />
                            <div className="bg-[#2563eb] text-white rounded-md px-4 py-1 mb-3 text-sm font-medium">Best Suited For</div>
                            <p className="mb-3 text-gray-700">Businesses seeking full app delivery</p>
                            <motion.img
                                src="/images/longarrow.webp"
                                alt="Arrow Down"
                                className="mx-auto my-2 h-20"
                                initial={{ opacity: 0, y: -30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.3 }}
                            />
                            <div className="bg-[#2563eb] text-white rounded-md px-4 py-1 mb-3 text-sm font-medium">Includes</div>
                            <p className="text-gray-700">Planning, development, testing, deployment</p>
                        </motion.div>

                        {/* Dedicated Game Development */}
                        <motion.div
                            className="rounded-xl shadow-lg px-8 py-[60px] flex flex-col items-center text-center bg-white/40 backdrop-blur-[17.5px] border border-[#CDCDCD]"
                            initial={{ opacity: 0, y: -40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                        >
                            <h6 className="font-semibold text-[22px] leading-[34px] mb-4">Dedicated Android Teams</h6>
                            <motion.img
                                src="/images/longarrow.webp"
                                alt="Arrow Down"
                                className="mx-auto my-2 h-20"
                                initial={{ opacity: 0, y: -30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                            />
                            <div className="bg-[#2563eb] text-white rounded-md px-4 py-1 mb-3 text-sm font-medium">Best Suited For</div>
                            <p className="mb-3 text-gray-700">Companies scaling app initiatives</p>
                            <motion.img
                                src="/images/longarrow.webp"
                                alt="Arrow Down"
                                className="mx-auto my-2 h-20"
                                initial={{ opacity: 0, y: -30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.3 }}
                            />
                            <div className="bg-[#2563eb] text-white rounded-md px-4 py-1 mb-3 text-sm font-medium">Includes</div>
                            <p className="text-gray-700">Pre-vetted Seasia engineers, full project ownership</p>
                        </motion.div>

                        {/* Game Maintenance & LiveOps */}
                        <motion.div
                            className="rounded-xl shadow-lg px-8 py-[60px] flex flex-col items-center text-center bg-white/40 backdrop-blur-[17.5px] border border-[#CDCDCD]"
                            initial={{ opacity: 0, y: -40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                        >
                            <h6 className="font-semibold text-[22px] leading-[34px] mb-4">Ongoing App Support</h6>
                            <motion.img
                                src="/images/longarrow.webp"
                                alt="Arrow Down"
                                className="mx-auto my-2 h-20"
                                initial={{ opacity: 0, y: -30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                            />
                            <div className="bg-[#2563eb] text-white rounded-md px-4 py-1 mb-3 text-sm font-medium">Best Suited For</div>
                            <p className="mb-3 text-gray-700">Apps requiring updates and upkeep</p>
                            <motion.img
                                src="/images/longarrow.webp"
                                alt="Arrow Down"
                                className="mx-auto my-2 h-20"
                                initial={{ opacity: 0, y: -30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.3 }}
                            />
                            <div className="bg-[#2563eb] text-white rounded-md px-4 py-1 mb-3 text-sm font-medium">Includes</div>
                            <p className="text-gray-700">24/7 monitoring, bug fixes, performance enhancements</p>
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
                            Schedule Discovery Call{" "}
                            <span className="text-primary ms-4">
                                <Icons.BtnArrow />
                            </span>
                        </Link>
                    </motion.div>
                </motion.div>
            </section>


            {/* <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat custom-aimlpage-clientsec bg-cover bg-fixed py-20">
                <div className="container mx-auto">
                    <h2>Client Success Stories</h2>
                    <div className="grid grid-cols-2 mt-4 ">
                        <p>
                            “Seasia helped us launch a feature-rich mobile banking app that now serves over 500,000 users. The app’s performance and security exceeded our expectations.”  — CTO, Digital FinTech Solutions
                        </p>
                        <div className=" text-end">
                            <Link className="btn btn-lg bg-white  btn-outline  " href={"/portfolio"}>
                                {" "}
                               View More
                                <Icons.BtnArrowBlue className={"ms-2"} />
                            </Link>
                        </div>
                    </div>
                </div>
            </section> */}
            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover bg-fixed py-20">
                <ProvenResults
                    title="Client Success Stories"
                    linkText="View More"
                    linkHref="/case-study"
                    caseStudies={caseStudiesData}
                />
            </section>

            <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
                <div className="container mx-auto">
                    <div
                        className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                            }`}
                    >
                        <div className={`${style.grid.span(5)} text-white   self-stretch`}>
                            <div className="sticky top-[200px] 2xl:pr-0 pr-5">
                                <h2>
                                    Industry-Focused Android App Development
                                </h2>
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
                    title="Our Android App Development Approach "
                    steps={stepsData}
                />
            </motion.section>





            <section className="bg-[url('/images/bg-white.webp')] bg-no-repeat bg-cover bg-fixed py-16 px-3 2xl:px-0">
                <h2 className="text-center text-dark">Looking to partner with the<span className="text-primary ms-2">best mobile game development company</span>best mobile game development company</h2>
                <div className="text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Request a Free Consult{" "}
                        <span className="text-primary">
                            <Icons.BtnArrow />
                        </span>
                    </Link>
                </div>
            </section>


            <AOSWrapper>
                <TechStackSection title='Technologies & Tools We Leverage' techStackData={techStackAndroidAppData} />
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
                    <h2 className="text-center mb-6">Frequently asked questions</h2>

                    <FAQAccordion faqs={faqs} accordionName="my-accordion-3" />
                </div>
            </section>

            <section className="bg-[url('/images/bg-white.webp')] bg-no-repeat bg-cover text-center bg-fixed py-4 px-3 2xl:px-0">
                <div className="text-center  ">
                    <h2 className="text-center text-dark">Ready to Build a  <span className="text-primary ms-2">High-Impact Android  </span>App?</h2>
                    <p className="mb-3">Seasia Infotech is your trusted Android app development company for mobile banking, on-demand <br /> delivery, and more. Let’s create an app that your users love and your competitor's envy.</p>

                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Let’s Discuss Your Stack {" "}
                        <span className="text-primary">
                            <Icons.BtnArrow />
                        </span>
                    </Link>
                </div>
            </section>
            <div className={style.spacer.base}></div>
        </main>
    );
}