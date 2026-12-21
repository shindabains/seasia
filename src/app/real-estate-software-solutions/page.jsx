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
import InsightsResources from "../components/InsightsResources";
import WhatTheySay from "../components/WhatTheySay";
import Bulleted from "../components/Bulleted";
import LeadershipSection from "../components/LeadershipSection";
import IndustryCarousel from "../components/IndustryCarousel";
import Bulletsection from "../components/Bulletsection";
import Industriesmobile from "../components/Industriesmobile";
import {
  chipsData,
  caseStudiesData,
  stepsData,
  challengesData,
  features,
  provedChipsData,
  needsData,
  offerings,
  keyHighlight,
  deliverycards, corevalue,
  faqs, testimonialsData, healthcareData,
} from "../data/real-estate"
import Corevalue from "../components/Corevalue";
import Provenbullets from "../components/Provenbullets";
// export const metadata = {
//   title: "Real Estate IT Solutions - Seasia Infotech",
//   description: "Seasia offers real estate IT solution with AI, cloud & CRM to simplify property management, boost sales & enhance client experiences.",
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
                Shaping the Future of Real Estate with
                <span className="text-primary mx-3">Intelligent PropTech Solutions  </span>

              </>
            }
            description="We design and deliver AI-powered valuations, cloud-based management, and custom real estate tech solutions that streamline operations, boost sales, and elevate the customer experience. "
            buttonText="Speak to Expert"
            buttonIcon={<Icons.BtnArrowBlue />}
            redirectTo="/contact"
          />
        </div>
      </section>
      <section className="py-16 px-3 2xl:px-0 relative">
        <div className="container mx-auto  px-4 ">
          <h2 className="!text-[32px] !leading-tight md:!text-[52px] font-bold sm:text-center sm:max-w-5xl mx-auto ">
            Solving Real Estate’s Most Pressing Technology & Business Challenges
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
        className="bg-[#1B1B1B] bg-no-repeat bg-cover bg-fixed hidden lg:block"
        style={{
          backgroundImage:
            "linear-gradient(270deg, rgba(0, 0, 0, 0.4) 46.25%, #010E27 101.95%), url('/images/real-estate.webp')  ",
        }}
      >
        <div className="">
          <div
            className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
              } `}
          >
            <div className={`${style.grid.span(5)} text-white py-20 sm:pl-10 mx-auto self-stretch  2xl:max-w-4xl`}>
              <div className="sticky top-[200px] ">
                <Icons.Realestate className={"mb-4"} />
                <h2 className="max-w-xl  !leading-normal !text-3xl 2xl:!text-[42px]">
                  End-to-End Real Estate Technology Solutions We Deliver
                </h2>
                <p className="max-w-lg mt-5">Our Real Estate IT Solutions empower property businesses with automation, AI, and cloud technologies to streamline workflows and boost ROI. </p>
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

                <h3 className="!lg:max-w-[360px]">  End-to-End Real Estate Technology Solutions We Deliver
                </h3>
                <p className="mt-5 mb-4 !lg:max-w-[350px]">
                  Our Real Estate IT Solutions empower property businesses with automation, AI, and cloud technologies to streamline workflows and boost ROI.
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
          title="Driving Digital Transformation Across the Real Estate Industry"
          linkText="Explore Real Estate Case Studies"
          linkHref="/case-studies"
          caseStudies={caseStudiesData}
        />
      </section>
      <HomePortfolioSection />
      <section className="bg-[url('/images/carousel-bg.svg')] py-10  mx-auto">
        <IndustryCarousel
          testimonials={testimonialsData}
          title={
            <>Trusted by Real Estate
              <span className="text-primary mx-3">Innovators Worldwid</span>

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
            Design Smarter, Faster, and Immersive
            <span className="text-primary">
              {" "}
              Real Estate <br /> Experiences
            </span>

          </h2>
          <p className="mt-5 mb-5 w-full  mx-auto">
            Unlock smarter, faster, and more immersive real estate solutions tailored to your business needs. Ready to innovate?
          </p>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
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

{
  /* <div className="engagemodel">
 <div className={`${style.flexGrid.base} mt-10`}>
            <div className={`${style.flexGrid.item} text-white`}>
              <Icons.Legacy />
              <h5 className="my-4">AI Center of Excellence</h5>
              <ul>
                <li className="mb-4 p-3 bg-primary">
                  <p>You want to build in-house capability.</p>
                </li>
                <li className="mb-4">
                  <p>
                    Includes: Full-time cross-functional squad, shared OKRs.
                  </p>
                </li>
              </ul>
            </div>
 
            <div className={`${style.flexGrid.item} text-white legacy-item`}>
              <Icons.Legacy />
              <h5 className="my-4">Dedicated AI Team</h5>
              <ul>
                <li className="mb-4 p-3 bg-white/10">
                  <p>Ideal When: You need sustained roadmap execution.</p>
                </li>
                <li className="mb-4">
                  <p>Includes: Hiring support, process playbooks, training.</p>
                </li>
              </ul>
            </div>
            <div className={`${style.flexGrid.item} text-white `}>
              <Icons.Legacy />
              <h5 className="my-4">PoC/MVP Build</h5>
              <ul>
                <li className="mb-4 p-3 bg-primary">
                  <p>Ideal When: You must validate business value fast.</p>
                </li>
                <li className="mb-4">
                  <p>
                    Includes: 8-week sprint, success metrics, executive demo.
                  </p>
                </li>
              </ul>
            </div>
 
            <div className={`${style.flexGrid.item} text-white  `}>
              <div>
                <Icons.Legacy />
                <h5 className="my-4">PoC/MVP Build</h5>
                <ul>
                  <li className="mb-4 p-3 bg-primary">
                    <p>Ideal When: You must validate business value fast.</p>
                  </li>
                  <li className="mb-4">
                    <p>
                      Includes: 8-week sprint, success metrics, executive demo.
                    </p>
                  </li>
                </ul>
              </div>
            </div>
 
            <div className={`${style.flexGrid.item} text-white `}>
              <Icons.Legacy />
              <h5 className="my-4">On-Demand Prompt Engineering</h5>
              <ul>
                <li className="mb-4 p-3 bg-primary">
                  <p>Ideal When: Your team needs expert LLM tuning.</p>
                </li>
                <li className="mb-4">
                  <p>Includes: Hourly or sprint-based micro-engagements.</p>
                </li>
              </ul>
            </div>
          </div>
</div> */
}
