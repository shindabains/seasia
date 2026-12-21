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
import IndustryCarousel from "../components/IndustryCarousel";
import WhatTheySay from "../components/WhatTheySay";
import LeadershipSection from "../components/LeadershipSection";
import InsightsResources from "../components/InsightsResources";
import Provenbullets from "../components/Provenbullets";
import Bulleted from "../components/Bulleted";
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
} from "../data/logistics"
import Corevalue from "../components/Corevalue";
// export const metadata = {
//   title: "Logistics Industry Solutions | Supply-Chain Automation - Seasia",
//   description: "Seasia offers end-to-end Logistics Industry Solutions, including freight, ERP & Supply-Chain Automation to improve efficiency, traceability & scalability.",
// };

export default function aiCognitiveTechnologies() {
  return (
    <main>
      <section className={style.bannerBack.base}>
        <div className="container mx-auto h-full flex items-center">
          <InnerBanner
            highlight=""
            title={
              <>
                Transforming Supply Chains with Intelligent,
                <span className="text-primary"> Custom- <br />Built Logistics Solutions </span>

              </>
            }
            description="We develop AI-powered logistics and supply chain software that enhances fleet tracking, automates warehouse processes, optimizes routes, cuts costs, and delivers real-time visibility across your entire operation. "
            buttonText="Connect With an Expert"
            buttonIcon={<Icons.BtnArrowBlue />}
            redirectTo="/contact"
          />
        </div>
      </section>
      <section className="py-16 px-3 2xl:px-0 relative">
        <div className="container mx-auto  px-4 ">
          <h2 className="!text-[30px] !leading-tight md:!text-[52px] font-bold sm:text-center max-w-6xl mx-auto ">
            Tackling Critical Logistics Challenges with Advanced Technology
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
            "linear-gradient(270deg, rgba(0, 0, 0, 0.4) 46.25%, #010E27 101.95%), url('/images/logistics.webp')  ",
        }}
      >
        <div className="">
          <div
            className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
              } `}
          >
            <div className={`${style.grid.span(5)} text-white py-20 sm:pl-10 mx-auto self-stretch  2xl:max-w-4xl`}>
              <div className="sticky top-[200px] ">
                <Icons.Logistics className={"mb-4"} />
                <h2 className="max-w-xl  !leading-normal !text-3xl 2xl:!text-[42px]">
                  Advanced Tech <br />Solutions for Smarter Logistics and Supply <br /> Chain Management
                </h2>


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

                <h3 className="!lg:max-w-[360px]">  Advanced Tech Solutions for Smarter Logistics and Supply Chain Management
                </h3>



                <Link href="/industries" className="btn bg-white text-black btn-outline mt-4 sm:mt-0">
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
          head="Driving Innovation and Performance in Transportation & Fleet Management"
          linkText="Explore All Case Studies"
          linkHref="/case-studies"
          caseStudies={caseStudiesData}
        />
      </section>
      <HomePortfolioSection />
      <section className="bg-[url('/images/carousel-bg.svg')] py-10  mx-auto">

        <IndustryCarousel
          testimonials={testimonialsData}
          title={
            <>
              <span className="text-primary sm:mx-3 mr-3">Preferred by Top</span>
              Logistics and Supply Chain Leaders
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
          <h2>
            Build Smarter, Faster, and Scalable
            <span className="text-primary">
              {" "}
              Logistics Solutions
            </span>

          </h2>
          <p className="mt-5 mb-5 w-full mx-auto">
            Partner with us to build smarter, faster, and scalable logistics solutions powered by AI, IoT, and cloud-based platforms.
          </p>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Request Custom Proposal
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}

