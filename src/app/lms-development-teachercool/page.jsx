import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import * as Teachercoolicons from "./teachercoolicons";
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


import {
    chipsData,
    caseStudiesData,
    healthcareData,


} from "../data/teachercool";
import Bulletsection from "../components/Bulletsection";
import { Heading3 } from "lucide-react";


export default function ArtificialIntelligenceConsulting() {
    const techStackNlpConputerVisionData = [
        {
            category: "Frontend",
            items: [
                { name: "Typescript", icon: "/images/icons/typescript.svg" },
                { name: "React.js", icon: "/images/icons/react-native.svg" },
                { name: "Next.js", icon: "/images/icons/nextjs.svg" },
                { name: "Tailwind CSS", icon: "/images/icons/tailwindcss.svg" },
                
            ],
        },
        {
            category: "Backend",
            items: [
                { name: "Node.js", icon: "/images/icons/nodejs.svg" },
                { name: "Express.js", icon: "/images/icons/express.svg" },
                { name: "Microservices Architecture", icon: "/images/icons/microServicesArchitecture.svg" },
               
            ],
        },
        {
            category: "Database",
            items: [
                { name: "MongoDB", icon: "/images/icons/mongodb.svg" },
                { name: "PostgreSQL", icon: "/images/icons/postgresql.svg" },
            ],
        },
        {
            category: "Cloud & DevOps",
            items: [
                { name: "AWS", icon: "/images/icons/aws.svg" },
                { name: "S3", icon: "/images/icons/s3.svg" },
                { name: "CloudFront", icon: "/images/icons/cloudFront.svg" },
                { name: "Docker", icon: "/images/icons/docker.svg" },
                { name: "Kubernetes", icon: "/images/icons/kubernetes.svg" },
               
               
            ],
        },
        {
            category: "Integrations",
            items: [
                { name: "Razorpay", icon: "/images/icons/razorpay.svg" },
                { name: "Video Encoding & Compression Services", icon: "" },
            ],
        },
    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/ai-powered-doc.png"
                title={`Transforming Digital Learning: A Scalable LMS <span class='text-primary'> Built by Seasia for TeacherCool </span>`}
                paragraph="TeacherCool partnered with Seasia Infotech to build a next-generation e-learning ecosystem that seamlessly connects students, educators, and administrators. The goal was to replace a fragmented learning workflow with a unified, scalable, and monetizable LMS platform capable of hosting 200+ courses, powering real-time engagement, and supporting long-term growth in the EdTech space. "

                buttonText="EdTech Solutions by Seasia"
                buttonLink="/contact"
                paddingY="2xl:py-7 py-16"
                blurEffect=""
            />
            {/* <div className={style.spacer.base}></div> */}
            <section className="px-2 xl:px-10">

                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Overview"
                    paragraphs={[
                        "TeacherCool is an e-learning platform designed to deliver structured digital learning experiences across IT and non-IT domains. Before partnering with Seasia, the platform relied on a scattered set of tools, such as WhatsApp, Google Drive, PDFs, Zoom sessions, making content delivery inconsistent and operationally inefficient. ",
                        "The mandate was clear: build a comprehensive LMS ecosystem where educators can upload, manage, and monetize content, while learners can seamlessly browse courses, subscribe, interact with instructors, complete assessments, and earn certifications – all on a single platform."
                    ]}


                    industryLabel="INDUSTRY"
                    industryName="EdTech"
                    durationLabel="PROJECT DURATION"
                    durationValue={`9 Months`}
                    mainImage="/images/teachercool.png"
                />


            </section>



            <section className="bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Project Scope & Challenges </h2>
                    <p className="text-center mt-2">TeacherCool faced multiple challenges typical of LMS platforms scaling for modern digital learning</p>
                    <Feature
                        title="Challenges Encountered"
                        linkText=""
                        linkHref=""
                        caseStudies={caseStudiesData}
                    />
                    <p className="text-center mt-5">TeacherCool needed a future-ready, modular architecture capable of scaling across regions and content formats.</p>
                </div>
            </section>
            <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
                <div className="container mx-auto">
                    <div
                        className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                            }`}
                    >
                        <div className={`${style.grid.span(5)} text-white   self-stretch`}>
                            <div className="sticky top-[200px]">
                                <h2 >
                                Seasia’s Solution
                                </h2>
                                <p className="mt-3 text-white/90 text-lg sm:max-w-[65%]">
                                Seasia delivered a full-scale LMS and marketplace engineered for performance, monetization, and learner engagement.
                                </p>
                            </div>

                        </div>
                        <div className={`${style.grid.span(7)} text-white `}>
                            <ProvedChips data={chipsData} />
                        </div>
                    </div>
                </div>
            </section>
            <AOSWrapper>
                <TechStackSection title='Technology Stack' techStackData={techStackNlpConputerVisionData} />
            </AOSWrapper>
            <section className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
                <div className="container mx-auto">
                    <div className=" backdrop-blur-lg shadow-2xl bg-black/10 px-3 2xl:p-20">
                        <h2 className="text-center text-white">
                        Results & Achievements
                        </h2>
                        {/* <p className="text-center sm:mx-auto font-bold text-white">A Class 1 Medical Device – Your Personal Digital Therapist</p> */}
                        <p className="text-center text-white  sm:mx-auto" >The new TeacherCool LMS delivered measurable improvements across user experience, platform scalability, and business outcomes.</p>
                     
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Operational Efficiency"}
                                    icon={<Teachercoolicons.Teacher1 />}
                                    options={[
                                        "Consolidated previously scattered workflows into a unified digital ecosystem ",
                                        "Significant reduction in administrative overhead for educators and admins ",
                                    ]}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Enhanced Monetization"}
                                    options={[
                                        "Automated commission distribution ",
                                        "Clear earning dashboards ",
                                        "Increased educator adoption due to transparent revenue systems ",
                                    ]}
                                    icon={<Teachercoolicons.Teacher2 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Superior User Experience "}
                                    options={[
                                        "Structured learning paths  ",
                                        "Real-time communication between students and tutors  ",
                                        "Faster course discovery through optimized search  ",
                                    ]}
                                    icon={<Teachercoolicons.Teacher3 />}
                                />
                            </div>

                            <div className={`${style.grid.span(6)} text-white legacy-item  border-[#434343]`}>
                                <FlexiCard
                                    title={"High Scalability & Performance"}
                                   options={[
                                    "A large library of media-rich courses  ",
                                    "Thousands of concurrent learners ",
                                    "Rapid onboarding of new educators ",
                                   ]}
                                    icon={<Teachercoolicons.Teacher4 />}
                                />
                            </div>
                            <div className={`${style.grid.span(6)} text-white legacy-item  `}>
                                <FlexiCard
                                    title={"Improved Learning Outcomes "}
                                    options={[
                                        "Assessments and quizzes to reinforce learning ",
                                        "Continuous progress tracking for learners ",
                                        "Real-world project submissions for practical experience ",
                                        "A more engaging and outcome-driven learning journey ",
                                    ]}
                                    icon={<Teachercoolicons.Teacher5 />}
                                />
                            </div>
                        </div>
                        <div>
                            <p className="text-white sm:mx-auto sm:text-center mt-2 sm:mt-16">TeacherCool now operates as a competitive EdTech marketplace capable of expanding globally.</p>
                        </div>
                    </div>
                </div>
            </section>
        


            <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-3 2xl:px-0">

                <h2 className="sm:text-center sm:max-w-[70%]  sm:mx-auto">Build the Future of Learning with a <span className="text-primary"> Scalable, High-Impact LMS</span></h2>
               
                <p className="sm:mt-2 mb-5 w-full sm:text-center sm:max-w-[70%] mx-auto">
                Whether you're creating an LMS, a content marketplace, or a full EdTech ecosystem, Seasia Infotech delivers scalable, secure, and user-centric solutions that empower digital learning at any scale.
                </p>
                <div className="sm:text-center mt-7">
                    <Link href="/contact" className="btn bg-white btn-outline">
                    Discuss Your EdTech Vision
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
