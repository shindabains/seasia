import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import Link from "next/link";
import Image from "next/image";
import * as dataIcons from "../data/icon-shav";
import InnerBanner from "../components/InnerBanner";
import FlexiCard from "../components/FlexiCard";
import ProvedChips from "../components/ProvedChips";
import ProvenResults from "../components/ProvenResults";
import TrustedExcellence from "../components/TrustedExcellence";
import Process from '../components/Process';
import FAQAccordion from "../components/FAQAccordion";
import HomePortfolioSection from "../components/HomePortfolioSection";
import EveryNeed from "../components/EveryNeed";
import Keyhighlight from "../components/Keyhighlight";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import {
    chipsData,
    caseStudiesData,
    stepsData,
    keyHighlight,
    offerings,
    faqs,
    needsData,
    whyModernize,
} from "../data/enterprise-iot-solution"
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";

// 30
// export const metadata = {
//     title: "Enterprise IoT Solutions | Smart Enterprise Solutions - Seasia",
//     description: "Seasia delivers AI-powered IoT solutions to automate processes, enhance efficiency, and drive smarter business operations with real-time insights.",
// };


export default function ArtificialIntelligenceConsulting() {
    const techStackiotSolutionData = [
        {
            category: "Platforms & Frameworks ",
            items: [
                { name: "AWS IoT", icon: "/images/icons/awsiot.svg" },
                { name: "Azure IoT Hub", icon: "/images/icons/azureIot.svg" },
                { name: "Google Cloud IoT", icon: "/images/icons/googleCloudIot.svg" },
                { name: "ThingWorx", icon: "/images/icons/thingWorx.svg" },
            ],
        },
        {
            category: "Protocols",
            items: [
                { name: "MQTT", icon: "/images/icons/mqtt.svg" },
                { name: "", icon: "/images/icons/coap.svg" },
                { name: "HTTP", icon: "/images/icons/http.svg" },
                { name: "BLE", icon: "/images/icons/ble.svg" },
                { name: "Zigbee", icon: "/images/icons/zigbee.svg" },
            ],
        },
        {
            category: "Languages & Tools",
            items: [
                { name: "", icon: "/images/icons/nodejs.svg" },
                { name: "Python", icon: "/images/icons/python.svg" },
                { name: "C++", icon: "/images/icons/c++.svg" },
                { name: "Java", icon: "/images/icons/java.svg" },
                { name: "EdgeX", icon: "/images/icons/edgex.svg" },
                { name: "Arduino", icon: "/images/icons/arduino.svg" },
                { name: "Raspberry Pi", icon: "/images/icons/raspberryPi.svg" },
            ],
        },
        {
            category: "Analytics & AI",
            items: [
                { name: "Azure Stream Analytics", icon: "/images/icons/azureStreamAnalytic.svg" },
                { name: "TensorFlow", icon: "/images/icons/tensorflow.svg" },
                { name: "IBM Watson IoT", icon: "/images/icons/ibmWatson.svg" },
            ],
        },
        {
            category: "Edge & Security",
            items: [
                { name: "Azure Sphere", icon: "/images/icons/azureSphere.svg" },
                { name: "AWS Greengrass", icon: "/images/icons/awsGreengrass.svg" },
                { name: "Blockchain Integration", icon: "/images/icons/blockChainIntegration.svg" },
            ],
        },
    ];
    return (
        <main>
            <section className={style.bannerBack.base}>
                <div className="container mx-auto h-full flex items-center">
                    <InnerBanner
                        highlight=""
                        title={
                            <>Explore the Possibilities of a
                                <span className="text-primary"> Sustainable Future </span>
                                with <br></br> IoT Development Services
                            </>
                        }
                        description="We specialize in developing end-to-end IoT solutions, seamlessly connecting edge devices, cloud data processing, and data science to drive value and innovation for businesses."
                        buttonText="Explore Our IoT Services"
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
                            "200+ IoT Projects Delivered",
                            "20+ Years Serving Global Enterprises",
                            "ISO 27001 | Gartner Recognized",

                        ]}
                    />
                </div>
            </section>


            <section className="container mx-auto backdrop-blur-lg bg-white/10 py-4 offering-sec my-[80px] relative overflow-visible" style={{ boxShadow: '0px 4px 14px 0px #0000000A' }}>

                <div className="relative z-10">
                    <h2 className="2xl:text-center mt-8 px-3 2xl:p-0">What We Offer: IoT Services for Smart Enterprises</h2>
                    <div
                        className={`${style.grid.base}  items-start mt-10 offerings-custom 2xl:px-16`}
                        style={{ gap: "0" }}
                    >
                        {offerings.map((offering, index) => {
                            const IconComponent = Icons[offering.iconName];
                            return (
                                <div
                                    className={`${style.grid.span(4)} items`}
                                    key={offering.id}
                                >
                                    <FlexiCard
                                        title={offering.title}
                                        description={offering.description}
                                        icon={<IconComponent />}
                                        iconPosition="left"
                                    >

                                    </FlexiCard>
                                </div>

                            );

                        })}

                    </div>

                </div>

            </section>
            <div className="text-center mt-12 mb-[40px]">
                <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                    {" "}
                    Let’s Build Together{" "}
                    <Icons.BtnArrowBlue className={"ms-6"} />
                </Link>
            </div>
            <section className="bg-[url('/images/iot2.webp')] bg-no-repeat bg-cover bg-fixed py-20">
                <div className="container mx-auto">
                    <div className={`${style.grid.base} items-center`}>
                        <div className={`${style.grid.span(4)} p-3 2xl:p-0`}>
                            <dataIcons.ModernizeReact1 />
                            <h2 className="text-white">Why Choose Seasia for Enterprise IoT Development?</h2>
                            <p className="text-white">Seasia can be your trusted partner in unlocking the potential of IoT, providing a unique blend of experience, innovation, and client-focused service.</p>
                        </div>
                        <div className={`${style.grid.span(1)} `} />
                        <div className={`${style.grid.span(7)}`}>
                            <div
                                className={`${style.grid.base} items-start mt-6 offerings-odd text-white p-3 backdrop-blur-[35px] !border-l-0`}
                                style={{ gap: "0" }}
                            >
                                {whyModernize.map((modernize, index) => {
                                    const IconComponent = dataIcons[modernize.iconName];
                                    return (
                                        <div
                                            className={`${style.grid.span(6)} items`}
                                            key={index}
                                        >
                                            <FlexiCard
                                                title={modernize.title}
                                                description={modernize.description}
                                                icon={<IconComponent />}
                                                iconPosition="left"
                                            />
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
                <EveryNeed
                    title="Flexible Engagement Models for Enterprise IoT"

                    items={needsData}
                />
                <div className="text-center  mt-20">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                       Schedule a Call{" "}
                        <span className="text-primary">
                            <Icons.BtnArrow />
                        </span>
                    </Link>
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
                                <h2> Industry-Specific Use Cases of IoT for Smart Enterprises</h2>

                                <Link
                                    className="btn btn-lg mt-10 bg-white btn-outline text-[#2C2C2C]"
                                    href="/industries"
                                >
                                    See all Industries
                                    <Icons.BtnArrowBlue className="ms-2" />
                                </Link>

                            </div>
                        </div>
                        <div className={`${style.grid.span(7)} text-white `}>
                            <ProvedChips data={chipsData} />
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover bg-fixed py-20">
                <ProvenResults
                    title="Client Results & Case Studies"
                    linkText="Explore All Case Studies"
                    linkHref="/case-studies"
                    caseStudies={caseStudiesData}
                />
            </section>
            <HomePortfolioSection />

            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
                <Process
                    title="Navigating the IoT Development Process"
                    description="We begin with impact mapping and ROI modelling, then choose the best-fit tech, whether that’s a hyperscaler stack, open-source framework, or a custom combination."
                    steps={stepsData}
                />

            </section>

            <section className="py-16 px-3  2xl:px-0">
                <div className="container mx-auto flex flex-col md:flex-row md:items-center">
                    <h2 className="font-bold md:w-1/4 mb-8 md:mb-0">
                        Key Highlights
                    </h2>
                    <div className="md:w-3/4">
                        <div className={`${style.flexGridKey.base}`}>
                            {keyHighlight.map((item, index) => (
                                <Keyhighlight isTwoCards={true} key={index} {...item} />
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <AOSWrapper>
                <TechStackSection title='Technology Stack & Platforms  Seasia Infotech Uses' techStackData={techStackiotSolutionData} />
            </AOSWrapper>

            <section className="bg-[url('/images/bg-white.webp')] bg-no-repeat bg-cover bg-fixed py-16 px-3 2xl:px-0">
                <h2 className="text-center text-dark">Not Sure Which<span className="text-primary mx-2">Stack Fits?</span></h2>
                <div className="text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Request IoT Advisory{" "}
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
            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover   py-20 px-3 2xl:px-0">
                <div className="container mx-auto">
                    <h2 className="text-center">Frequently asked questions</h2>
                    <p className="mt-3 mb-6 text-center fw-semibold">
                        Everything you need to know about us
                    </p>
                    <FAQAccordion faqs={faqs} accordionName="my-accordion-3" />
                </div>
            </section>

            <section className="bg-[url('/images/bg-white.webp')] bg-no-repeat bg-cover bg-fixed py-16 px-3 2xl:px-0">
                <h2 className="text-center text-dark">Ready to Power Your Enterprise with<span className="text-primary mx-2">Smart IoT Solutions?</span></h2>
                <p className="mt-5 mb-5 w-full 2xl:w-[60%] mx-auto text-center">
                    Let’s design, develop, and deploy enterprise IoT solutions that drive efficiency, intelligence, and innovation across your business ecosystem. Talk to an Enterprise IoT Expert.
                </p>
                <div className="text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Talk Our Experts{" "}
                        <span className="text-primary">
                            <Icons.BtnArrow />
                        </span>
                    </Link>
                </div>
            </section>

        </main>
    );
}
