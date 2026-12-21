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
//     title: "Digital Transformation Services | Smart Automation Solutions",
//     description: "Empower your business with Digital Transformation Services and Smart Automation Solutions designed to streamline operations and enhance agility.",
// };

import {
    chipsData,
    caseStudiesData,
    healthcareData,


} from "../data/biFootbikeriding";
import ProjectOverview from "../components/ui/ProjectOverview";
const techStackBike = [
    {
        category: "Frontend",
        items: [
            { name: "Android (Kotlin)", icon: "/images/icons/kotlin.svg" },
            { name: "MySQL", icon: "/images/icons/mySql.svg" },
        ],
    },
    {
        category: "Backend",
        items: [
            { name: "iOS (Swift)", icon: "/images/icons/swift.svg" },
        ],
    },
    {
        category: "Database",
        items: [
            { name: "", icon: "/images/icons/nodejs.svg" },
        ],
    },


];
export default function ArtificialIntelligenceConsulting() {
    return (
        <main>
            <HeroSection
                imageSrc="/images/harley2-new.jpg"
                split
                imageBleed
                title={`Harley–Davidson Owners Group <span class='text-primary'>Mobile App for Motorcycle Travel & Community</span>`}
                paragraph="Harley-Davidson India partnered with Seasia Infotech to create a cutting-edge motorcycle travel app tailored for Harley Owners Group (HOG) riders—a passionate global community of Harley-Davidson enthusiasts.  "
                item="The goal:"
                paragraph1="deliver an adventure-riding app that blends GPS navigation with social connectivity, empowering riders to plan, share, and relive their journeys while strengthening HOG camaraderie on and off the road."
                buttonText="Book a Consultation"
                buttonLink="/contact"
                paddingY="2xl:py-7 md:py-16 py-6"
            />
            {/* <div className={style.spacer.base}></div> */}

            <section className="2xl:px-2 lg:px-4 px-6 xl:px-10">

                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Project Overview"
                    paragraphs={[
                        "The HOG community thrives on adventure, freedom, and connection. Harley-Davidson India wanted to replicate this spirit through a mobile app for Harley Owners Group riders—a platform where bikers could create rides, discover destinations, and stay socially connected during their trips.", "Seasia Infotech developed a motorcycle ride planning and navigation app that combined advanced GPS features, offline map support, and community engagement tools. The app also integrated adventure motorcycle trip tracker capabilities, enabling riders to document rides with geo-tagged photos, videos, and immersive slideshows."

                    ]}
                    industryLabel="INDUSTRY"
                    industryName="Automotive / Mobility"
                    durationLabel="PROJECT DURATION"
                    durationValue={`1 Year`}
                    mainImage="/images/harley-davidson-2.png"
                />
            </section>

            <section className="bg-[url('/images/feature-bg.webp')] bg-no-repeat 2xl:py-20 lg:py-10 py-6 2xl:bg-cover bg-contain">
                <div className="xl:py-20 lg:py-12 py-8 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Project Scope & Challenges</h2>
                    <p className="text-center mt-2">Harley-Davidson India required a motorcycle community app that could digitally transform HOG rider experiences.</p>
                    <Feature title="Business Challenge"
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
                        <p className="text-center text-white sm:mx-auto" data-aos="fade-up"
                            data-aos-delay="200">Seasia Infotech engineered a HOG mobile app that combined travel, navigation, and social features in one ecosystem.</p>
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="200">
                                <FlexiCard
                                    title={"Journey Planning & Exploration"}
                                    description={
                                        <>
                                            Create custom rides, publish itineraries, and access offline maps for remote routes.
                                        </>
                                    }
                                    icon={<Icons.Ninja5 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="300">
                                <FlexiCard
                                    title={"Travel Logs & Geo-Tagged Memories"}
                                    description={
                                        <>
                                            Capture real-time photos/videos with timestamps; relive trips via slideshow playback.
                                        </>
                                    }
                                    icon={<Icons.Ninja6 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="400">
                                <FlexiCard
                                    title={"Community Travel Experiences"}
                                    description={
                                        <>
                                            Share ride stories, chat with HOG members, publish invite-only group rides, and exchange local tips.
                                        </>
                                    }
                                    icon={<Icons.Ninja7 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="500">
                                <FlexiCard
                                    title={"Event & Destination Discovery"}
                                    description={
                                        <>
                                            Access rallies, festivals, lodging, eateries, and scenic travel stops.
                                        </>
                                    }
                                    icon={<Icons.Ninja8 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="600">
                                <FlexiCard
                                    title={"Personalized Adventure Travel"}
                                    description={
                                        <>
                                            Tailored ride suggestions based on distance, terrain, or rider preferences.
                                        </>
                                    }
                                    icon={<Icons.Ninja9 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="700">
                                <FlexiCard
                                    title={"Safety & Support"}
                                    description={
                                        <>
                                            One-tap emergency alerts, live rider tracking, and nearby fuel/accommodation locators.
                                        </>
                                    }
                                    icon={<Icons.Ninja10 />}
                                />
                            </div>
                        </div>

                    </div>
                </div>
            </section>


            <AOSWrapper>
                <TechStackSection title="Tech Stack We Utilized" techStackData={techStackBike} />
            </AOSWrapper>

            {/* <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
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
            </section> */}
            <section>
                <Bulletsection {...healthcareData} />
            </section>
            <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-6 2xl:px-0">
                <h2 className="sm:text-center sm:max-w-[70%]  sm:mx-auto">Redefining<span className="text-primary"> Motorcycle Travel </span> with Digital Communities</h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[70%] mx-auto">
                    Seasia’s partnership with Harley-Davidson demonstrates how motorcycle travel apps can transform community-driven experiences. By merging ride itinerary apps, social apps for motorcycle communities, and adventure motorcycle trip trackers with offline maps, the HOG mobile app empowers bikers to plan, document, and relive their journeys—anytime, anywhere. </p>


                <div className="sm:text-center  mt-5" data-aos="zoom-in" data-aos-delay="800">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Chat with an Expert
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
