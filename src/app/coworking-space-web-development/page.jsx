import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import Link from "next/link";
import Image from "next/image";
import Digitalcard from "../components/Digitalcard"
import PortfolioInnerBanner from "../components/HeroSection";
import FeatureList from "../components/FeatureList";
import FlexiCard from "../components/FlexiCard";
import ProvedChips from "../components/ProvedChips";
import ProvenResults from "../components/ProvenResults";
import TrustedExcellence from "../components/TrustedExcellence";
import Process from '../components/Process';
import FAQAccordion from "../components/FAQAccordion";
import CaseStudies from "../components/CaseStudies";
import EveryNeed from "../components/EveryNeed";
import * as styleHome from "../components/primitives/home";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import Corevalue from "../components/Corevalue";
import Feature from "../components/Feature";
import HeroSection from "../components/HeroSection";
import Bulletsection from "../components/Bulletsection";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
// export const metadata = {
//     title: "Custom Web Development-Dublin Tech Center - Seasia Infotech",
//     description: "Discover how Seasia pioneered custom web development of the Dublin Tech Center. Explore our innovative Custom web development solutions. Connect us Today. !",
// };
import ProjectOverview from "../components/ui/ProjectOverview";
import {
    chipsData,
    caseStudiesData,
    healthcareData,
    stepsData,
    features,
    features2,
    offerings,
    faqs,
    needsData,
    corevalue,

} from "../data/coworking-data"


export default function ArtificialIntelligenceConsulting() {
    const techStackCoWorkerData = [
        {
            category: "Frontend",
            items: [
                { name: "React Native", icon: "/images/icons/react-native.svg" },
                { name: "Angular", icon: "/images/icons/angular.svg" },
            ],
        },
        {
            category: "Backend",
            items: [
                { name: "", icon: "/images/icons/nodejs.svg" },
                { name: "Laravel", icon: "/images/icons/laravel.svg" },
            ],
        },
        {
            category: "Database",
            items: [
                { name: "MySQL", icon: "/images/icons/mySql.svg" },
                { name: "PostgreSQL", icon: "/images/icons/postgresql.svg" },

            ],
        },

    ];
    return (
        <main>

            <HeroSection
                imageSrc="/images/portfolio-hero2-new.jpg"
                split
                imageBleed
                title={`The Coworking Management System<span class='text-primary'> Transforming Shared Workspaces</span>`}
                paragraph="Seasia Infotech developed a custom coworking space web development project that reimagines how shared workspace providers manage operations, bookings, and memberships. This next gen coworking management software eliminates manual processes, provides real-time availability tracking, and fosters stronger community engagement. By combining scalability with seamless UX, this workspace management system enables both operators and members to collaborate, connect, and grow in one intuitive platform."
                buttonText="Start Building Today"
                buttonLink="/contact"
                paddingY="2xl:py-7 py-16"
            />
            {/* <div className={style.spacer.base}></div> */}
            <section className="2xl:px-2 lg:px-4 px-6 xl:px-10">

                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Project Overview"
                    paragraphs={[
                        "Our client, a leading coworking provider, needed a coworking space software solution that would unify bookings, member management, and community engagement. Manual processes had led to inefficiencies, lack of transparency, and reduced member satisfaction.", "The project was envisioned as more than just a booking system it was built as a shared office management software that could streamline day-to-day operations while creating a thriving digital-first community.",

                    ]}
                    industryLabel="INDUSTRY"
                    industryName="Real Estate / Coworking"
                    durationLabel="PROJECT DURATION"
                    durationValue={`6 weeks
                        `}
                    mainImage="/images/cwm.png"
                />


            </section>



            <section className="bg-[url('/images/feature-bg.webp')] bg-no-repeat 2xl:py-20 lg:py-10 py-6 2xl:bg-cover bg-contain">
                <div className="xl:py-20 lg:py-12 py-8 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Business Challenge</h2>
                    <p className="text-center mt-2 px-4 sm:px-0">Before Seasia’s intervention, the coworking operator faced:</p>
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
                        <p className="text-center text-white sm:w-[70%] sm:mx-auto" data-aos="fade-up"
                            data-aos-delay="200">Seasia applied its expertise in coworking app development to deliver a robust and scalable platform by:</p>
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="200">
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            {" "}
                                            Conducting discovery workshops to map operator and member workflows.
                                        </>
                                    }
                                    icon={<Icons.Conducting />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="300">
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Designing a desk booking software with real-time space availability.
                                        </>
                                    }
                                    icon={<Icons.Designing />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="400">
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Building coworking membership management features for flexible pricing models."
                                    }
                                    icon={<Icons.Building />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item`} data-aos="fade-up"
                                data-aos-delay="500">
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Developing admin dashboards for analytics, occupancy, and reporting."
                                    }
                                    icon={<Icons.Developing />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item`} data-aos="fade-up"
                                data-aos-delay="600">
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Adding coworking space software with community engagement features like chat, forums, and events."
                                    }
                                    icon={<Icons.Adding />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item`} data-aos="fade-up"
                                data-aos-delay="700">
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Future-proofing the system with scalability for IoT and third-party integrations."
                                    }
                                    icon={<Icons.Future />}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <AOSWrapper>
                <TechStackSection techStackData={techStackCoWorkerData} />
            </AOSWrapper>
            <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 2xl:px-3 lg:px-4 px-6">
                <div className="container mx-auto">
                    <div
                        className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                            }`}
                    >
                        <div className={`${style.grid.span(5)} text-white   self-stretch`}>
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
            <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-6 2xl:px-0" data-aos="fade-up">

                <h2 className="sm:text-center " data-aos="fade-up"
                    data-aos-delay="300"> <span className="text-primary">Transforming Coworking</span> with Seasia’s Expertise</h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:w-[80%] mx-auto" data-aos="fade-up"
                    data-aos-delay="600">
                    Seasia’s digital-first approach helped transform a traditional coworking setup into a smart, scalable, and collaborative ecosystem. With our expertise in custom coworking space management software development, we enabled the client to build a future-ready platform that balances technology, flexibility, and community.
                </p>
                <p className="sm:text-center !leading-tight font-bold" data-aos="fade-up"
                    data-aos-delay="900">Looking for the best coworking space management system for flexible workspaces?</p>
                <div className="sm:text-center  mt-5" data-aos="zoom-in" data-aos-delay="1100">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Let’s Connect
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
