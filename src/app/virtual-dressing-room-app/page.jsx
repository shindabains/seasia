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
//     title: "AR & AI-based Virtual Trial Room - Seasia Infotech",
//     description: "Revamp your eCommerce with an AR & AI-powered virtual fitting room, featuring Mix & Match, style idols, and more to enhance the shopping experience.",
// };

import {
    chipsData,
    caseStudiesData,
    healthcareData,


} from "../data/virtual-dressing-data"


export default function ArtificialIntelligenceConsulting() {
    const techStackvirtualDressingData = [
        {
            category: "Frontend",
            items: [
                { name: "React.js", icon: "/images/icons/react-native.svg" },
            ],
        },
        {
            category: "AR / 3D Rendering",
            items: [
                { name: "", icon: "/images/icons/webGl.svg" },
                { name: "Three.js", icon: "/images/icons/three.svg" },
            ],
        },
        {
            category: "Backend",
            items: [
                { name: "Python", icon: "/images/icons/python.svg" },
            ],
        },
        {
            category: "Database",
            items: [
                { name: "PostgreSQL", icon: "/images/icons/postgresql.svg" },
            ],
        },
        {
            category: "Cloud Infrastructure",
            items: [
                { name: "", icon: "/images/icons/aws.svg" },
            ],
        },
        {
            category: "Integrations",
            items: [
                { name: "REST APIs", icon: "/images/icons/restApi.svg" },
                { name: "Microservices Architecture", icon: "/images/icons/microServicesArchitecture.svg" },
            ],
        },
    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/port-virtual-new.jpg"
                split
                imageBleed
                title={`Try Before You Buy – <span class='text-primary'> Transforming Online Fashion </span> with Augmented Reality`}
                paragraph="At the cutting edge of fashion retail technology, Seasia Infotech collaborated with a leading e-commerce brand to build a virtual dressing room app that redefines the online shopping experience. This AR clothing try-on app empowers users to try garments virtually seeing how outfits look and fit on their body in real time."
                buttonText="Meet Our AR Team"
                //item="The result:"
                paragraph1="By merging AR, 3D rendering, and AI-powered fitting algorithms, this virtual try-on solution brings personalization and confidence to every purchase."
                buttonLink="/contact"
                paddingY="2xl:py-7 md:py-16 py-6"
            />
            {/* <div className={style.spacer.base}></div> */}
            <section className="2xl:px-2 lg:px-4 px-6 xl:px-10">
                {/* ===== Desktop/Laptop View (Your original layout) ===== */}

                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Project Overview"
                    paragraphs={[
                        "In the dynamic world of online fashion, customer confidence and product fit are key to driving sales and reducing returns. Our client faced a critical challenge: shoppers couldn’t visualize how clothes would look on them, leading to low purchase intent and high return volumes.",
                        "Seasia Infotech developed a 3D virtual try-on software that integrates seamlessly into web and mobile shopping platforms. Using AR-based try-on technology, it overlays garments onto real-time images or camera feeds, giving customers a true-to-life visualization before buying.",
                        "The result? A powerful virtual fitting room solution that bridges the gap between physical and digital shopping experiences.",
                    ]}
                    industryLabel="INDUSTRY"
                    industryName="Fashion /
E-commerce /
Retail Tech"
                    durationLabel="PROJECT DURATION"
                    durationValue={`February 2025
– Ongoing
Enhancements`}
                    mainImage="/images/dress.png"
                />
            </section>

            <section className="bg-[url('/images/feature-bg.webp')] bg-no-repeat 2xl:py-20 lg:py-10 py-6 2xl:bg-cover bg-contain">
                <div className="2xl:py-20 lg:py-12 py-8 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Project Scope & Challenges</h2>
                    <p className="text-center mt-2 sm:mx-auto sm:max-w-[60%]">The client envisioned a virtual dressing room app capable of achieving this through custom e-commerce app development enhanced with AR fashion technology and AI-based body mapping algorithms.</p>
                    <Feature
                        title="Business Challenge"
                        linkText=""
                        linkHref=""
                        caseStudies={caseStudiesData}
                    />

                </div>
            </section>
            <section className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed 2xl:py-20 md:py-10 py-8" data-aos="fade-up">
                <div className="container mx-auto">
                    <div className=" backdrop-blur-lg shadow-2xl bg-black/10 px-3 2xl:p-20" data-aos="zoom-in"
                        data-aos-duration="700">
                        <h2 className="text-center text-white" data-aos="fade-down"
                            data-aos-delay="100">
                            Seasia’s Solution
                        </h2>
                        <p className="text-center text-white  sm:mx-auto" data-aos="fade-up"
                            data-aos-delay="200">Seasia Infotech engineered an advanced AR-Based Shopping App that transforms how users experience online fashion. Built with precision and creativity, our virtual try-on technology includes:</p>
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="200">
                                <FlexiCard
                                    title={"Real-Time AR Try-On"}
                                    description={
                                        <>
                                            {" "}
                                            Garments are superimposed onto the user’s image or live camera feed using Augmented Reality and 3D rendering-offering realistic visuals and motion-adaptive fitting.
                                        </>
                                    }
                                    icon={<Icons.VD5 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="400">
                                <FlexiCard
                                    title={"Body Measurement & Size Mapping"}
                                    description={
                                        <>
                                            Integrated AI algorithms analyze body structure to recommend the perfect size and fit, minimizing post-purchase returns.
                                        </>
                                    }
                                    icon={<Icons.VD6 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="600">
                                <FlexiCard
                                    title={"3D Garment Rendering"}
                                    description={
                                        <>
                                            Developed using Three.js and WebGL, the system generates detailed fabric textures and realistic folds to replicate the in-store experience.                                    </>
                                    }
                                    icon={<Icons.VD7 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item  border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="800">
                                <FlexiCard
                                    title={"Seamless E-commerce Integration"}
                                    description={
                                        <>
                                            Synchronized with product catalogs, inventory, and pricing data in real time delivering a connected shopping journey from try-on to checkout.                                 </>
                                    }
                                    icon={<Icons.VD8 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item  border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="1000">
                                <FlexiCard
                                    title={"Mix & Match Outfits"}
                                    description={
                                        <>
                                            Users can experiment with multiple garments, accessories, or styles to visualize complete looks before purchasing.                                    </>
                                    }
                                    icon={<Icons.VD9 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item  border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="1200">
                                <FlexiCard
                                    title={"Social Sharing & Save Options"}
                                    description={
                                        <>
                                            Enables users to save and share virtual outfits with friends or on social media, enhancing engagement and word-of-mouth marketing.                                       </>
                                    }
                                    icon={<Icons.VD10 />}
                                />
                            </div>



                        </div>
                    </div>
                </div>
            </section>
            {/* <section className="py-20 bg-[url('/images/faqBack.webp')] ">
                <div className="container mx-auto text-center">
                    <h2>Our Technology Stack</h2>
                   
                    <div className="mt-5 sm:mt-10 px-3 2xl:px-0">
                        <Image
                            src="/images/port-vd.svg"
                            alt="Tech Ecosystem"
                            className="mx-auto w-full"
                            width={1200}
                            height={600}
                        />
                    </div>
                </div>
            </section> */}

            <AOSWrapper>
                <TechStackSection title="Our Technology Stack" techStackData={techStackvirtualDressingData} />
            </AOSWrapper>
            <section>
                <Bulletsection {...healthcareData} />
            </section>
            <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-6 2xl:px-0" data-aos="fade-up">

                <h2 className="sm:text-center sm:max-w-[90%]  sm:mx-auto" data-aos="fade-up"
                    data-aos-delay="300">Immersive Shopping,<span className="text-primary"> Powered by AR</span> </h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[80%] mx-auto" data-aos="fade-up"
                    data-aos-delay="600">
                    The Virtual Dressing Room App, designed and developed by Seasia Infotech, stands as one of the most innovative Augmented Reality Fashion Apps in the industry. By blending AI, AR, and advanced rendering, we’ve built a virtual try-on solution that transforms how shoppers discover, experiment, and buy fashion online.
                </p>
                <p className="sm:mt-4 mb-5 w-full sm:text-center  mx-auto" data-aos="fade-up"
                    data-aos-delay="900">From personalized sizing to interactive styling, Seasia’s AR fashion app development services enable brands to offer more than just convenience-they deliver experience.</p>

                <p className="sm:mt-4 mb-5 w-full sm:text-center font-bold mx-auto" data-aos="fade-up"
                    data-aos-delay="1200">
                    Ready to redefine your retail journey?
                </p>

                <div className="sm:text-center  mt-5" data-aos="zoom-in" data-aos-delay="1400">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Chat with Us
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
