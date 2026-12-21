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
//     title: "Modernized DMV Software Solution - Seasia Portfolio",
//     description: "A DMV software that automates functions & processes of the DMV for several US states including Idaho, Michigan, Texas, and more using CoMET. Learn more.",
// };
import {
    chipsData,
    caseStudiesData,
    healthcareData,
} from "../data/dmv-data"
export default function ArtificialIntelligenceConsulting() {
    const techStackEscooterData = [
        {
            category: "Frontend",
            items: [
                { name: "Reactjs", icon: "/images/icons/react-native.svg" },
                { name: "Angular 17", icon: "/images/icons/angular17.svg" },
            ],
        },
        {
            category: "Backend",
            items: [
                { name: "NET Core 8", icon: "/images/icons/dotNet.svg" },
                { name: "", icon: "/images/icons/nodejs.svg" },
            ],
        },
        {
            category: "Database",
            items: [
                { name: "PostgreSQL", icon: "/images/icons/postgresql.svg" },
                { name: "MongoDB", icon: "/images/icons/mongodb.svg" },
            ],
        },
        {
            category: "Cloud Infrastructure",
            items: [
                { name: "", icon: "/images/icons/aws.svg" },
                { name: "Lambda", icon: "/images/icons/lambda.svg" },
                { name: "S3", icon: "/images/icons/s3.svg" },
                { name: "RDS", icon: "/images/icons/rds.svg" },
            ],
        },
        {
            category: "Integrations",
            items: [
                { name: "Payment gateways", icon: "/images/icons/paymentGateway.svg" },
                { name: "Identity verification APIs", icon: "/images/icons/identityVerify.svg" },
                { name: "SMS and email notifications", icon: "/images/icons/sms-email.svg" },
                { name: "Audit logs", icon: "/images/icons/auditLogs.svg" },
            ],
        },

    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/dmv2.png"
                title={`Transforming DMV Operations: 
A Digital Leap Toward <span class='text-primary'> Efficiency and Citizen Satisfaction</span> `}
                paragraph="Seasia Infotech worked with the DMV (Department of Motor Vehicles) to deliver an integrated software solution, transforming citizens, testing centers, and authorities interact. This resulted in reduced friction and greater operational transparency. "
                // item="The result:"
                paragraph1="The intelligent platform streamlined every process including vehicle registration, licensing, testing and compliance, making DMV operations faster, paperless, and more user-friendly."
                buttonLink="/contact"
                buttonText={"Transforming DMV Together"}
                paddingY="2xl:py-7 py-16"
            />
            {/* <div className={style.spacer.base}></div> */}

            <section className="px-2 xl:px-10">
                {/* ===== Desktop/Laptop View (Your original layout) ===== */}
                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Project Overview"
                    // para="An Epitome in Mental Health App Development"
                    paragraphs={[
                       "The DMV was struggling with an outdated mainframe system and disconnected manual workflows. Each application required physical forms and human validation, which led to inefficiencies, errors, and frustrated citizens. The system simply couldn’t keep up with growing service volumes and ever-changing compliance regulations. ",
"Seasia Infotech stepped in to modernize this infrastructure through a fully integrated DMV process automation software built for scalability, transparency, and automation. The new system unified all DMV operations of licensing, registration, and compliance under a single, secure, and cloud-powered ecosystem."
                    ]}
                    industryLabel="INDUSTRY"
                    industryName="GovTech / 
Transportation"
                    durationLabel="PROJECT DURATION"
                    durationValue={`To be Confirmed`}
                    mainImage="/images/dmv.png"
                />


            </section>



            <section className="bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Business Challenges</h2>
                    <p className="text-center mt-2 sm:mx-auto sm:max-w-[60%]">Before Seasia’s intervention, traditional LMS platforms struggled with:</p>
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
                            Seasia’s Digital Solution
                        </h2>
                        {/* <p className="text-center sm:mx-auto font-bold text-white">A Class 1 Medical Device – Your Personal Digital Therapist</p> */}
                        <p className="text-center text-white  sm:mx-auto" >Seasia’s approach began with a deep dive into the DMV’s operational structure. Our experts conducted collaborative workshops with DMV officials to map out every workflow, identify inefficiencies, and reimagine service delivery for the digital age.  </p>
                        <p className="text-center sm:mx-auto font-bold text-white">Here’s what Seasia delivered: </p>
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Modular, Microservices-Based Platform"}
                                    description={
                                        <>
                                            {" "}
                                            Flexible and scalable for future upgrades.                           </>
                                    }
                                    icon={<Icons.Realesta5 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"AI-Powered Verification"}
                                    description={
                                        <>
                                            Automated document checks reduced fraud and human error.</>
                                    }
                                    icon={<Icons.Realesta6 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Unified Portals for Citizens & Employees"}
                                    description={
                                        <>
                                            Enabled online applications, renewals, scheduling, and secure payments.                            </>
                                    }
                                    icon={<Icons.Realesta7 />}
                                />
                            </div>

                            <div className={`${style.grid.span(6)} text-white legacy-item  border-[#434343]`}>
                                <FlexiCard
                                    title={"Real-Time Dashboards"}
                                    description={
                                        <>
                                            Provided administrators and decision-makers with actionable data and compliance insights.                           </>
                                    }
                                    icon={<Icons.Realesta8 />}
                                />
                            </div>
                            <div className={`${style.grid.span(6)} text-white legacy-item  `}>
                                <FlexiCard
                                    title={"Automation Across Workflows"}
                                    description={
                                        <>
                                            Cut repetitive manual work, improving staff efficiency and accuracy.                           </>
                                    }
                                    icon={<Icons.Realesta9 />}
                                />
                            </div>
                        </div>
                        <div>
                            <p className="text-white sm:mx-auto sm:text-center mt-2 sm:mt-16">Through this digital transformation, Seasia turned a traditional department into an intelligent, connected DMV workflow optimization system.</p>
                        </div>
                    </div>
                </div>
            </section>

            <AOSWrapper>
                <TechStackSection title='Our Technology Stack' techStackData={techStackEscooterData} />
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
                                    Key Features Delivered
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

                <h2 className="sm:text-center sm:max-w-[90%]  sm:mx-auto">Reimagining DMV Services with <span className="text-primary">Seasia’s Expertise</span></h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[70%] mx-auto">
                  Through Seasia’s digital modernization approach, the DMV successfully transitioned from a legacy, paper-driven model to a smart, citizen-centric ecosystem. This initiative highlights how custom GovTech solutions can simplify complex public services, enhance transparency, and improve operational agility for government agencies.
                </p>

                <p className="sm:mt-4 mb-5 w-full sm:text-center font-bold mx-auto">
                 Looking for a similar solution?
                </p>

                <div className="sm:text-center  mt-5">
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
