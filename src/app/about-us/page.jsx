"use client";
import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import Link from "next/link";
import * as React from "react";
import Corevalue from "../components/Corevalue";
import InnerBanner from "../components/InnerBanner";
import FeatureList2 from "../components/FeatureList2";
import FlexiCard from "../components/FlexiCard";
import TrustedExcellence from "../components/TrustedExcellence";

import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
const corevalue = [
    {
        icon: Icons.About1,
        title: "Integrity",
        description: " We do what’s right, always.",
    },
    {
        icon: Icons.About2,
        title: "Customer Centricity",
        description: "Your goals are our highest priority.",
    },
    {
        icon: Icons.About3,
        title: "Innovation",
        description: "We spark new thinking and creative problem-solving.",
    }, {
        icon: Icons.About4,
        title: "Agility",
        description: "We move fast and adapt fearlessly to change.",
    },
    {
        icon: Icons.About5,
        title: "Collaboration",
        description: "We believe we grow stronger together with our clients and teams.",
    }, {
        icon: Icons.About6,
        title: "Accountability",
        description: "Owning our commitments and delivering measurable results.",
    },

];
const features = [
    {
        id: "1",
        iconName: "Outsource3",
        title: "100M+ Users Impacted",
        description:
            "Our digital solutions empower millions, driving seamless, secure experiences at scale.",
    },
    {
        id: "2",
        iconName: "Outsource4",
        title: "25+ Years of Innovation  ",
        description:
            "Two decades leading technology transformation for ambitious, forward-thinking businesses.",
    },
    {
        id: "3",
        iconName: "Outsource5",
        title: "5 Global Delivery Centers",
        description:
            "Agile, cross-continental teams ready to serve you, wherever you are.",
    },
];

const features2 = [
    {
        id: "1",
        iconName: "Outsource1",
        title: "2500+ Projects Delivered ",
        description:
            "A proven track record of complex, successful engagements across industries.",
    },
    {
        id: "2",
        iconName: "Outsource2",
        title: "600+ Clients Across 20+ Countries ",
        description:
            "Trusted by enterprises and organizations on five continents.",
    },

];
export default function ArtificialIntelligenceConsulting() {
    const techStackDocumentProcessData = [
        {
            category: "Enterprise Clients:",
            items: [
                { name: "", icon: "/images/trackninja.svg" },
                { name: "MMS", icon: "/images/icons/mmss.svg" },
                { name: "", icon: "/images/icons/quickcard.svg" },
                { name: "Assurant", icon: "/images/assurant.svg" },
                { name: "", icon: "/images/sumeru.svg" },
            ],
        },
        {
            category: "Technology Partners:",
            items: [
                { name: "Google Developers Agency Program", icon: "/images/gdsc.svg" },
                { name: "Hyperledger", icon: "/images/hyper.svg" },
                { name: "Azure", icon: "/images/azure.svg" },
                { name: "UI Path", icon: "/images/ui.svg" },
                { name: "World Wide", icon: "/images/worldwide.svg" },
                { name: "MongoDB", icon: "/images/mongo.svg" },
            ],
        },

    ];
    return (
        <main>

            <section className={style.bannerBack.base}>
                <div className="container mx-auto h-full flex items-center md:px-10 px-6">
                    <InnerBanner
                        highlight=""
                        title={
                            <>Innovating
                                <span className="text-primary"> Sustainably</span> <br />Empowering
                                <span className="text-primary"> Ethically.</span>
                            </>
                        }
                        description="Building a smarter world with sustainable technology and ethical AI trusted by enterprises worldwide to drive responsible digital transformation since 2000. "
                        buttonText="Let’s Discuss Your Product"
                        buttonIcon={<Icons.BtnArrowBlue />}
                        redirectTo="/contact"
                    />
                </div>
            </section>


            <section className=" bg-[url('/images/glimpse.webp')] bg-no-repeat bg-position">
                <div className="container mx-auto">
                    <TrustedExcellence
                        title={"Trusted Excellence"}
                        items={[
                            "Founded in 2000",
                            "500+ Employees",
                            "5+ Global Offices",
                            "CMMI Level 5, ISO",
                        ]}
                    />
                </div>
            </section>


            <section className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed pt-20 ">
                <div className="container mx-auto">
                    <div className=" backdrop-blur-md shadow-2xl bg-black/10 md:px-10 px-4 2xl:p-20">
                        <h2 className="text-center text-white">
                            The Spirit of Seasia Infotech
                        </h2>
                        <div className={`${style.grid.base} mt-1 xl:mt-10 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item  border-[#434343]`}>
                                <FlexiCard
                                    title={"Clients First, Always -"}
                                    description={
                                        <>
                                            {" "}
                                            Your ambitions drive us. Every solution is crafted to drive value, innovation, and measurable business results.
                                        </>
                                    }
                                    icon={<Icons.Client />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item  border-[#434343]`}>
                                <FlexiCard
                                    title={"Built Global, Built Responsible -"}
                                    description={
                                        <>
                                            We think globally, build ethically, and create tech that improves lives – within industries and across borders.
                                        </>
                                    }
                                    icon={<Icons.Responsible />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item  border-[#434343]`}>
                                <FlexiCard
                                    title={"Integrity at the Core -"}
                                    description={
                                        "More than compliance, it’s the bedrock of how we operate. We keep promises and lead with transparency."
                                    }
                                    icon={<Icons.Integrity />}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            <section className="-mt-[2%] container mx-auto backdrop-blur-md bg-[#FFFFFF82] px-4 py-6 lg:py-20 lg:px-30 offering-sec  relative overflow-visible" style={{ boxShadow: '0px 4px 54px 0px #0000000D' }}>

                <div className="relative z-10 ">
                    <div className="grid lg:grid-cols-2 gap-10 ">
                        <div className="grid grid-cols-1  " >
                            <img src="./images/about1.webp" alt="about image 1" className="mx-auto " />
                            <div className="py-16 px-14 mx-auto backdrop-blur-md  bg-[#FFFFFF82] border-6 border-[#337BFF1A] -mt-[5%] " style={{ boxShadow: '0px 4px 54px 0px #0000000D', backdropBlur: '35px' }}>
                                <div className=" mx-auto">
                                    <h2 className=" font-bold mb-4"> <span className="border-b-4 border-[#4284F4]">Our</span> Mission</h2>
                                    <p className="max-w-[390px]">
                                        We design scalable, interactive, AI-powered EdTech software that reshapes classrooms, fuels immersive learning, and accelerates outcomes across K-12, higher-ed, vocational training, and corporate L&D.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1  " >
                            <div className="py-16 px-14 mx-auto backdrop-blur-md bg-[#FFFFFF82] border-6 border-[#337BFF1A] -mt-[6%] lg:-mb-[5%] relative order-2 lg:order-1" style={{ boxShadow: '0px 4px 54px 0px #0000000D' }}>
                                <div className=" mx-auto">
                                    <h2 className=" font-bold mb-4"> <span className="border-b-4 border-[#4284F4]">Our</span> Vision</h2>
                                    <p className="max-w-[390px]">
                                        To be the most reliable, trusted global technology partner, enabling digital transformation through end-to-end software engineering services with purposeful excellence.
                                    </p>
                                </div>
                            </div>
                            <img src="./images/about2.webp" alt="about image 1" className="mx-auto  order-1 lg:order-2" />
                        </div>
                    </div>
                </div>

            </section>


            <section className="py-16 px-6 md:px-10">
                <div className="container mx-auto items-center relative">
                    <h2 className="font-bold text-center">
                        Our Core Values
                    </h2>

                    <div className="mt-4">
                        <div
                            className={`
          grid gap-6
          ${corevalue.length === 4 ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" : "grid-cols-1 sm:grid-cols-2 md:grid-cols-3"}
        `}
                        >
                            {corevalue.map((item, index) => (
                                <Corevalue isTwoCards={true} key={index} {...item} />
                            ))}
                        </div>  
                    </div>
                </div>
            </section>
            <section className="bg-[url('/images/gradient-bgg.webp')] bg-no-repeat bg-cover bg-fixed py-16 md:px-10 px-6">
                <div className="container mx-auto p-3 2xl:p-0">
                    <div className={`${style.grid.base}  items-center `}>
                        <div className={`${style.grid.span(4)} `}>
                            <h2 className="">
                                Transforming Visions into Intelligent Realities                            </h2>

                        </div>
                        <div className={`${style.grid.span(1)} `} />
                        <div
                            className={`${style.grid.span(
                                7
                            )} p-0 sm:p-12`}
                        >

                            <div
                                className={`${style.grid.base} items-center`}
                            >
                                <div
                                    className={`${style.grid.span(
                                        6
                                    )} border-l border-[#CDCDCD] pl-0  `}
                                >
                                    {features2.map((feature, index) => {
                                        const IconComponent = Icons[feature.iconName];
                                        return (
                                            <FeatureList2
                                                key={feature.id}
                                                title={feature.title}
                                                description={feature.description}
                                            />
                                        );
                                    })}
                                </div>
                                <div
                                    className={`${style.grid.span(
                                        6
                                    )} border-l border-[#CDCDCD] border-r pl-0`}
                                >
                                    {features.map((feature, index) => {
                                        const IconComponent = Icons[feature.iconName];
                                        return (
                                            <FeatureList2
                                                key={feature.id}
                                                title={feature.title}
                                                description={feature.description}
                                            //icon={<IconComponent />}
                                            />
                                        );
                                    })}
                                </div>

                            </div>


                        </div>
                    </div>
                </div>
            </section>
            <AOSWrapper>
                <TechStackSection title='Trusted by Leading Brands & Partners' titleDescription='As a premier partner for digital transformation, Seasia Infotech has built lasting relationships with both global brands and top technology innovators.' techStackData={techStackDocumentProcessData} />
            </AOSWrapper>
            <section className="bg-[url('/images/bg-white.webp')] bg-no-repeat bg-cover bg-fixed py-16 px-3 2xl:px-0">
                <h2 className="text-center text-dark">Building a Sustainable <span className="text-primary">Tomorrow Together</span></h2>
                <p className="mt-5 mb-5 max-w-7xl mx-auto text-center">
                    We innovate with purpose, engineering digital solutions that reduce energy consumption, promote paperless operations, and align with global <br /> sustainability goals. From carbon-conscious AI to efficient cloud deployments, we’re building technology that benefits your business and the planet.
                </p>
                <div className="text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Code a Greener Tomorrow
                        <span className="text-primary">
                            <Icons.BtnArrow />
                        </span>
                    </Link>
                </div>
            </section>

        </main>
    );
}
