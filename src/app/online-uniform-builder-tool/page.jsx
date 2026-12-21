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
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
// export const metadata = {
//     title: "Online Uniform Builder - Seasia Infotech",
//     description: "Showcase your unique, and highly creative sports uniform customization work to your customers with a fully personalized online uniform builder.",
// };

import {
    chipsData,
    caseStudiesData,
    healthcareData,


} from "../data/unifrom-builder-data";
import ProjectOverview2 from "../components/ui/ProjectOverview2";

export default function ArtificialIntelligenceConsulting() {
    const techStackOnlineUniformData = [
        {
            category: "Frontend",
            items: [
                { name: "Angular", icon: "/images/icons/angular.svg" },
            ],
        },
        {
            category: "Backend",
            items: [
                { name: "PHP", icon: "/images/icons/php.svg" },
            ],
        },
        {
            category: "Database",
            items: [
                { name: "MySQL", icon: "/images/icons/mySql.svg" },
            ],
        },
        {
            category: "Security",
            items: [
                { name: "WooCommerce Integration", icon: "/images/icons/wooCommerce.svg" },
            ],
        },
    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/uniform-new.jpg"
                split
                imageBleed
                title={`Fully Customizable<span class='text-primary'>  Effortless Design  </span>The Ultimate Team Uniform Builder`}
                paragraph="Seasia’s interactive uniform design platform empowers sports teams, clubs, and businesses to create professional-grade uniforms with ease. With our online uniform builder tool, users can apply gradients, manage colours, upload logos, and personalize fonts seamlessly. The team uniform design software integrates directly with WooCommerce, bridging design and purchase in one flow."
                item="The result:"
                paragraph1=" faster design cycles, reduced costs, brand consistency, and a scalable branding design software trusted by organizations to deliver unique team identities. "
                buttonText="Talk to our Experts"
                buttonLink="/contact"
               paddingY="2xl:py-7 py-16"
            />
            {/* <div className={style.spacer.base}></div> */}
            <section className="px-2 xl:px-10">

                <ProjectOverview2
                    title="Project Overview"
                    paragraphs={[
                        "A global sportswear brand sought a scalable online uniform builder tool that could simplify complex SVG customization for uniforms while enabling a direct design-to-order workflow.",
                        "Traditional methods made it difficult to: "
                    ]}
                    industryLabel="INDUSTRY"
                    industryName="Sports & Branding"
                    durationLabel="PROJECT DURATION"
                    durationValue="2 Year"
                    mainImage="/images/uniform2.png"
                    listItems={[
                        "Manage colours, gradients, and patterns across layered SVGs.",
                        "Enforce brand identity consistency across products.",
                        "Provide a user-friendly design platform for customers."

                    ]}
                    closingParagraph="Seasia delivered a custom team uniform design software that streamlined every step from interactive uniform design to order placement, helping businesses save time, cut costs, and scale effortlessly."

                />
            </section>
            <section className="bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Business Challenges</h2>
                    <p className="text-center mt-2">Before adopting the solution, businesses faced:</p>
                    <Feature
                        title="Business Challenge"
                        linkText=""
                        linkHref=""
                        caseStudies={caseStudiesData}
                    />

                </div>
            </section>
            <section className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed py-20" data-aos="fade-up">
                <div className="container mx-auto">
                    <div className=" backdrop-blur-lg shadow-2xl bg-black/10 px-3 2xl:p-20" data-aos="zoom-in"
                        data-aos-duration="700">
                        <h2 className="text-center text-white" data-aos="fade-down"
                            data-aos-delay="100">
                            Seasia’s Solution
                        </h2>
                        <p className="text-center text-white sm:mx-auto" data-aos="fade-up"
                            data-aos-delay="200">Seasia implemented a comprehensive, interactive uniform design platform that:</p>
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="200">
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            {" "}
                                            Enabled SVG layer-based customization with color fills, gradients, and patterns.
                                        </>
                                    }
                                    icon={<Icons.U5 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="300">
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Added custom logo upload features, team names, and font selection for personalization.
                                        </>
                                    }
                                    icon={<Icons.U6 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="400">
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Integrated with WooCommerce for uniform order management in a seamless workflow."
                                    }
                                    icon={<Icons.U7 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item  border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="500">
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Delivered a user-friendly design platform for customers with real-time previews."
                                    }
                                    icon={<Icons.U8 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item  border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="600">
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Reduced manual effort, improved theme consistency, and accelerated production cycles."
                                    }
                                    icon={<Icons.U9 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item  border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="700">
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Offered a scalable branding design software solution for sports organizations and businesses alike."
                                    }
                                    icon={<Icons.U10 />}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <AOSWrapper>
                <TechStackSection techStackData={techStackOnlineUniformData} />
            </AOSWrapper>
            <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
                <div className="container mx-auto">
                    <div
                        className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                            }`}
                    >
                        <div className={`${style.grid.span(5)} text-white self-stretch`}>
                            <h2 className="sticky top-[200px]">
                                Features Delivered
                            </h2>
                        </div>
                        <div className={`${style.grid.span(7)} text-white `}>
                            <ProvedChips data={chipsData} />
                        </div>
                    </div>
                </div>
            </section>
            <section>
                <Bulletsection {...healthcareData} />
            </section>
            <section className="bg-[url('/images/cta-bg.webp')] py-20 px-3 2xl:px-0" data-aos="fade-up">

                <h2 className="sm:text-center sm:max-w-[70%]  sm:mx-auto" data-aos="fade-up"
                    data-aos-delay="300">Reimagining Sports Identity with<span className="text-primary"> Design-to-Order Uniform Solutions</span> </h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[70%] mx-auto" data-aos="fade-up"
                    data-aos-delay="600">
                    Seasia’s online uniform creator has transformed how businesses and sports teams design and order custom uniforms. With its SVG customization tool, interactive design interface, and seamless order flow, organizations now achieve brand consistency, faster order cycles, and customer satisfaction all in one platform.
                </p>
                <p className="sm:mt-4 mb-5 w-full sm:text-center font-bold mx-auto" data-aos="fade-up"
                    data-aos-delay="900">
                    Looking for the best tool for customizing sports jerseys and uniforms online?
                </p>

                <div className="sm:text-center  mt-5" data-aos="zoom-in" data-aos-delay="1000">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Let’s Build Together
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
