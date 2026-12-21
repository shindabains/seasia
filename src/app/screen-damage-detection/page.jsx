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
import Boldresult from "../components/Boldresult";
import ProjectOverview from "../components/ui/ProjectOverview";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
// export const metadata = {
//     title: "AI-Powered Screen Damage Detection - Seasia Infotech",
//     description: "Automatically detect screen damage with Blimp app's Screen Damage Detection System using a CNN-based AI model built on TensorFlow for precise results.",
// };

import {
    chipsData,
    caseStudiesData,
    healthcareData,


} from "../data/screen-data";
import Bulletsection from "../components/Bulletsection";


export default function ArtificialIntelligenceConsulting() {
    const techStackScreenDamageData = [
        {
            category: "Frontend",
            items: [
                { name: "CCD Cameras", icon: "/images/icons/ccdCamera.svg" },
                { name: "Image Preprocessing Techniques", icon: "/images/icons/imgPreprocessing.svg" },
            ],
        },
        {
            category: "Backend",
            items: [
                { name: "Deep Learning", icon: "/images/icons/deepLearning.svg" },
                { name: "Computer Vision Models (CNNs)", icon: "/images/icons/computerVision.svg" },
            ],
        },
        {
            category: "APIs / Services",
            items: [
                { name: "Nanonets API", icon: "/images/icons/nanonet.svg" },
                { name: "OCR Integration", icon: "/images/icons/ocrIntegration.svg" },
            ],
        },
        {
            category: "Data Processing",
            items: [
                { name: "RGB → HSI", icon: "/images/icons/rgbHsi.svg" },
                { name: "Noise Reduction", icon: "/images/icons/noiseReduction.svg" },
                { name: "Angle & Lighting Correction", icon: "/images/icons/angleLighting.svg" },
            ],
        },
    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/screenn-new.jpg"
                split
                imageBleed
                title={`Automated<span class='text-primary'> Screen Damage Detection  </span> for Smartphones`}
                paragraph="Seasia Infotech partnered with a leading refurbished phone enterprise to design an AI-based mobile screen inspection for refurbishment that streamlines quality control for warehouses and repair centers. The client aimed to replace error-prone manual inspections with a mobile screen grading system powered by computer vision, multi-angle CCD imaging, and deep learning models."

                item="The goal:"
                paragraph1="achieve 90%+ accurate phone screen crack detection, reduce operational costs, and scale mobile device quality control across thousands of devices.  "
                buttonText="Schedule a Call"
                buttonLink="/contact"
                paddingY="2xl:py-7 py-16"
            />
            {/* <div className={style.spacer.base}></div> */}
            <section className="px-2 xl:px-10">
                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Project Overview"
                    paragraphs={[
                        "The refurbished device market suffers from delays and inconsistencies in manual phone repair inspection systems. Inspectors often miss micro-cracks or grade severity inconsistently, leading to disputes, returns, and slow refurbishment cycles.",
                        "Seasia Infotech developed a deep learning screen damage detection solution designed as a scalable automated phone screen crack detection system for warehouses. The system combines multi-angle phone inspection systems, RGB → HSI transformations, and CNN-based object detection systems for smartphone screen defects to accurately classify cracks into minor, moderate, and severe categories.  ",
                    ]}
                    industryLabel="INDUSTRY"
                    industryName="Insurance"
                    durationLabel="PROJECT DURATION"
                    durationValue={`4–6 Months`}
                    mainImage="/images/screenn2.png"
                />
            </section>
            <section className="bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Project Scope & Challenges</h2>
                    <p className="text-center sm:mx-auto sm:max-w-[60%] mt-2">The client needed a mobile device quality control solution to automate screen defect detection across different models and volumes, overcoming manual inspection limits.</p>
                    <Feature
                        title="Business Challenge"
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
                            Seasia’s Solution
                        </h2>
                        <p className="text-center text-white  sm:mx-auto sm:max-w-[70%]" >By engineering an AI-driven mobile device repair automation platform through its Artificial Intelligence services , Seasia transformed phone inspection into a fast, scalable process.</p>
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            <span className="fobt-bold">Multi-Angle CCD Camera System for Phone Screen Inspection</span> to capture every defect
                                        </>
                                    }
                                    icon={<Icons.Screen5 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            <span className="fobt-bold">RGB → HSI Color Transformation</span>  to enhance defect visibility.
                                        </>
                                    }
                                    icon={<Icons.Screen6 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            <span className="fobt-bold">Deep Learning & Object Detection</span>  models for detecting minor, moderate, and major screen damage automatically.
                                        </>
                                    }
                                    icon={<Icons.Screen7 />}
                                />
                            </div>

                            <div className={`${style.grid.span(6)} text-white legacy-item`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            <span className="fobt-bold">Customizable Training Tools </span> allowing clients to upload datasets for new models.
                                        </>
                                    }
                                    icon={<Icons.Screen9 />}
                                />
                            </div>
                            <div className={`${style.grid.span(6)} text-white legacy-item`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            <span className="fobt-bold">Automated Mobile Screen Grading System</span> for severity classification
                                        </>
                                    }
                                    icon={<Icons.Screen10 />}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <AOSWrapper>
                <TechStackSection title="Technology Stack" techStackData={techStackScreenDamageData} />
            </AOSWrapper>

            <section>
                <Bulletsection {...healthcareData} />
            </section>
            <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-3 2xl:px-0">

                <h2 className="sm:text-center   sm:mx-auto">Transforming<span className="text-primary"> Refurbished Phone Quality</span> Control with AI </h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[70%] mx-auto">
                    Seasia’s automated screen inspection demonstrates how mobile screen damage detection powered by AI can reshape the used phone refurbishment technology sector. By combining deep learning, multi-angle phone inspection systems, and customizable training datasets, Seasia delivered a solution that accelerates inspections, boosts accuracy, and ensures consistent grading at scale.
                </p>

                <div className="sm:text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Connect with Our Team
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
