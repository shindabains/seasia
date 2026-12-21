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
import Provenbullets from "../components/Provenbullets";
import IndustryCarousel from "../components/IndustryCarousel";
import WhatTheySay from "../components/WhatTheySay";
import LeadershipSection from "../components/LeadershipSection";
import Industriesmobile from "../components/Industriesmobile";
import InsightsResources from "../components/InsightsResources";
import {
  chipsData,
  caseStudiesData,
  stepsData,
  features,
  needsData,
  offerings,
  challengesData,
  provedChipsData,
  keyHighlight,
  deliverycards, corevalue,
  faqs, testimonialsData,
} from "../data/communication"
import Corevalue from "../components/Corevalue";
import Bulleted from "../components/Bulleted";
// export const metadata = {
//   title: "Communication and Media Technology Solution - Seasia",
//   description: "Seasia offers Communication and Media Technology Solution that helps companies modernize networks, speed time-to-market & drive digital transformation.",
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
                Revolutionizing Communication & Media <br /> with
                <span className="text-primary mx-3">Custom OTT & AI Solutions   </span>

              </>
            }
            description="Harness the power of tailored software, intelligent analytics, and immersive OTT platforms. With expertise in OTT platform development solutions, we help you captivate audiences, optimize workflows, and accelerate monetization from seamless live streaming to automated content insights."
            buttonText="Talk to Our Team"
            buttonIcon={<Icons.BtnArrowBlue />}
            redirectTo="/contact"
          />
        </div>
      </section>
      <section className="py-16 px-3 2xl:px-0 relative">
        <div className="container mx-auto   ">
          <h2 className="!text-[30px] !leading-tight md:!text-[52px]  font-bold sm:text-center sm:max-w-6xl mx-auto ">
            Solving Communication & Media’s Most Critical Operational & Engagement Challenges
          </h2>
          <p className="sm:text-center mt-5">As a comprehensive communication and media technology solution provider, Seasia addresses real-world challenges with scalable, intelligent platforms.</p>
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
            "linear-gradient(270deg, rgba(0, 0, 0, 0.4) 46.25%, #010E27 101.95%), url('/images/communication.webp')  ",
        }}
      >
        <div className="">
          <div
            className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
              } `}
          >
            <div className={`${style.grid.span(5)} text-white py-20 sm:pl-10 mx-auto self-stretch  2xl:max-w-4xl`}>
              <div className="sticky top-[200px] ">
                <Icons.Comunication className={"mb-4"} />
                <h2 className="max-w-xl  !leading-normal ">
                  Driving Growth for Communication, Media & Entertainment Enterprises
                </h2>
                <p className="max-w-lg mt-5">Our communication and media technology solutions are built to power content delivery, audience engagement, monetization, and digital transformation across platforms.</p>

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

                <h3 className="!lg:max-w-[360px]">  Driving Growth for Communication, Media & Entertainment Enterprises
                </h3>
                <p className="mt-5 mb-4 !lg:max-w-[350px]">
                  Our communication and media technology solutions are built to power content delivery, audience engagement, monetization, and digital transformation across platforms.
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
          title="Delivering Impact Across the Communication & Media Ecosystem"
          linkText="Explore Communication & Media Case Studies"
          linkHref="/case-studies"
          caseStudies={caseStudiesData}
        />
      </section>

      <HomePortfolioSection />

      <section className="bg-[url('/images/carousel-bg.svg')]   mx-auto">

        <IndustryCarousel
          testimonials={testimonialsData}
          title={
            <>Trusted by Global Broadcasters, Streaming Platforms & <br />
              <span className="text-primary mx-3">Communication Providers</span>

            </>
          }
        />

      </section>
      {/* <section className="" >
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
            Engineer the Future of
            <span className="text-primary">
              {" "}
              Communication & Media with Us
            </span>

          </h2>
          <p className="mt-5 mb-5 w-full sm:w-[60%] mx-auto">
            Let us build smarter, faster, and more engaging communication and media experiences powered by custom software, OTT solutions, and AI-driven innovation.  We are here to make your next success story for your launching or scaling.
          </p>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white btn-outline " href={"/contact"}>
              {" "}
              Book a Consult
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
