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
//     title: "E-Scooter App Development -  Custom-built Electric Scooter App",
//     description: "Do you want an electric scooter app? We can develop one that tracks ride quality & location, offers multi-platform accessibility, and supports several features.",
// };

import {
    chipsData,
    caseStudiesData,
    healthcareData,


} from "../data/e-scooter-data"
import ProjectOverview from "../components/ui/ProjectOverview";

export default function ArtificialIntelligenceConsulting() {
    const techStackEscooterData = [
        {
            category: "Frontend",
            items: [
                { name: "React Native", icon: "/images/icons/react-native.svg" },
                { name: "Flutter (cross-platform)", icon: "/images/icons/flutter.svg" },
                { name: "Swift (iOS)", icon: "/images/icons/swift.svg" },
                { name: "Kotlin (Android)", icon: "/images/icons/kotlin.svg" },
            ],
        },
        {
            category: "Backend",
            items: [
                { name: "", icon: "/images/icons/nodejs.svg" },
                { name: "Django", icon: "/images/icons/django.svg" },
                { name: "Spring Boot", icon: "/images/icons/springboot.svg" },
            ],
        },
        {
            category: "Database",
            items: [
                { name: "PostgreSQL", icon: "/images/icons/postgresql.svg" },
                { name: "MongoDB", icon: "/images/icons/mongodb.svg" },
                { name: "Firebase Realtime Database", icon: "/images/icons/firebase.svg" },
            ],
        },
        {
            category: "Cloud & Hosting",
            items: [
                { name: "", icon: "/images/icons/aws.svg" },
                { name: "Azure", icon: "/images/icons/azure.svg" },
                { name: "Google Cloud", icon: "/images/icons/google-cloud.svg" },
            ],
        },
        {
            category: "Payment Integration",
            items: [
                { name: "", icon: "/images/icons/stripe.svg" },
                { name: "PayPal", icon: "/images/icons/paypal.svg" },
                { name: "Razorpay", icon: "/images/icons/razorpay.svg" },
            ],
        },
        {
            category: "Mapping & GPS",
            items: [
                { name: "Google Maps API", icon: "/images/icons/google-maps.svg" },
                { name: "Mapbox", icon: "/images/icons/mapbox.svg" },
            ],
        },
        {
            category: "AI & Analytics",
            items: [
                { name: "TensorFlow Lite", icon: "/images/icons/tensorflow.svg" },
                { name: "Scikit-learn", icon: "/images/icons/scikit-learn.svg" },
            ],
        },
        {
            category: "IoT Integration",
            items: [
                { name: "MQTT", icon: "/images/icons/mqtt.svg" },
                { name: "Bluetooth APIs", icon: "/images/icons/bluetooth.svg" },
            ],
        },
        {
            category: "Security",
            items: [
                { name: "JWT", icon: "/images/icons/jwt.svg" },
                { name: "OAuth 2.0", icon: "/images/icons/oauth.svg" },
                { name: "SSL Encryption", icon: "/images/icons/ssl.svg" },
            ],
        },
    ];

    return (
        <main>
            <HeroSection
                imageSrc="/images/e-scooter-new.jpg"
                split
                imageBleed
                title={`<span class='text-primary'>E-Scooter App Development</span> for Smarter Urban Mobility `}
                paragraph="Seasia partnered with a leading smart mobility provider to deliver a robust e-scooter app development solution. Designed for multi-platform accessibility, this solution ensures smooth operations and an exceptional user experience for sustainable urban transportation."
                buttonText="Connect with us"
                buttonLink="/contact"
                paddingY="2xl:py-7 py-16"
            />
            {/* <div className={style.spacer.base}></div> */}
            <section className="px-2 xl:px-10">
                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="About E-Scooter App Development Project"
                    paragraphs={[
                        "This initiative was designed to create a scalable, IoT-enabled platform for modern urban mobility. Built for multi-platform accessibility, it ensures seamless ridesharing, real-time monitoring, and eco-friendly transportation. By integrating advanced technologies such as IoT-based e-scooter applications and AI analytics, the project addresses traffic congestion and promotes sustainable, smart city solutions. ",

                    ]}
                    industryLabel="INDUSTRY"
                    industryName="Smart Mobility (EV)"
                    durationLabel="PROJECT DURATION"
                    durationValue={`6 to 8 months`}
                    mainImage="/images/scooter.png"
                />
            </section>

            <AOSWrapper>
                <section className="bg-[url('/images/feature-bg.webp')]">
                    <div className="py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto">
                        <h2 className="text-center" data-aos="fade-down">Project Scope & Challenges</h2>
                        <p className="text-center mt-2" data-aos="fade-up" data-aos-delay="150">
                            The project aimed to deliver a scalable, user-friendly platform for seamless micromobility management.
                        </p>
                        <p className="text-center mt-2" data-aos="fade-up" data-aos-delay="300">
                            Business Challenges:
                        </p>

                        <Feature
                            title="Business Challenge"
                            caseStudies={caseStudiesData}
                        />
                    </div>
                </section>
            </AOSWrapper>
            <section
                className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed py-20"
                data-aos="fade-up"
            >
                <div className="container mx-auto">
                    <div
                        className="backdrop-blur-lg shadow-2xl bg-black/10 px-3 2xl:p-20"
                        data-aos="zoom-in"
                        data-aos-duration="700"
                    >
                        <h2
                            className="text-center text-white"
                            data-aos="fade-down"
                            data-aos-delay="100"
                        >
                            Seasia’s Solution
                        </h2>
                        <p
                            className="text-center text-white sm:mx-auto sm:max-w-[80%]"
                            data-aos="fade-up"
                            data-aos-delay="200"
                        >
                            Seasia Infotech developed a robust e-scooter mobile app solution to
                            ensure secure, efficient, and user-friendly ride-sharing experiences
                            across multiple platforms.
                        </p>

                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            {/* Card 1 */}
                            <div
                                className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}
                                data-aos="fade-up"
                                data-aos-delay="200"
                            >
                                <FlexiCard
                                    title="IoT Integration"
                                    description="Real-time scooter tracking and smart lock control"
                                    icon={<Icons.ES1 />}
                                />
                            </div>

                            {/* Card 2 */}
                            <div
                                className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}
                                data-aos="fade-up"
                                data-aos-delay="300"
                            >
                                <FlexiCard
                                    title="AI-Powered Safety"
                                    description="Ride quality checks and driving behavior analysis"
                                    icon={<Icons.ES2 />}
                                />
                            </div>

                            {/* Card 3 */}
                            <div
                                className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}
                                data-aos="fade-up"
                                data-aos-delay="400"
                            >
                                <FlexiCard
                                    title="Multi-Platform Support"
                                    description="Apps for iOS, Android, and web with intuitive UI/UX"
                                    icon={<Icons.ES3 />}
                                />
                            </div>

                            {/* Card 4 */}
                            <div
                                className={`${style.grid.span(6)} text-white legacy-item`}
                                data-aos="fade-up"
                                data-aos-delay="500"
                            >
                                <FlexiCard
                                    title="Secure Payments"
                                    description="Multiple gateways for safe, seamless transactions"
                                    icon={<Icons.ES4 />}
                                />
                            </div>

                            {/* Card 5 */}
                            <div
                                className={`${style.grid.span(6)} text-white legacy-item`}
                                data-aos="fade-up"
                                data-aos-delay="600"
                            >
                                <FlexiCard
                                    title="QR-Based Unlocking"
                                    description="Simplified scooter access for user convenience"
                                    icon={<Icons.ES5 />}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <AOSWrapper>
                <TechStackSection techStackData={techStackEscooterData} />
            </AOSWrapper>
            <AOSWrapper>
                <section>
                    <Bulletsection {...healthcareData} />
                </section>
            </AOSWrapper>
            <section
                className="relative overflow-x-hidden bg-[url('/images/cta-bg.webp')] bg-cover bg-center py-10 sm:py-20 px-3 2xl:px-0"
                data-aos="fade-up"
            >

                <h2 className="sm:text-center sm:max-w-[90%]  sm:mx-auto" data-aos="fade-up"
                    data-aos-delay="300">Project<span className="text-primary" > Impact </span></h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[70%] mx-auto" data-aos="fade-up"
                    data-aos-delay="600">
                    This e-scooter app project demonstrates how AI-powered e-scooter apps for smart cities and urban mobility app solutions can transform transportation. The solution empowers businesses to deliver secure, scalable, and eco-friendly ride-sharing services, enabling smarter and more sustainable city transportation.
                </p>
                {/* <p className="sm:mt-4 mb-5 w-full sm:text-center font-bold mx-auto">
                Looking for a GIS platform for oil & gas infrastructure planning?
                </p> */}

                <div className="sm:text-center mt-5" data-aos="zoom-in" data-aos-delay="900">
                    <Link href="/contact" className="btn bg-white  btn-outline">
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
