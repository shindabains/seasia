import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import Link from "next/link";
import InnerBanner from "../components/InnerBanner";
import FAQAccordion from "../components/FAQAccordion";
import ProvenResults from "../components/ProvenResults";
import HomePortfolioSection from "../components/HomePortfolioSection";
import Challenges from "../components/Challenges";
import InsightsResources from "../components/InsightsResources";
import WhatTheySay from "../components/WhatTheySay";
import IndustryCarousel from "../components/IndustryCarousel";
import Bulletsection from "../components/Bulletsection";
import Industriesmobile from "../components/Industriesmobile";
import {
  chipsData,
  caseStudiesData,
  challengesData2,
  challengesData,
  provedChipsData, corevalue,
  faqs, testimonialsData, healthcareData,
} from "../data/healthcare"
import Corevalue from "../components/Corevalue";
import Bulleted from "../components/Bulleted";
// export const metadata = {
//   title: "Healthcare Technology Solutions - Seasia Infotech",
//   description: "Seasia delivers Healthcare Technology Solutions using AI, cloud & data insights to modernize care and improve patient outcomes.",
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
                Transforming Healthcare <br /> with
                <span className="text-primary ">  Secure, Compliant, <br />and Innovative Digital Solutions </span>
                at Scale
              </>
            }
            description="Seasia delivers cutting-edge robotics, along with AI-driven, and automation-led custom healthcare software development that meets HIPAA, GDPR, and HL7/FHIR standards, empowering providers to enhance patient care, streamline operations, and safeguard sensitive medical data with confidence. "
            buttonText="Connect with an Expert"
            buttonIcon={<Icons.BtnArrowBlue />}
            redirectTo="/contact"
          />
        </div>
      </section>
      <section className="py-16 px-3 2xl:px-0 relative">
        <div className="container mx-auto  ">
          <h2 className="!text-[32px] !leading-tight   md:!text-[52px] font-bold text-center max-w-4xl mx-auto ">
            Addressing Healthcare’s Most Urgent Digital and Compliance Challenges
          </h2>
          <img
            src="/images/plane-vector.webp"
            alt="decorative connector"
            className="absolute left-0 top-[700px] -translate-y-1/2 w-[220px] hidden 2xl:block"
          />
          <div className={`sm:mt-12 ${style.challenges.base}`}>
            {challengesData.map((item, index) => (
              <Challenges imgWidth="w-40 md:w-64 2xl:w-80"
                imgHeight="h-20 md:h-54 2xl:h-75" key={index} {...item} />
            ))}
          </div>
          <div className={`sm:mt-12 ${style.challenges.base}`}>
            {challengesData2.map((item, index) => (
              <Challenges imgWidth="w-40 md:w-64 2xl:w-80"
                imgHeight="h-20 md:h-54 2xl:h-75" key={index} {...item} />
            ))}
          </div>
        </div>
      </section>
      <section
        className="bg-[#1B1B1B] bg-no-repeat bg-cover bg-fixed hidden lg:block"
        style={{
          backgroundImage:
            "linear-gradient(270deg, rgba(0, 0, 0, 0.4) 46.25%, #010E27 101.95%), url('/images/healthcare.webp')  ",
        }}
      >
        <div className="">
          <div
            className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
              } `}
          >
            <div className={`${style.grid.span(5)} text-white py-20 sm:pl-10 mx-auto self-stretch  2xl:max-w-4xl`}>
              <div className="sticky top-[200px] ">
                <Icons.Healthcare className={"mb-4"} />
                <h2 className="max-w-xl  !leading-normal !text-3xl 2xl:!text-[42px]">
                  Full-Spectrum <br /> Healthcare Technology Solutions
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

                <h3 className="!lg:max-w-[360px] mb-4 sm:mb-0">  Full-Spectrum Healthcare Technology Solutions
                </h3>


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
      {/* Key Highlights Section */}
      <section className="py-16 sm:py-25 px-3  2xl:px-0">
        <div className="container mx-auto items-center">
          <h2 className=" font-bold !leading-tight !sm:leading-normal sm:text-center">
            Why Now – The Critical Shift in Healthcare Technology
          </h2>
          <p className="sm:text-center mb-8">The healthcare industry is at a tipping point, driven by patient expectations, digital-first care models, and rising security demands. </p>
          <div className="">
            <div className={`${style.corevalue.base}`}>
              {corevalue.map((item, index) => (
                <Corevalue isTwoCards={true} key={index} {...item} />
              ))}
            </div>
          </div>
        </div>
      </section>


      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover bg-fixed sm:pt-20">
        <ProvenResults
          title="Proven Impact in the Real World  "
          linkText="View All Healthcare Case Studies"
          linkHref="/case-studies"
          caseStudies={caseStudiesData}
        />
      </section>
      <HomePortfolioSection />
      <section className="bg-[url('/images/carousel-bg.svg')] py-10  mx-auto">

        <IndustryCarousel
          testimonials={testimonialsData}
          title={
            <>Chosen by Leading
              <span className="text-primary mx-3">Healthcare Innovators</span>

            </>
          }
        />

      </section>
      {/* <section className="container mx-auto py-20 px-4 sm:px-0">
        <div>

          <div className="grid grid-cols-12 items-center">


            <div className="col-span-12 md:col-span-6 order-1 md:order-1 md:pl-20">

              <img src="/images/healthcare-sec.png" alt="" className="sm:w-full h-auto" />
            </div>


            <div className="col-span-12 md:col-span-6 border-[12px] border-[#337BFF1A] bg-white/50 backdrop-blur-[35px] shadow-[0px_4px_54px_0px_rgba(0,0,0,0.05)] p-8 relative left-0 md:left-[-100px] order-2 md:order-2">
              <h3 className="">
                Enterprise‑Grade
              </h3>
              <h3>
                Delivery You Can Trust
              </h3>
              <div className="border-b border-[4px] border-[#4284F4] w-[100px] my-5"></div>
              <ul className=" space-y-4 ">
                <li>
                  Flexible onshore, offshore, and hybrid engagement models.
                </li>
                <li>
                  Dedicated, domain‑specialized healthcare development teams.
                </li>
                <li>
                  Compliance‑led DevSecOps baked into every delivery stage.
                </li>
                <li>
                  Partnered with AWS, Microsoft Cloud for Healthcare
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section> */}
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
            Let’s Build the Future of
            <span className="text-primary">
              {" "}
              Healthcare, Securely
            </span>

          </h2>
          <p className="mt-5 mb-5 w-full 2xl:w-[60%] mx-auto">
            From HIPAA‑compliant telehealth to AI‑powered predictive care analytics, we deliver digital transformation in healthcare without compromise, helping you improve patient care, efficiency, and trust in an increasingly digital world.
          </p>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Talk to the Expert
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}

