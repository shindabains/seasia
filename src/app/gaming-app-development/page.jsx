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
import {
    chipsData,
    caseStudiesData,
    stepsData,
    features,
    features2,
    offerings,
    faqs,
} from "../data/gaming-app-development"
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
import * as CrossIcons from "../gaming-app-development/crossIcons";

//  const metadata = {
//     title: "Game Development Services | Gaming Solutions - Seasia",
//     description: "Seasia delivers expert Game Development Services, turning your mobile gaming ideas into engaging, high-quality, and memorable gaming experiences.",
// };

export default function DigitalCommerceServices() {
    const techStackGamingAppData = [
        {
            "category": "Game Engines & Frameworks",
            "items": [
                { "name": "Unity", "icon": "/images/icons/unity.svg" },
                { "name": "Unreal Engine", "icon": "/images/icons/unreal.svg" },
                { "name": "Godot", "icon": "/images/icons/godot.svg" }
            ]
        },
        {
            "category": "AR/VR Platforms",
            "items": [
                { "name": "ARKit", "icon": "/images/icons/arkit.svg" },
                { "name": "ARCore", "icon": "/images/icons/arcore.svg" },
                { "name": "Oculus SDK", "icon": "/images/icons/oculus.svg" },
                { "name": "SteamVR", "icon": "/images/icons/steamvr.svg" }
            ]
        },
        {
            "category": "Programming Languages",
            "items": [
                { "name": "C#", "icon": "/images/icons/cHash.svg" },
                { "name": "C++", "icon": "/images/icons/c++.svg" },
                { "name": "JavaScript", "icon": "/images/icons/javaScript.svg" },
                { "name": "Python", "icon": "/images/icons/python.svg" }
            ]
        },
        {
            "category": "Graphics & Animation Tools",
            "items": [
                { "name": "Blender", "icon": "/images/icons/blender.svg" },
                { "name": "Maya", "icon": "/images/icons/maya.svg" },
                { "name": "Photoshop", "icon": "/images/icons/photoshop.svg" },
                { "name": "", "icon": "/images/icons/spine.svg" }
            ]
        },
        {
            "category": "Backend & Multiplayer Servers",
            "items": [
                { "name": "Photon", "icon": "/images/icons/photon.svg" },
                { "name": "PlayFab", "icon": "/images/icons/playfab.svg" },
                { "name": "AWS GameLift", "icon": "/images/icons/awsGamelift.svg" },
                { "name": "Firebase", "icon": "/images/icons/firebase.svg" }
            ]
        },
        {
            "category": "Analytics & Monetization",
            "items": [
                { "name": "Google Analytics", "icon": "/images/icons/googleAnalytics.svg" },
                { "name": "Unity Analytics", "icon": "/images/icons/unity.svg" },
                { "name": "AdMob", "icon": "/images/icons/admob.svg" },
                { "name": "In-app purchase systems", "icon": "/images/icons/inappPurchase.svg" }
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
                                <span>Gaming App Development</span>
                                <br />
                                <span>That Captivates Players</span>
                                <br />
                                <span className="text-primary ms-3">Across the Globe</span>
                            </>
                        }
                        description="We build high-performance mobile games across Android, iOS, and cross-platform ecosystems, ranging from hyper-casual hits to immersive multiplayer worlds. Our team combines stunning visuals, intuitive gameplay, and cutting-edge technologies like Unity and AR/VR to deliver custom game apps that stand out."
                        buttonText="Request a Free Consult"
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
                            "200+ Successful Game Titles Delivered",
                            "Recognized as a Top Game App Development Company on GoodFirms",
                            "Certified: ISO 27001",
                            "CMMI Level 5",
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
                    <h2 className="text-center text-center mt-8 px-3 2xl:p-0">Expert Game App Development Services Tailored for <br /> Every Platform</h2>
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
                            const IconComponent = CrossIcons[offering.iconName];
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
                                What Makes Seasia a Top Game App Development Company?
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
                        Flexible Engagement Models for Game Development <br /> Projects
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
                                Prototype & MVP Game Development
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
                                Studios or startups testing concepts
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
                                Playable prototypes, core mechanics, basic UI, investor-ready demo.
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
                            <h6 className="font-semibold text-[22px] leading-[34px] mb-4">Full-Cycle Game Development</h6>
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
                            <p className="mb-3 text-gray-700">Businesses seeking complete game creation</p>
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
                            <p className="text-gray-700">Game design, asset creation, coding, QA, deployment to App Stores, marketing support.</p>
                        </motion.div>

                        {/* Dedicated Game Development */}
                        <motion.div
                            className="rounded-xl shadow-lg px-8 py-[60px] flex flex-col items-center text-center bg-white/40 backdrop-blur-[17.5px] border border-[#CDCDCD]"
                            initial={{ opacity: 0, y: -40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                        >
                            <h6 className="font-semibold text-[22px] leading-[34px] mb-4">Dedicated Game Development</h6>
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
                            <p className="mb-3 text-gray-700">Enterprises with multiple gaming projects</p>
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
                            <p className="text-gray-700">Pre-vetted game developers, artists, and QA as your extended team.</p>
                        </motion.div>

                        {/* Game Maintenance & LiveOps */}
                        <motion.div
                            className="rounded-xl shadow-lg px-8 py-[60px] flex flex-col items-center text-center bg-white/40 backdrop-blur-[17.5px] border border-[#CDCDCD]"
                            initial={{ opacity: 0, y: -40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                        >
                            <h6 className="font-semibold text-[22px] leading-[34px] mb-4">Game Maintenance & LiveOps</h6>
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
                            <p className="mb-3 text-gray-700">Existing games needing updates</p>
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
                            <p className="text-gray-700">Regular updates, bug fixes, new levels, seasonal events, performance optimization.</p>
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
                            Select Right Business Model{" "}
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
                            <div className="sticky top-[200px] 2xl:pr-0 pr-5">
                                <h2>
                                    Industry-Specific Game Development Solutions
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
                    title="How We Build High-Performance Gaming Apps"
                    steps={stepsData}
                />
            </motion.section>





            <section className="bg-[url('/images/bg-white.webp')] bg-no-repeat bg-cover bg-fixed py-16 px-3 2xl:px-0">
                <h2 className="text-center text-dark">Looking to partner with the <span className="text-primary ms-2"> best mobile game development company </span> best mobile game development company</h2>
                <div className="text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Request a Free IT Consultation{" "}
                        <span className="text-primary">
                            <Icons.BtnArrow />
                        </span>
                    </Link>
                </div>
            </section>



            <AOSWrapper>
                <TechStackSection title='Technologies That Power Our Game Development' techStackData={techStackGamingAppData} />
            </AOSWrapper>

            <section className="bg-[url('/images/bg-white.webp')] bg-no-repeat bg-cover bg-fixed py-4 px-3 2xl:px-0">
                <div className="text-center  ">
                    <h2 className="text-center text-dark">Need help choosing the <span className="text-primary ms-2">right tools for your project?</span></h2>

                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Let’s Discuss Your Stack  {" "}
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
                    <h2 className="text-center mb-6">Frequently asked questions</h2>

                    <FAQAccordion faqs={faqs} accordionName="my-accordion-3" />
                </div>
            </section>


            <section className="bg-[url('/images/bg-white.webp')] bg-no-repeat bg-cover bg-fixed py-16 px-3 2xl:px-0 text-center">
                <h2 className="text-center text-dark">Ready to Build the Next <span className="text-primary ms-2"> Big Gaming App?</span> </h2>
                <p>Seasia Infotech transforms casual mobile titles and immersive AR/VR multiplayer games into global sensations. We provide end-to-end gaming app <br /> development that captivates players and scales seamlessly across platforms. Let’s turn your vision into a worldwide hit.</p>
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