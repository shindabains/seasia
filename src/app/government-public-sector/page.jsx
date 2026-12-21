import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import * as Icon from "../data/icons";
import Link from "next/link";
import Image from "next/image";
import TrustedExcellence from "../components/TrustedExcellence";
import InnerBanner from "../components/InnerBanner";
import FeatureList from "../components/FeatureList";
import FlexiCard from "../components/FlexiCard";
import EngagementCard from "../components/EngagementCard";
import FAQAccordion from "../components/FAQAccordion";
import Keyhighlight from "../components/Keyhighlight"
import ProvedChips from "../components/ProvedChips";
import ProvenResults from "../components/ProvenResults";
import HomePortfolioSection from "../components/HomePortfolioSection";
import Process from "../components/Process";
import Deliverycards from "../components/Corevalue"
import EveryNeed from "../components/EveryNeed";
import Industrieschips from "../components/Industrieschips";
import Challenges from "../components/Challenges";
import LeadershipSection from "../components/LeadershipSection";
import Bulleted from "../components/Bulleted";
import InsightsResources from "../components/InsightsResources";
import WhatTheySay from "../components/WhatTheySay";
import IndustryCarousel from "../components/IndustryCarousel";
import Bulletsection from "../components/Bulletsection";
import Industriesmobile from "../components/Industriesmobile";
import {
    chipsData,
    caseStudiesData,
    challengesData,
    stepsData,
    features,
    needsData,
    offerings,
    keyHighlight,
    deliverycards, corevalue,
    provedChipsData,
    faqs, testimonialsData, healthcareData,
} from "../data/govt-data"
import Corevalue from "../components/Corevalue";
import Provenbullets from "../components/Provenbullets";
// export const metadata = {
//     title: "Digital Solutions for Government and Public Sector - Seasia",
//     description: "Seasia offers Government and Public Sector solutions with AI, cloud & security to enhance citizen services, ensure compliance & drive transformation.",
// };

export default function aiCognitiveTechnologies() {
    return (
        <main>
            <section className={style.bannerBack.base}>
                <div className="container mx-auto h-full flex items-center">
                    <InnerBanner
                        highlight=""
                        title={
                            <>Redefining Public Sector Excellence Through
                                <span className="text-primary mx-3">Digital Innovation and Citizen Engagement</span>

                            </>
                        }
                        description="We deliver custom government and public sector software development that modernizes operations, boosts citizen engagement, and ensures compliance transforming how public services connect with citizens. "
                        buttonText="Talk to Tech Expert"
                        buttonIcon={<Icons.BtnArrowBlue />}
                        redirectTo="/contact"
                    />
                </div>
            </section>
            <section className="py-16 px-3 2xl:px-0 relative">
                <div className="container mx-auto  px-4 ">
                    <h2 className="!text-[32px] !leading-tight md:!text-[52px] font-bold sm:text-center sm:max-w-8xl mx-auto ">
                        Tackling the Public Sector’s Most Pressing Digital Transformation & Compliance Challenges
                    </h2>

                    <img
                        src="/images/plane-vector.webp"
                        alt="decorative connector"
                        className="absolute left-0 top-[700px] -translate-y-1/2 w-[220px] hidden 2xl:block"
                    />
                    <div className={`sm:mt-12 ${style.challenges.base}`}>
                        {challengesData.map((item, index) => (
                            <Challenges imgWidth="w-80"
                                imgHeight="h-120" key={index} {...item} />
                        ))}
                    </div>
                </div>
            </section>
            <section
                className="bg-[#1B1B1B] bg-no-repeat bg-cover bg-fixed hidden lg:block"
                style={{
                    backgroundImage:
                        " url('/images/govt-bg.webp')  ",
                }}
            >
                <div className="">
                    <div
                        className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                            } `}
                    >
                        <div className={`${style.grid.span(5)} text-white py-20 sm:pl-10 mx-auto  self-stretch  2xl:max-w-4xl`}>
                            <div className="sticky top-[200px] ">
                                <Icons.Govt className={"mb-4"} />
                                <h2 className="max-w-xl  !leading-normal !text-3xl 2xl:!text-[42px]">
                                    What We Deliver for Governments & Public Institutions
                                </h2>
                                <p className="sm:max-w-lg">At Seasia, we empower governments and public institutions with tailored and compliance-ready custom government and public sector software development solutions that enhance efficiency, transparency, and citizen engagement.</p>

                            </div>

                        </div>
                        <div className={`${style.grid.span(7)} text-white backdrop-blur-lg shadow-2xl bg-[rgba(15,25,51,0.51)] p-0 2xl:p-12 2xl:pl-0 `}>
                            <Bulleted data={provedChipsData} />
                        </div>
                    </div>
                </div>
            </section>
            <section className="bg-[#1B1B1B] bg-no-repeat px-4  py-6 2xl:py-30 block lg:hidden ">
                <div className="container mx-auto" id="industries-section">
                    <div
                        className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                            }`}
                    >
                        <div className={`${style.grid.span(5)} text-white self-stretch`}>
                            <div className="sticky-wrapper 2xl:pt-30" data-scroll data-scroll-sticky data-scroll-target="#industries-section">

                                <h3 className="!lg:max-w-[360px]">  What We Deliver for Governments & Public Institutions
                                </h3>
                                <p className="mt-5 mb-4 !lg:max-w-[350px]">
                                    At Seasia, we empower governments and public institutions with tailored and compliance-ready custom government and public sector software development solutions that enhance efficiency, transparency, and citizen engagement.
                                </p>


                                <Link href="/industries" className="btn bg-white text-black btn-outline">
                                    View All Industries

                                    <span className="text-primary">
                                        <Icons.BtnArrow />
                                    </span>
                                </Link>

                            </div>
                        </div>

                        <div className={`${style.grid.span(7)} text-white`}>
                            <Industriesmobile data={provedChipsData} />
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover bg-fixed pt-10 sm:pt-20">
                <Provenbullets
                    head="Driving Measurable Impact Through Secure & Compliant Public Sector Innovation "
                    linkText="Explore Public Sector Case Studies "
                    linkHref="/case-studies"
                    caseStudies={caseStudiesData}
                />
            </section>
            <HomePortfolioSection />
            <section className="bg-[url('/images/carousel-bg.svg')] py-10  mx-auto">
                <IndustryCarousel
                    testimonials={testimonialsData}
                    title={
                        <>Trusted by Governments & Public Institutions Worldwide
                            <span className="text-primary sm:mx-3 mr-3"></span>

                        </>
                    }
                />

            </section>
            <section>
                <Bulletsection {...healthcareData} />;
            </section>
            {/* <section className="py-10" >
                <LeadershipSection />
            </section> */}
            <section className="cotainer mx-auto ">
                <WhatTheySay />
            </section>
            <section className="container mx-auto ">
                <InsightsResources />
            </section>

            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover   py-20 px-3 2xl:px-0">
                <div className="container mx-auto">
                    <h2 className="text-center">Frequently asked questions</h2>
                    <FAQAccordion faqs={faqs} accordionName="my-accordion-3" />
                </div>
            </section>
            <section className=" bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
                <div className="container mx-auto text-center">
                    <h2 className="sm:max-w-[80%] sm:mx-auto">
                        Join Us in Shaping a Smarter, Seamlessly Connected, and Fully
                        <span className="text-primary">
                            {" "}
                            Compliant Government.
                        </span>

                    </h2>
                    <p className="mt-5 mb-5 w-full 2xl:w-[60%] mx-auto">
                        Ready to modernize public services with secure, scalable, and citizen-first solutions? Let’s collaborate to shape the future of digital governance.
                    </p>
                    <div className="text-center mt-12">
                        <Link className="btn btn-lg bg-white  btn-outline  " href={""}>
                            {" "}
                            Book a Free Strategy Session
                            <Icons.BtnArrowBlue className={"ms-2"} />
                        </Link>
                    </div>
                </div>
            </section>

        </main>
    );
}

