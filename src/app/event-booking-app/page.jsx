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
//     title: "Data-driven Discovery of Locations Using Our Real Estate App",
//     description: "From discovering cities & combining filters to renting locations online & watching competitors get more things done with our comprehensive real estate app.",
// };
import ProjectOverview2 from "../components/ui/ProjectOverview2";
import {
    chipsData,
    caseStudiesData,
    healthcareData,
} from "../data/event-data"


export default function ArtificialIntelligenceConsulting() {
    const techStackEventManagData = [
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
                { name: ".NET Core", icon: "/images/icons/dotNet.svg" },
            ],
        },
        {
            category: "Database",
            items: [
                { name: "MongoDB", icon: "/images/icons/mongodb.svg" },
                { name: "MySQL", icon: "/images/icons/mySql.svg" },
            ],
        },
        {
            category: "Cloud",
            items: [
                { name: "", icon: "/images/icons/aws.svg" },
                { name: "Azure", icon: "/images/icons/azure.svg" },
            ],
        },
        {
            category: "Payment Gateways",
            items: [
                { name: "", icon: "/images/icons/stripe.svg" },
                { name: "Razorpay", icon: "/images/icons/razorpay.svg" },
            ],
        },
        {
            category: " Other Tools",
            items: [
                { name: "Firebase", icon: "/images/icons/firebase.svg" },
                { name: "Google Maps API", icon: "/images/icons/google-maps.svg" },
                { name: "", icon: "/images/icons/twilio.svg" },
            ],
        },
        {
            category: "Methodology",
            items: [
                { name: "Agile", icon: "/images/icons/agile.svg" },
                { name: "Sprints", icon: "/images/icons/sprint.svg" },
                { name: "Continuous Testing", icon: "/images/icons/continousTest.svg" },
                { name: "Feedback Loops", icon: "/images/icons/feedbackLoop.svg" },
            ],
        },
    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/event-new.jpg"
                split
                imageBleed
                imageClass="object-cover object-right"
                title={`The Smart Event Booking App Transforming<span class='text-primary'> Live Experiences at Chase Center </span> `}
                paragraph="Chase Center partnered with Seasia Infotech, a leading event booking app development company, to create a next-gen event booking mobile app that reimagines how fans discover, book, and manage events all in one place. The goal was simple: make event experiences smoother, faster, and more personalized.
"
                //item="The result:"
                paragraph1="Built with powerful dashboards, real-time updates, and secure payment integration, this event management app empowers both users and organizers alike. With seamless UX design and a strong tech foundation, Seasia delivered a custom event booking solution that sets new benchmarks for convenience, engagement, and scalability."
                buttonLink="/contact"
                buttonText={"Talk to Our Team"}
                 paddingY="2xl:py-7 py-16"
            />
            {/* <div className={style.spacer.base}></div> */}

            <section className="px-2 xl:px-10">

                <ProjectOverview2
                    title="Project Overview"
                    paragraphs={[
                        "Chase Center, a premier sports and entertainment arena, wanted to elevate its audience experience with a digital-first event management app. The goal was to move away from traditional ticketing systems and create a comprehensive event booking mobile app that made discovering and booking events effortless.",
                        "The vision was to build a smart, scalable, and user-centric platform that delivered real-time event updates, intuitive navigation, and secure payment options all while reflecting Chase Center’s premium brand identity.", "Seasia Infotech, known for its mobile app development for event management, collaborated closely with the client to develop a platform that improved audience engagement and streamlined event operations for organizers."
                    ]}
                    industryLabel="INDUSTRY"
                    industryName="Event Management"
                    durationLabel="PROJECT DURATION"
                    durationValue="1 Year"
                    mainImage="/images/event2.png"
                // listItems={[
                //     "Search and filter properties across cities, streets, and brands worldwide.",
                //     "View detailed insights, including current tenants, size, status, and historic data. ",
                //     "Visualize store locations using dynamic, zoom-enabled maps.",
                //     "Track competitor activity and brand expansions with ease."
                // ]}
                // closingParagraph="The result is a custom property listing and mapping app that turns complex real estate data into actionable intelligence. "
                />



            </section>



            <section className="bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Business Challenges</h2>
                    <p className="text-center mt-2 sm:mx-auto sm:max-w-[60%]">Before partnering with Seasia, Chase Center faced challenges such as:</p>
                    <Feature
                        title="Business Challenge"
                        linkText=""
                        linkHref=""
                        caseStudies={caseStudiesData}
                    />
                    {/* <p className="text-center mt-2 sm:mx-auto ">These challenges demanded more than a typical real estate app development approach. They required a robust data intelligence framework capable of managing scale and complexity.</p> */}
                </div>
            </section>
            <section className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
                <div className="container mx-auto">
                    <div className=" backdrop-blur-lg shadow-2xl bg-black/10 px-3 2xl:p-20">
                        <h2 className="text-center text-white">
                            Seasia’s Solution
                        </h2>
                        <p className="text-center text-white  sm:mx-auto" >Seasia Infotech addressed these challenges through a custom-built event booking mobile app designed for both users and organizers. Our team focused on user experience, scalability, and security, ensuring seamless performance during high-demand periods. As a ticket booking app development company, Seasia ensured that every feature was optimized for usability and growth.  </p>
                        <p className="font-bold text-center sm:mx-auto text-white"> Here’s how Seasia delivered success:  </p>
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"User-Friendly Mobile Interface"}
                                    description={
                                        <>
                                            {" "}
                                            Built an intuitive app for effortless event discovery and booking.                                       </>
                                    }
                                    icon={<Icons.Event5 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Real-Time Event Updates"}
                                    description={
                                        <>
                                            Integrated APIs for live seat availability, event status, and notifications.                  </>
                                    }
                                    icon={<Icons.Event6 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Secure Payment Integration"}
                                    description={
                                        <>
                                            Implemented trusted gateways like Stripe and Razorpay for safe transactions.                         </>
                                    }
                                    icon={<Icons.Event7 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item  border-[#434343]`}>
                                <FlexiCard
                                    title={"Organizer & Admin Dashboards"}
                                    description={
                                        <>
                                            Enabled easy event creation, management, and performance analytics.                             </>
                                    }
                                    icon={<Icons.Event8 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item  border-[#434343]`}>
                                <FlexiCard
                                    title={"Cloud-Based Architecture"}
                                    description={
                                        <>
                                            Leveraged AWS/Azure for reliability, uptime, and scalability.                                   </>
                                    }
                                    icon={<Icons.Event10 />}
                                />
                            </div>
                            <div className={`${style.grid.span(4)} text-white legacy-item  border-[#434343]`}>
                                <FlexiCard
                                    title={"Modern UI/UX"}
                                    description={
                                        <>
                                            Designed a sleek, responsive interface aligned with Chase Center’s brand values.</>
                                    }
                                    icon={<Icons.Event9 />}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <AOSWrapper>
                <TechStackSection title='Our Technology Stack' techStackData={techStackEventManagData} />
            </AOSWrapper>
            <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
                <div className="container mx-auto">
                    <div
                        className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                            }`}
                    >
                        <div className={`${style.grid.span(5)} text-white self-stretch`}>
                            <div className="sticky top-[200px]">
                                <h2>Features Delivered
                                </h2>
                                {/*      */}
                            </div>

                        </div>
                        <div className={`${style.grid.span(7)} text-white`}>
                            <ProvedChips data={chipsData} />
                        </div>
                    </div>
                </div>
            </section>
            {/* <section>
                <Bulletsection {...healthcareData} />
            </section> */}
            <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-3 2xl:px-0">

                <h2 className="sm:text-center sm:max-w-[90%]  sm:mx-auto">Empowering Live Experiences with Digital Innovation</h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[80%] mx-auto">
                    Seasia Infotech’s expertise in event management app development helped Chase Center elevate its audience experience from event discovery to booking and beyond. With scalable architecture, real-time updates, and an intuitive UX, the app has become a benchmark for digital innovation in event booking.
                </p>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[70%] mx-auto">
                    If you’re exploring how to build an event booking mobile app that offers seamless user experiences and real-time engagement, Seasia Infotech is your trusted partner. As one of the best event management app development companies, we deliver custom event booking solutions that drive lasting impact.
                </p>

                <p className="sm:mt-4 mb-5 w-full sm:text-center font-bold mx-auto">
                    Looking to build your own event booking platform?
                </p>

                <div className="sm:text-center  mt-5">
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
