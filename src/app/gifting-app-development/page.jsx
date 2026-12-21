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
// export const metadata = {
//     title: "Online Gifting App Development - Seasia Infotech",
//     description: "Explore Online Gifting App Development with Seasia. Our experts specialize in creating user-friendly apps to enhance the gifting experience. Contact us today!",
// };

import {
    chipsData,
    caseStudiesData,
    healthcareData,


} from "../data/gifting-data";
import Bulletsection from "../components/Bulletsection";


export default function ArtificialIntelligenceConsulting() {
    const techStackGiftingData = [
        {
            category: "Frontend",
            items: [
                { name: "React Native", icon: "/images/icons/react-native.svg" },
                { name: "Flutter (cross-platform)", icon: "/images/icons/flutter.svg" },
            ],
        },
        {
            category: "Backend",
            items: [
                { name: "", icon: "/images/icons/nodejs.svg" },
                { name: "Laravel (PHP)", icon: "/images/icons/laravel.svg" },
            ],
        },
        {
            category: "Database",
            items: [
                { name: "MySQL", icon: "/images/icons/mySql.svg" },
                { name: "MongoDB", icon: "/images/icons/mongodb.svg" },
            ],
        },

        {
            category: "Integrations",
            items: [
                { name: "GPS tracking APIs", icon: "/images/icons/gpsTrackingApi.svg" },
                { name: "Payment gateways", icon: "/images/icons/paymentGateway.svg" },
                { name: "Push notifications", icon: "/images/icons/pushNotification.svg" },
            ],
        },

    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/gifting-new.jpg"
                split
                imageBleed
                title={`Redefining the<span class='text-primary'>  Art of Gifting with a Digital-First </span> App`}
                paragraph="Seasia Infotech partnered with a retail innovator to deliver a next-gen gifting app development project that simplifies how users discover, personalize, and send gifts. With features like AI-driven recommendations, personalization, and doorstep delivery, this custom gifting app offers a joyful and seamless experience for both senders and recipients."

                // item="The result:"
                paragraph1="By combining advanced online gifting app development expertise with secure and scalable architecture, Seasia created a solution that reimagines the gifting experience and sets new benchmarks in e-commerce gifting solutions. "
                buttonText="Connect with Our Team"
                buttonLink="/contact"
                paddingY="2xl:py-7 py-16"
            />
            {/* <div className={style.spacer.base}></div> */}
            <section className="px-2 xl:px-10">

                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Project Overview"
                    paragraphs={[
                        "Our client needed a gift delivery app development company to design a modern, personalized gifting app that could streamline the entire gift-buying journey. From product discovery to customization, payments, and last-mile delivery, the goal was to deliver a platform that elevated convenience while making gifting meaningful and personal.",

                    ]}
                    industryLabel="INDUSTRY"
                    industryName="E-commerce / Lifestyle "
                    durationLabel="PROJECT DURATION"
                    durationValue={`6 Months
(27 Weeks)`}
                    mainImage="/images/air.png"
                />


            </section>



            <section className="bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Business Challenges</h2>
                    <p className="text-center mt-2">Traditional gifting processes were fragmented and time-consuming. The client wanted to overcome challenges such as:</p>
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
                        <p className="text-center text-white  sm:mx-auto sm:max-w-[70%]" data-aos="fade-up"
                            data-aos-delay="200">Seasia developed a scalable on-demand gifting app development solution, designed to transform online gifting into a smooth, modern experience. Our approach included:</p>
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="200">
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Conducting user research to understand behavior and personalization needs.
                                        </>
                                    }
                                    icon={<Icons.Gift5 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="300">
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Designing a mobile-first, intuitive UI/UX for quick navigation.
                                        </>
                                    }
                                    icon={<Icons.Gift6 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="400">
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Integrating AI-driven smart search & recommendations for e-commerce gifting solutions.
                                        </>
                                    }
                                    icon={<Icons.Gift7 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item  border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="500">
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Implementing secure multi-payment gateway support (cards, wallets, UPI).
                                        </>
                                    }
                                    icon={<Icons.Gift8 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item  border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="600">
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Building order tracking and delivery management systems.
                                        </>
                                    }
                                    icon={<Icons.Gift9 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item  border-[#434343]`} data-aos="fade-up"
                                data-aos-delay="700">
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Adding push notifications & reminders for birthdays, anniversaries, and festive occasions.
                                        </>
                                    }
                                    icon={<Icons.Gift10 />}
                                />
                            </div>


                        </div>
                    </div>
                </div>
            </section>

            <AOSWrapper>
                <TechStackSection techStackData={techStackGiftingData} />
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
                                    Features Delivered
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

                <h2 className="sm:text-center sm:max-w-[70%]  sm:mx-auto" data-aos="fade-up"
                    data-aos-delay="300"><span className="text-primary">Transforming Gifting</span> with Seasia’s Expertise</h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[70%] mx-auto" data-aos="fade-up"
                    data-aos-delay="600">
                    Seasia showcased how digital solutions for online gifting business can transform traditional shopping into personalized, modern experiences. By blending customization, secure payments, and real-time logistics, our e-commerce app for personalized gift shopping helped create a platform that makes gifting simple, meaningful, and delightful.
                </p>
                <p className="sm:mt-4 mb-5 w-full sm:text-center font-bold mx-auto" data-aos="fade-up"
                    data-aos-delay="900">
                    Looking for how to build a custom gifting app development or a mobile app to send gifts online?
                </p>
                <div className="sm:text-center mt-5" data-aos="zoom-in" data-aos-delay="1100">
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
