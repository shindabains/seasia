import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import Link from "next/link";
import InnerBanner from "../components/InnerBanner";
import FAQAccordion from "../components/FAQAccordion";
import HomePortfolioSection from "../components/HomePortfolioSection";
import EveryNeed from "../components/EveryNeed";
import Challenges from "../components/Challenges";
import Bulleted from "../components/Bulleted";
import InsightsResources from "../components/InsightsResources";
import WhatTheySay from "../components/WhatTheySay";
import Provenbullets from "../components/Provenbullets"
import IndustryCarousel from "../components/IndustryCarousel";
import Industriesmobile from "../components/Industriesmobile";
import {
  chipsData,
  caseStudiesData,
  needsData,
  provedChipsData,
  challengesData,
  faqs,
  testimonialsData
} from "../data/manufacturing"

export default function aiCognitiveTechnologies() {
  return (
    <main>
      <section className={style.bannerBack.base}>
        <div className="container mx-auto h-full flex items-center">
          <InnerBanner
            highlight=""
            title={
              <>
                <span className="text-primary">Powering Smart Manufacturing </span>
                with AI, <br /> IoT, and Scalable <br /> Software Solutions
              </>
            }
            description="We build custom manufacturing IT solutions that modernize operations, enable predictive insights, and accelerate the shift to smart factories, from shop floor to supply chain."
            buttonText="Talk to our Expert"
            buttonIcon={<Icons.BtnArrowBlue />}
            redirectTo="/contact"
          />
        </div>
      </section>
      <section className="py-16 px-3 2xl:px-0 relative">
        <div className="container mx-auto  px-4 ">
          <h2 className="!text-[32px] !leading-tight   lg:!text-[52px] font-bold sm:text-center sm:max-w-5xl mx-auto ">
            Addressing Manufacturing’s Most Pressing Operational & Innovation Challenges
          </h2>
          <img
            src="/images/plane-vector.webp"
            alt="decorative connector"
            className="absolute left-0 top-[700px] -translate-y-1/2 w-[220px] hidden 2xl:block"
          />
          <div className={`sm:mt-12 ${style.challenges.base}`}>
            {challengesData.map((item, index) => (
              <Challenges key={index} {...item} />
            ))}
          </div>
        </div>
      </section>
      <section
        className="bg-[#1B1B1B] bg-no-repeat bg-cover bg-fixed hidden lg:block "
        style={{
          backgroundImage:
            "linear-gradient(270deg, rgba(0, 0, 0, 0.4) 46.25%, #010E27 101.95%), url('/images/industries.webp')  ",
        }}
      >
        <div className=" mx-auto px-4 sm:px-0">
          <div
            className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
              } `}
          >
            <div className={`${style.grid.span(5)} text-white py-20 sm:pl-10 mx-auto  self-stretch  2xl:max-w-4xl`}>
              <div className="sticky top-[200px] ">
                <Icons.Manufacturing className={"mb-4 "} />
                <h2 className="sm:max-w-xl   !leading-tight ">
                  What We Deliver for Manufacturing <br /> Enterprises
                </h2>
                <p className="sm:max-w-lg mt-5">We are a smart manufacturing software company that combines deep domain knowledge with a full-stack technology arsenal to create resilient, scalable, and secure digital solutions for discrete, process, and hybrid manufacturers alike. </p>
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

                <h3 className="lg:max-w-[360px]">What We Deliver for Manufacturing <br /> Enterprises</h3>
                <p className="mt-5 mb-4 lg:max-w-[350px]">
                  We are a smart manufacturing software company that combines deep domain knowledge with a full-stack technology arsenal to create resilient, scalable, and secure digital solutions for discrete, process, and hybrid manufacturers alike.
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
          title="Driving Results for Forward-Looking Manufacturing Clients "
          linkText="See the Results We’ve Delivered "
          linkHref="/case-studies"
          caseStudies={caseStudiesData}
        />
      </section>
      <HomePortfolioSection />
      <section className="bg-[url('/images/carousel-bg.svg')] py-10  mx-auto background-no-repeat bg-cover">
        <IndustryCarousel
          testimonials={testimonialsData}
          title={
            <>Trusted by Modern Manufacturers
              <span className="text-primary mx-3">Around the Globe</span>

            </>
          }
        />

      </section>




      <section className=" bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <EveryNeed
          title="Flexible Engagement Models for Industrial Innovation"
          subtitle=""

          items={needsData}
        />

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
          <FAQAccordion faqs={faqs} accordionName="my-accordion-3" />
        </div>
      </section>
      <section className=" bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2 className="!leading-tight">
            Let’s Build the Future of
            <span className="text-primary">
              {" "}
              Manufacturing, Together
            </span>

          </h2>
          <p className="mt-5 mb-5 w-full sm:w-[90%] mx-auto">
            From predictive maintenance in manufacturing with IoT to custom ERP that helps mid-size manufacturers gain a competitive edge, Seasia Infotech delivers manufacturing software development services engineered for scalability, security, and measurable ROI. Ready to accelerate your digital transformation in manufacturing? Connect with our experts and discover how the right partner can turn your plant into a smart factory today.
          </p>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Let's Talk
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}

