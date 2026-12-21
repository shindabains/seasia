import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import * as Icon from "../data/icons";
import Industriesmobile from "../components/Industriesmobile";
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
import Challenges from "../components/Challenges";
import Industrieschips from "../components/Industrieschips";
import InsightsResources from "../components/InsightsResources";
import WhatTheySay from "../components/WhatTheySay";
import Provenbullets from "../components/Provenbullets";
import Bulleted from "../components/Bulleted";
import IndustryCarousel from "../components/IndustryCarousel";
import {
  chipsData,
  caseStudiesData,
  stepsData,
  features,
  needsData,
  offerings,
  keyHighlight,
  deliverycards,
  provedChipsData,
  challengesData,
  faqs,
  testimonialsData
} from "../data/telecom"
// export const metadata = {
//   title: "Telecom Technology Solutions - Seasia Infotech",
//   description: "Seasia offers telecom technology solutions, including OSS/BSS, VoIP, and AI-driven systems to optimize billing, security, and network performance.",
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
                Transforming Telecom <br /> with
                <span className="text-primary"> AI, Automation, and <br /> Engineering </span>
                at Scale
              </>
            }
            description="From network optimization and private 5G roll-outs to OSS/BSS modernization and cloud-native platforms, we design and build business-critical telecom systems that boost performance, unlock new revenue streams, and keep customers loyal."
            buttonText="Talk to Telecom Expert"
            buttonIcon={<Icons.BtnArrowBlue />}
            redirectTo="/contact"
          />
        </div>
      </section>
      <section className="py-16 px-3 2xl:px-0 relative">
        <div className="container mx-auto  sm:px-4 ">
          <h2 className="!text-[32px] !leading-tight md:!text-[42px]  sm:!text-[52px] font-bold sm:text-center sm:max-w-5xl mx-auto ">
            Solving Telecom Industry’s Most Critical Operational & Strategic Challenges
          </h2>
          <p className="sm:text-center mt-5">5G connections soared past 2.25 billion in 2024, growing four times faster than 4G LTE, and customer expectations are rising just as quickly.</p>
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
        </div>
      </section>
      <section
        className="bg-[#1B1B1B] bg-no-repeat bg-cover bg-fixed hidden lg:block"
        style={{
          backgroundImage:
            "linear-gradient(270deg, rgba(0, 0, 0, 0.4) 46.25%, #010E27 101.95%), url('/images/telecom.webp')  ",
        }}
      >
        <div className="mx-auto">
          <div
            className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
              } `}
          >
            <div className={`${style.grid.span(5)} text-white py-20 sm:pl-10 mx-auto self-stretch  2xl:max-w-4xl`}>
              <div className="sticky top-[200px] ">
                <Icons.Telecom className={"mb-4"} />
                <h2 className="sm:max-w-lg">
                  What We Deliver <br />for Telecom Enterprises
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

                <h3 className="!lg:max-w-[360px]">What We Deliver for Telecom Enterprises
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
      <section className="py-16 sm:py-30 px-3  2xl:px-0">
        <div className="container mx-auto flex flex-col md:flex-row md:items-center">
          <h2 className="font-bold md:w-1/4 mb-8 md:mb-0">
            Why Now?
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


      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover bg-fixed pt-4 sm:pt-20">
        <Provenbullets
          title="Delivering Impact Across the Telecom Ecosystem "
          linkText="Explore Case Study Archive"
          linkHref="/case-studies"
          caseStudies={caseStudiesData}
        />
      </section>
      <HomePortfolioSection />

      <section className="bg-[url('/images/carousel-bg.svg')] py-10  mx-auto">
        <IndustryCarousel
          testimonials={testimonialsData}
          title={
            <>Trusted by Global
              <span className="text-primary mx-3">Telecom Players</span>

            </>
          }
        />

      </section>

      <section className="cotainer mx-auto ">
        <WhatTheySay />
      </section>
      <section className="container mx-auto ">
        <InsightsResources />
      </section>
      <section className="py-16 sm:py-25 px-3  2xl:px-0">
        <div className="container mx-auto  items-center">
          <h2 className="font-bold text-center mb-10">
            Enterprise-Grade Delivery, Built for the Telecom Industry
          </h2>
          <div className="">
            <div className={`${style.deliveryGrid.base}`}>
              {deliverycards.map((item, index) => (
                <Deliverycards key={index} {...item} />
              ))}
            </div>
          </div>
        </div>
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
            Ready to
            <span className="text-primary">
              {" "}
              Re-Invent Your Network?
            </span>

          </h2>
          <p className="mt-5 mb-5 w-full 2xl:w-[60%] mx-auto">
            Seasia merges deep telecommunication technology consulting expertise with battle-tested engineering to accelerate your journey, whether it’s edge computing for telecom operators, telecom data analytics solutions, or 5G network solutions for telecom providers.
          </p>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Talk to Expert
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
