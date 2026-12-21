import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import Link from "next/link";
import Image from "next/image";
import FeatureList from "../components/FeatureList";
import FlexiCard from "../components/FlexiCard";
import ProvedChips from "../components/ProvedChips";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import Feature from "../components/Feature";
import HeroSection from "../components/HeroSection";
import Bulletsection from "../components/Bulletsection";
import ProjectOverview from "../components/ui/ProjectOverview";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
// export const metadata = {
//     title: "Mesusu App Security Assessment - Seasia ",
//     description: "Seasia secured MeSusu’s fintech app with end-to-end security testing, fixing 12 vulnerabilities and achieving 100% GDPR compliance before launch.",
// };

import {
    chipsData,
    caseStudiesData,
    healthcareData,


} from "../data/mesusu-data"
import SecurityContentBlock from "../components/SecurityContentBlock";

export default function ArtificialIntelligenceConsulting() {
    const techStackMesusAppData = [
        {
            category: "Programming Languages",
            items: [
                { name: "Kotlin (Android)", icon: "/images/icons/kotlin.svg" },
                { name: "Swift (iOS)", icon: "/images/icons/swift.svg" },
            ],
        },
        {
            category: "Backend",
            items: [
                { name: "", icon: "/images/icons/nodejs.svg" },
                { name: "", icon: "/images/icons/express.svg" },
                { name: "MongoDB", icon: "/images/icons/mongodb.svg" },
            ],
        },
        {
            category: "Authorization",
            items: [
                { name: "JWT tokens", icon: "/images/icons/jwtTokens.svg" },
                { name: "Device Biometrics", icon: "/images/icons/deviceBiometrics.svg" },
            ],
        },
        {
            category: "Security Tooling",
            items: [
                { name: "Burp Suite", icon: "/images/icons/burp.svg" },
                { name: "MobSF", icon: "/images/icons/mobsf.svg" },
                { name: "OWASP ZAP", icon: "/images/icons/owasp.svg" },
                { name: "Postman", icon: "/images/icons/postman.svg" },
                { name: "GDPR checklist", icon: "/images/icons/gdpr.svg" },
            ],
        },
    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/port-mesusu-new.jpg"
                split
                imageBleed
                title={`Enabling Smart Savings 
with <span class='text-primary'> End-to-End App Security </span> Assessment for MeSusu`}
                paragraph="How Seasia Infotech helped a goal-based savings app launch with zero open vulnerabilities and full GDPR readiness.
"
                //item="The result:"
                //paragraph1="By merging AR, 3D rendering, and AI-powered fitting algorithms, this virtual try-on solution brings personalization and confidence to every purchase."
                buttonLink="/contact"
                buttonText={"Protect Your App — Start Now"}
                paddingY="2xl:py-7 py-16"
            />
            {/* <div className={style.spacer.base}></div> */}

            <section className="px-2 xl:px-10">
                {/* ===== Desktop/Laptop View (Your original layout) ===== */}
                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Project Overview"
                    paragraphs={[
                        "MeSusu makes disciplined saving simple. Users set a goal (school fees, emergencies, trips), deposit small amounts every day, and unlock bonuses on completion – all without needing a bank account thanks to mobile-money integration. With financial data and personal identifiers flowing through the app, security testing for mobile apps and regulatory compliance were mission-critical."
                    ]}
                    industryLabel="INDUSTRY"
                    industryName="Fintech "
                    durationLabel="PROJECT DURATION"
                    durationValue={`6 Weeks`}
                    mainImage="/images/mesusu.png"
                />
            </section>

            <section className="bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Key Challenges the Business Faced</h2>
                    <p className="text-center mt-2 sm:mx-auto sm:max-w-[60%]">MeSusu asked Seasia Infotech to run an accelerated, end-to-end security test cycle that would identify gaps, guide fast fixes, and prove compliance to investors and regulators.</p>
                    <Feature
                        title="Business Challenge"
                        linkText=""
                        linkHref=""
                        caseStudies={caseStudiesData}
                    />
                </div>
            </section>
            <SecurityContentBlock />

            <AOSWrapper>
                <TechStackSection title='Our Technology Stack' techStackData={techStackMesusAppData} />
            </AOSWrapper>
            <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
                <div className="container mx-auto">
                    <div
                        className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                            }`}
                    >
                        <div className={`${style.grid.span(5)} text-white self-stretch`}>
                            <div className="sticky top-[200px]">
                                <h2 >
                                    Results Delivered
                                </h2>
                            </div>
                        </div>
                        <div className={`${style.grid.span(7)} text-white`}>
                            <ProvedChips data={chipsData} />
                        </div>
                    </div>
                </div>
            </section>
            <section>
                <Bulletsection {...healthcareData} />
            </section>
            <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-3 2xl:px-0">

                <h2 className="sm:text-center sm:max-w-[90%]  sm:mx-auto">Ready to Bulletproof Your<span className="text-primary"> Fintech App? </span> </h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[80%] mx-auto">
                    Seasia’s mobile app development security engineers can embed with your team, hunt for vulnerabilities, and shepherd fixes, fast. Let’s safeguard your next release.
                </p>


                {/* <p className="sm:mt-4 mb-5 w-full sm:text-center font-bold mx-auto">
                   Ready to redefine your retail journey?
                </p> */}

                <div className="sm:text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Speak to Specialists <span className="text-primary">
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
        </main>
    );
}
