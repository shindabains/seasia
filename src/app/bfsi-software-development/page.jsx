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
import Deliverycards from "../components/Corevalue"
import EveryNeed from "../components/EveryNeed";
import Industrieschips from "../components/Industrieschips";
import Challenges from "../components/Challenges";
import LeadershipSection from "../components/LeadershipSection";
import Bulleted from "../components/Bulleted";
import InsightsResources from "../components/InsightsResources";
import WhatTheySay from "../components/WhatTheySay";
import Process from "../components/Process";
import InfoSection from "../components/InfoSection";
import Engagement from "../components/Engagement";
import Carousel from "../components/Carousel"
import Bulletsection from "../components/Bulletsection";
import Industriesmobile from "../components/Industriesmobile";
import IndustryCarousel from "../components/IndustryCarousel";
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
    BFSIData,
    faqs,
    testimonialsData, healthcareData,
} from "../data/bfsi-data"
import Corevalue from "../components/Corevalue";
import Provenbullets from "../components/Provenbullets";
// export const metadata = {
//     title: "BFSI Tech - Banking, Financial Services & Insurance - Seasia",
//     description: "Seasia delivers BFSI Tech solutions to accelerate digital transformation, ensure compliance & enhance customer experience in financial services.",
// };

export default function aiCognitiveTechnologies() {
    return (
        <main>
            <section className={style.bannerBack.base}>
                <div className="container mx-auto h-full flex items-center">
                    <InnerBanner
                        highlight=""
                        title={
                            <>Custom Software Solutions Built for
                                <span className="text-primary mx-3">Banking, Financial Services & Insurance</span>

                            </>
                        }
                        description="We specialize in custom BFSI software development, delivering secure, compliant, and future-ready solutions for banking, financial services, and insurance enterprises."
                        buttonText="Speak to a BFSI Expert"
                        buttonIcon={<Icons.BtnArrowBlue />}
                        redirectTo="/contact"
                    />
                </div>
            </section>
            <section className="py-16 px-3 2xl:px-0 relative">
                <div className="container mx-auto ">
                    <h2 className="!text-[32px] !leading-tight   md:!text-[52px] font-bold sm:text-center sm:max-w-6xl mx-auto ">
                        Solving Real-World Challenges in Banking, Finance & Insurance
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
                        " url('/images/bfsi-bgg.webp')  ",
                }}
            >
                <div className="">
                    <div
                        className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                            } `}
                    >
                        <div className={`${style.grid.span(5)} text-white py-20 sm:pl-10 mx-auto self-stretch  2xl:max-w-4xl`}>
                            <div className="sticky top-[200px] ">
                                <Icons.Bfsi className={"mb-4"} />
                                <h2 className="sm:max-w-xl  !leading-normal !text-3xl 2xl:!text-[42px]">
                                    Technology <br /> Solutions Driving <br /> BFSI Innovation
                                </h2>
                                <p className="sm:max-w-sm">As a leading banking software solutions provider, Seasia delivers innovative technologies that solve complex challenges across the BFSI landscape.</p>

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

                <h3 className="!lg:max-w-[360px]">  Technology Solutions Driving BFSI Innovation
                </h3>
                <p className="mt-5 mb-4 !lg:max-w-[350px]">
                  As a leading banking software solutions provider, Seasia delivers innovative technologies that solve complex challenges across the BFSI landscape.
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

            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover bg-fixed pt-8 sm:pt-20">
                <Provenbullets
                    title="Delivering Measurable Value to BFSI Enterprises"
                    linkText="Explore BFSI Case Studies "
                    linkHref="/case-studies"
                    caseStudies={caseStudiesData}
                />
            </section>
            <HomePortfolioSection />

            <section className="bg-[url('/images/carousel-bg.svg')] py-10  mx-auto">

                <IndustryCarousel
                    testimonials={testimonialsData}
                    title={
                        <>Disconnected systems block
                            <span className="text-primary mx-3">identity verification</span>

                        </>
                    }
                />

            </section>
            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0 mx-auto">
                <Engagement
                    title="Structured & Compliant Engagement Built for BFSI"
                    subtitle="We follow a security-first, regulation-ready approach tailored for banks, NBFCs, and insurers that ensures every step aligns with industry mandates like PCI-DSS, GDPR, ISO 27001, and SOC 2. "
                    desc="Our Engagement Models"
                    items={needsData}
                />

            </section>
            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
                <Process
                    title="End-to-End Process Flow"
                    subtitle=""
                    steps={stepsData}
                />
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
                    <h2 className="sm:max-w-[90%] sm:mx-auto">
                        Let’s Build the Future of
                        <span className="text-primary">
                            {" "}
                            Banking & Finance Together
                        </span>

                    </h2>
                    <p className="mt-5 mb-5 w-full 2xl:w-[60%] mx-auto">
                        Ready to transform your BFSI operations with cutting-edge software solutions? Share your details below, and our experts will connect with you to discuss your specific requirements.
                    </p>
                    <div className="text-center mt-12">
                        <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                            {" "}
                            Get Started Now
                            <Icons.BtnArrowBlue className={"ms-2"} />
                        </Link>
                    </div>
                </div>
            </section>

        </main>
    );
}

