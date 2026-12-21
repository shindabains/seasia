import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import * as SwraIcons from "../swrahan-astrology-numerology-platform/simba";
import Link from "next/link";
import FlexiCard from "../components/FlexiCard";
import ProvedChips from "../components/ProvedChips";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import Feature from "../components/Feature";
import HeroSection from "../components/HeroSection";
import ProjectOverview from "../components/ui/ProjectOverview";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";


import {
    chipsData,
    caseStudiesData,
} from "../data/swrahan";


export default function Swrahan() {
    const techStackNlpConputerVisionData = [
        {
            category: "Front-end",
            items: [
                { name: "HTML5", icon: "/images/icons/html.svg" },
                { name: "CSS3", icon: "/images/icons/css.svg" },
                { name: "JavaScript", icon: "/images/icons/javaScript.svg" },
            ],
        },
         {
            category: "Framework / CMS",
            items: [
                { name: "Laravel", icon: "/images/icons/laravel.svg" },
            ],
        },
         {
            category: "Integrations",
            items: [
                { name: "PHP (Laravel)", icon: "/images/icons/laravel.svg" },
            ],
        },
         {
            category: "Database",
            items: [
                { name: "MySQL", icon: "/images/icons/mySql.svg" },
            ],
        },
         {
            category: "Authentication",
            items: [
                { name: "Sanctum", icon: "/images/icons/java.svg" },
            ],
        },
        {
            category: "Analytics",
            items: [
                { name: "Google Analytics", icon: "/images/icons/googleAnalytics.svg" },
            ],
        },
    {
            category: "Payment Gateway",
            items: [
                { name: "Razorpay", icon: "/images/icons/razorpay.svg" },
            ],
    }
        
    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/swrahan.png"
                title={`A Modern Spiritual Wellness Platform for <span class='text-primary'> Astrology, Numerology & Vastu Consultations </span>`}
                paragraph="Swrahan is a digital-first platform that brings Astrology, Numerology, Vastu Shastra, and 
                    predictive sciences into a clean, modern web experience designed to educate users, build trust, 
                    and convert intent into consultation bookings."
                buttonText="Build a High-Converting Website"
                buttonLink="/contact"
                paddingY="2xl:py-7 py-16"
            />

            {/* <div className={style.spacer.base}></div> */}
            <section className="px-2 xl:px-10">
                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Overview"
                    paragraphs={[
                        "Swrahan is a spiritual & wellness platform offering personalized guidance through expert practitioners. The website functions as both an informational portal and a conversion funnel-supporting consultation bookings and report purchases while presenting culturally rich services in a modern, accessible format."
                    ]}
                    industryLabel="INDUSTRY"
                    industryName="Spiritual & Wellness Services"
                    durationLabel="PROJECT DURATION"
                    durationValue={`8-10 weeks`}
                    mainImage="/images/swrahanOverview.png"
                />
            </section>

            <section className="bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Business Challenges</h2>
                      <p className="text-center mt-5 sm:mx-auto">Swrahan needed a platform that could:</p>
                    <Feature
                        title="Challenges Encountered"
                        linkText=""
                        linkHref=""
                        caseStudies={caseStudiesData}
                    />
                </div>
            </section>

            <section className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
                <div className="container mx-auto">
                    <div className=" backdrop-blur-lg shadow-2xl bg-black/10 px-3 2xl:p-20">
                        <h2 className="text-center text-white">
                   Solution Offered by Seasia
                        </h2>
                       
                        <p className="text-center text-white  sm:mx-auto" >Seasia delivered a scalable, conversion-led web solution aligned with Swrahan’s brand ethos:</p>
                
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={""}
                                    icon={<SwraIcons.Offered1 />}
                                    description="Designed a modern UI/UX tailored for spiritual & wellness audiences"
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={""}
                                    description="Built dedicated service pages (Astrology, Numerology, Vastu, Energy Predictions, etc.)"
                                    icon={<SwraIcons.Offered2 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={""}
                                    icon={<SwraIcons.Offered3 />}
                                    description="Implemented booking and inquiry forms to capture high-intent leads"
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item  border-[#434343]`}>
                                <FlexiCard
                                    title={""}
                                  description="Developed responsive layouts optimized for mobile and desktop"
                                    icon={<SwraIcons.Offered4 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item  `}>
                                <FlexiCard
                                   description="Embedded testimonials and expert profiles to strengthen trust and decision-making"
                                    icon={<SwraIcons.Offered5 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item  `}>
                                <FlexiCard
                                    description={`Enabled CMS-based content control (Laravel) so the team can update services, content, and pages independently`}
                                    icon={<SwraIcons.Offered6 />}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        

            <AOSWrapper>
                <TechStackSection title='Our Tech Stack' techStackData={techStackNlpConputerVisionData} />
            </AOSWrapper>
           <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
        <div className="container mx-auto">
          <div
            className={`${style.grid.base} ${
              chipsData.length > 3 ? "items-start" : "items-center"
            }`}
          >
            <div className={`${style.grid.span(5)} text-white self-stretch`}>
              <div className="sticky top-[200px] px-4">
                <h2>Features Delivered</h2>
                
               
              </div>
            </div>

            <div className={`${style.grid.span(7)} text-white `}>
              <ProvedChips data={chipsData} />
            </div>
          </div>
        </div>
      </section>

            <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-3 2xl:px-0">

                <h2 className="sm:text-center sm:max-w-[80%]  sm:mx-auto">Build a high-trust, <br /><span className="text-primary">high-conversion consulting platform with Seasia Infotech</span></h2>
               
                <p className="sm:mt-2 mb-5 w-full sm:text-center sm:max-w-[70%] mx-auto">
              From UX to CMS to booking and payment integrations, we engineer digital experiences that turn visitors into customers.
                </p>
                <div className="sm:text-center mt-7">
                    <Link href="/contact" className="btn bg-white btn-outline">
                  Schedule a Consultation Now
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
        </main>
    );
}
