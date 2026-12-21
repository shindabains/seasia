import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import * as Teachercoolicons from "../enterprise-communication-app-development/connecticons";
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


} from "../data/connect";
import Bulletsection from "../components/Bulletsection";
import { Heading3 } from "lucide-react";


export default function ArtificialIntelligenceConsulting() {
    const techStackNlpConputerVisionData = [
        {
            category: "Frontend",
            items: [
                { name: "React.js", icon: "/images/icons/react-native.svg" },
                { name: "Typescript", icon: "/images/icons/typescript.svg" },
              
               
                
            ],
        },
        {
            category: "Backend",
            items: [
                { name: "Node.js", icon: "/images/icons/nodejs.svg" },
                { name: "Express.js", icon: "/images/icons/express.svg" },
                { name: "AWS", icon: "/images/icons/aws.svg" },
               
            ],
        },
        {
            category: "Database",
            items: [
                { name: "MongoDB", icon: "/images/icons/mongodb.svg" },
                { name: "DynamoDB", icon: "/images/icons/dynamoDB.svg" },
            ],
        },
        {
            category: "Real-Time Communication",
            items: [
                { name: "Pusher", icon: "/images/icons/pusher.svg" },
              
               
            ],
        },
        {
            category: "Authentication & Security",
            items: [
                { name: "OAuth 2.0", icon: "/images/icons/authentication.svg" },
                { name: "JW T", icon: "/images/icons/jwt.svg" },
                { name: "Biometric Authentication", icon: "/images/icons/biometric.svg" },
            ],
        },
        {
            category: "Additional Services",
            items: [
                { name: "Cloud Storage", icon: "/images/icons/cloudStorage.svg" },
                { name: "Push Notifications", icon: "/images/icons/pushNotification.svg" },
            ],
        },
    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/connectbanner-new.jpg"
                split
                imageBleed
                title={`A Secure, Branded Enterprise Communication  <span class='text-primary'> Platform for Modern Organizations</span>`}
                paragraph="This confidential project is a custom-built enterprise communication mobile app designed to help organizations centralize communication, strengthen internal culture, and improve engagement across teams and communities. Built with scalability, security, and customization at its core, the platform enables seamless content sharing, monitored messaging, and resource management within a single, branded ecosystem. "
                buttonText="Build Enterprise Communications"
                buttonLink="/contact"
                paddingY="2xl:py-7 py-16"
                blurEffect="sm:backdrop-blur-[35px] bg-white/10"
            />
            {/* <div className={style.spacer.base}></div> */}
            <section className="px-2 xl:px-10">

                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Overview"
                    paragraphs={[
                        "The project was envisioned as a next-generation enterprise communication platform that goes beyond traditional chat tools. The objective was to create a centralized, secure, and customizable application where organizations could share content, communicate internally, and foster community engagement without relying on fragmented third-party tools. ",
                        "The platform supports branded organizational groups, structured sub-groups, secure messaging, and centralized resources, enabling enterprises to communicate with clarity and control at scale."
                    ]}


                    industryLabel="INDUSTRY"
                    industryName="Communication & Media"
                    durationLabel="PROJECT DURATION"
                    durationValue={`Ongoing`}
                    mainImage="/images/connect.png"
                />


            </section>



            <section className="bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Project Scope & Challenges </h2>
                    <p className="text-center mt-2">Organizations today face several challenges when managing internal communication:</p>
                    <Feature
                        title="Challenges Encountered"
                        linkText=""
                        linkHref=""
                        caseStudies={caseStudiesData}
                    />
                    <p className="text-center mt-5 sm:max-w-[65%] sm:mx-auto">The challenge was to design and build a secure, enterprise-grade internal communication app that could be customized per organization while remaining scalable, compliant, and easy to adopt. </p>
                </div>
            </section>
            <section className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
                <div className="container mx-auto">
                    <div className=" backdrop-blur-lg shadow-2xl bg-black/10 px-3 2xl:p-20">
                        <h2 className="text-center text-white">
                        Seasia’s Solution
                        </h2>
                        {/* <p className="text-center sm:mx-auto font-bold text-white">A Class 1 Medical Device – Your Personal Digital Therapist</p> */}
                        <p className="text-center text-white  sm:mx-auto" >Seasia Infotech engineered a custom enterprise communication mobile app tailored to organizational needs:</p>
                     
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={""}
                                   
                                    icon={<Teachercoolicons.Teacher1 />}
                                    description="Developed a fully branded communication experience for each organization"
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={""}
                                    description="Enabled secure one-to-one and one-to-many messaging with monitoring controls "
                                    icon={<Teachercoolicons.Teacher2 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    description="Built structured group and sub-group hierarchies for targeted communication "
                                    icon={<Teachercoolicons.Teacher3 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item  border-[#434343]`}>
                                <FlexiCard
                                    title={""}
                                  description="Centralized organizational resources including documents, media, and announcements  "
                                    icon={<Teachercoolicons.Teacher4 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item  `}>
                                <FlexiCard
                                   description="Designed a scalable, cloud-native architecture to support multiple organizations  "
                                    icon={<Teachercoolicons.Teacher5 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item  `}>
                                <FlexiCard
                                    description={`Integrated analytics to track engagement, message delivery, and usage patterns  `}
                                    icon={<Teachercoolicons.Teacher6 />}
                                />
                            </div>
                        </div>
                        <div>
                            <p className="text-white sm:mx-auto sm:text-center mt-2 sm:mt-16">The solution ensures controlled communication, improved transparency, and stronger internal engagement.</p>
                        </div>
                    </div>
                </div>
            </section>
        

            <AOSWrapper>
                <TechStackSection title='Technology Stack' techStackData={techStackNlpConputerVisionData} />
            </AOSWrapper>
          
<section>
    <Bulletsection {...healthcareData} />
</section>
            <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-3 2xl:px-0">

                <h2 className="sm:text-center sm:max-w-[70%]  sm:mx-auto">Redefining Internal <span className="text-primary"> Communication for the Enterprise</span></h2>
               
                <p className="sm:mt-2 mb-5 w-full sm:text-center sm:max-w-[70%] mx-auto">
                This project demonstrates how a thoughtfully engineered enterprise communication mobile app can replace fragmented tools, improve engagement, and strengthen organizational culture securely and at scale.
                </p>
                <div className="sm:text-center mt-7">
                    <Link href="/contact" className="btn bg-white btn-outline">
                    Talk to Our Experts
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
