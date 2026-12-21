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
import ProjectOverview from "../components/ui/ProjectOverview";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
export const metadata = {
    title: "Spellquiz Vocabulary Builder App - Edtech | Seasia Infotech",
    description: "SpellQuiz is a Vocabulary Builder App with online spelling games and tests for kids and adults, guided by a smart, student-led learning program.",
};

import {
    chipsData,
    caseStudiesData,
    healthcareData,


} from "../data/spelling-data";
import Bulletsection from "../components/Bulletsection";


export default function ArtificialIntelligenceConsulting() {
    const techStackVocabularyData = [
        {
            category: "Framework",
            items: [
                { name: "Zend", icon: "/images/icons/zend.svg" },
            ],
        },
        {
            category: "Server",
            items: [
                { name: "Amazon EC2", icon: "/images/icons/amazonEc2.svg" },
            ],
        },
        {
            category: "ORM",
            items: [
                { name: "Doctrine", icon: "/images/icons/doctrine.svg" },
            ],
        },
    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/spelling-new.jpg"
                split
                imageBleed
                imageClass="object-cover object-right"
                title={`Enhancing<span class='text-primary'> English Proficiency </span> Through Online Spelling Tests`}
                paragraph="A dynamic Online Spelling Platform offering engaging spelling games and tests for children and adults through a progressive, student-led curriculum."

                // item="The result:"
                // paragraph1="A dynamic Online Spelling Platform offering engaging spelling games and tests for children and adults through a progressive, student-led curriculum. "
                buttonText="Get Started"
                buttonLink="/contact"
                paddingY="2xl:py-7 py-16"
            />
            {/* <div className={style.spacer.base}></div> */}
            <section className="px-2 xl:px-10">

                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="About SpellQuiz"
                    paragraphs={[
                        "SpellQuiz, an online spelling program, is a perfect example of effective educational software development. The vocabulary builder app is designed to spark a lasting passion for spelling and vocabulary in learners of all ages. By uniting time-tested teaching methods with a progressive, student-led curriculum through online spelling tests, SpellQuiz transforms language acquisition into an engaging, high-impact experience that encourages curiosity, confidence, and real-world mastery of English. This project showcases practical EdTech mobile solutions and a robust vocabulary learning app approach.  ",
                    ]}
                    industryLabel="INDUSTRY"
                    industryName="EdTech / 
E-learning"
                    durationLabel="PROJECT DURATION"
                    durationValue={`8 Months`}
                    mainImage="/images/spell3.png"
                />


            </section>



            <section className="bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Challenges Encountered</h2>
                    {/* <p className="text-center mt-2">Traditional gifting processes were fragmented and time-consuming. The client wanted to overcome challenges such as:</p> */}
                    <Feature
                        title="Challenges Encountered"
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
                            Our Approach & Proposed Solutions
                        </h2>
                        {/* <p className="text-center text-white  sm:mx-auto sm:max-w-[70%]" >Seasia developed a scalable on-demand gifting app development solution, designed to transform online gifting into a smooth, modern experience. Our approach included:</p> */}
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="200">
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Elevated phonetic comprehension through engaging, real-time listening exercises and online spelling tests.
                                        </>
                                    }
                                    icon={<Icons.Spell5 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="300">
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Reinforced language skills with dynamic, context-based learning modules in spelling games online.
                                        </>
                                    }
                                    icon={<Icons.Spell6 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="400">
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Implemented Amazon EC2 to ensure uninterrupted service and ironclad security through custom software development.
                                        </>
                                    }
                                    icon={<Icons.Spell7 />}
                                />
                            </div>

                            <div className={`${style.grid.span(6)} text-white legacy-item`} data-aos="fade-up"
                                data-aos-delay="500">
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Continuous feedback loops through spelling test quizzes that empower learners and educators alike.
                                        </>
                                    }
                                    icon={<Icons.Spell8 />}
                                />
                            </div>
                            <div className={`${style.grid.span(6)} text-white legacy-item`} data-aos="fade-up"
                                data-aos-delay="600">
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Added personalization and recommendation features typical of an AI-powered vocabulary app to improve learner outcomes and engagement.
                                        </>
                                    }
                                    icon={<Icons.Spell9 />}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <AOSWrapper>
                <TechStackSection title="Our Technology Stack" titleDescription="Seasia Infotech laid a solid technological foundation by employing an industry-leading technology stack for edtech software development, enabling scalable vocabulary app development and sturdy backend performance for the Online Spelling Platform." techStackData={techStackVocabularyData} />
            </AOSWrapper>
            <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
                <div className="container mx-auto">
                    <div
                        className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                            }`}
                    >
                        <div className={`${style.grid.span(5)} text-white   self-stretch`}>
                            <div className="sticky top-[200px]">
                                <h2 >
                                    Key Features Our <br /> Team Developed
                                </h2>

                            </div>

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
            <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-3 2xl:px-0" data-aos="fade-up">

                <h2 className="sm:text-center sm:max-w-[70%] sm:mx-auto" data-aos="fade-up"
                    data-aos-delay="300">Shape the<span className="text-primary"> Future of Learning</span> with Seasia </h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[70%] mx-auto" data-aos="fade-up"
                    data-aos-delay="600">
                    Accelerate your journey to educational excellence with a trusted technology partner and top-notch mobile app development services. If you’re wondering how to build a vocabulary learning app or want a tailored AI-powered vocabulary app or a spaced repetition app development roadmap, we can help from ideation through deployment.
                </p>
                <p className="sm:mt-4 mb-5 w-full sm:text-center font-bold mx-auto" data-aos="fade-up"
                    data-aos-delay="900">
                    Ready to Build Your Next EdTech Solution?
                </p>

                <div className="sm:text-center mt-5" data-aos="zoom-in" data-aos-delay="1200">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Connect with us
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
