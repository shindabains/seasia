import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import * as Icon from "../data/icons";
import Link from "next/link";
import Image from "next/image";
import TrustedExcellence from "../components/TrustedExcellence";
import InnerBanner from "../components/InnerBanner";
import AOSWrapper from "../components/AOSWrapper";
import FeatureList from "../components/FeatureList";
import FlexiCard from "../components/FlexiCard";
import EngagementCard from "../components/EngagementCard";
import FAQAccordion from "../components/FAQAccordion";
import Keyhighlight from "../components/Keyhighlight";
import ProvedChips from "../components/ProvedChips";
import ProvenResults from "../components/ProvenResults";
import HomePortfolioSection from "../components/HomePortfolioSection";
import Deliverycards from "../components/Corevalue";
import EveryNeed from "../components/EveryNeed";
import Bulleted from "../components/Bulleted";
import InsightsResources from "../components/InsightsResources";
import WhatTheySay from "../components/WhatTheySay";
import Process from "../components/Process";
import InfoSection from "../components/InfoSection";
import Engagement from "../components/Engagement";
import * as FintechIcons from "../fintech-software-development/fintechIcons"
import IndustryCarousel from "../components/IndustryCarousel";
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
  deliverycards,
  corevalue,
  provedChipsData,
  testimonialsData,
  BFSIData,
  faqs,
} from "../data/fintech-data";
import Corevalue from "../components/Corevalue";
// export const metadata = {
//     title: "Fintech Industry Solutions | Web, Mobile & Software – Seasia",
//     description: "Seasia Infotech provides AI-powered fintech solutions across web, mobile, and software, ensuring secure, scalable, and personalized financial platforms.",
// };
import TechStackSection from "../components/TechStackSection";
export default function aiCognitiveTechnologies() {
  const techStackElocationData = [
    {
      category: "Frontend",
      items: [
        { name: "Angular", icon: "/images/icons/angular.svg" },
        { name: "React", icon: "/images/icons/react-native.svg" },
      ],
    },
    {
      category: "Backend",
      items: [
        { name: "Node.js", icon: "/images/icons/nodejs.svg" },
        { name: "Python", icon: "/images/icons/python.svg" },
      ],
    },
    {
      category: "Database",
      items: [{ name: "PostgreSQL", icon: "/images/icons/postgresql.svg" }],
    },
    {
      category: "Mapping Integration",
      items: [{ name: "OpenStreetMap", icon: "/images/icons/openStreet.svg" }],
    },
    {
      category: "Cloud Infrastructure",
      items: [{ name: "AWS", icon: "/images/icons/aws.svg" }],
    },

    {
      category: "Architecture",
      items: [
        {
          name: "Microservices",
          icon: "/images/icons/microServiceInsurance.svg",
        },
        { name: "REST APIs", icon: "/images/icons/restApi.svg" },
      ],
    },
  ];
  return (
    <main>
      <section className={style.bannerBack.base}>
        <div className="container mx-auto h-full flex items-center">
          <InnerBanner
            highlight=""
            title={
              <>
                AI-Powered Fintech <br /> Solutions for
                <span className="text-primary mx-3">
                  Secure, <br /> Scalable, and Personalized Financial
                  Experiences
                </span>
              </>
            }
            description="Seasia crafts AI-powered fintech applications that prioritize personalization, compliance, and seamless user experience from embedded finance development to real-time local payment solutions. "
            buttonText="Talk to a Fintech Expert  "
            buttonIcon={<Icons.BtnArrowBlue />}
            redirectTo="/contact"
          />
        </div>
      </section>
      <section>
        <div className="container mx-auto">
          <TrustedExcellence
            title={"Trusted Excellence"}
            items={[
              "ISO 27001 Certified",
              "CMMI Level 5",
              "20+ Years of Excellence",
              "150+ Global Clients Served",
            ]}
          />
        </div>
      </section>
      <div className={style.spacer.base}></div>
      {/* <section className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
        <div className="container mx-auto">
          <div className=" backdrop-blur-lg shadow-2xl bg-black/10 px-3 2xl:p-20">
            <h3 className="text-center text-white">
              The Seasia Advantage in Software Maintenance & Support
            </h3>
            <p className="text-center text-white  sm:mx-auto mt-2 sm:mt-4">
              Seasia delivers reliable, efficient, and secure maintenance that
              keeps your systems running with zero guesswork and full
              accountability.
            </p>
            <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
              <div
                className={`${style.grid.span(
                  4
                )} text-white legacy-item border-b border-[#434343]`}
              >
                <FlexiCard
                  title={"24/7 Monitoring & Real-Time Alerts-"}
                  description={
                    <>
                      Round-the-clock system monitoring with instant alerts for
                      faster issue resolution..
                    </>
                  }
                  icon={<Icons.Monitor />}
                />
              </div>

              <div
                className={`${style.grid.span(
                  4
                )} text-white legacy-item border-b border-[#434343]`}
              >
                <FlexiCard
                  title={"Predictive & Preventive Maintenance -"}
                  description={
                    <>
                      Proactive strategies powered by modern DevOps practices.
                    </>
                  }
                  icon={<Icons.Maintain />}
                />
              </div>

              <div
                className={`${style.grid.span(
                  4
                )} text-white legacy-item border-b border-[#434343]`}
              >
                <FlexiCard
                  title={"Built-In Security & Compliance -"}
                  description={
                    "We follow strict protocols to protect your data and meet global standards."
                  }
                  icon={<Icons.Security1 />}
                />
              </div>

              <div className={`${style.grid.span(6)} text-white legacy-item`}>
                <FlexiCard
                  title={"Unified Team Collaboration -"}
                  description={
                    "Seamless workflow across design, development, QA, and operations."
                  }
                  icon={<Icons.Collab />}
                />
              </div>
              <div className={`${style.grid.span(6)} text-white legacy-item`}>
                <FlexiCard
                  title={"Tailored SLAs -"}
                  description={
                    "Flexible service-level agreements aligned with your business priorities."
                  }
                  icon={<Icons.Sla />}
                />
              </div>
            </div>
            <div className="text-center mt-24">
              <Link className="btn btn-lg bg-white  btn-outline  " href={""}>
                Get Your Custom Maintenance Plan
                <Icons.BtnArrowBlue className={"ms-2"} />
              </Link>
            </div>
          </div>
        </div>
      </section> */}

      <div
        className="bg-[url('/images/offeringbg.webp')]  bg-cover "
        style={{ backgroundPosition: "center" }}
      >
        <section
          className="container mx-auto backdrop-blur-lg   bg-white/10 -mt-10 py-16"
          style={{ backdropFilter: "blur(17.5px" }}
        >
          <h2 className="sm:text-center mt-8 px-3 2xl:p-0">
            Solving Fintech’s Top Digital Challenges
          </h2>

          <div
            className={`${style.grid.base} items-start mt-10 offerings-custom 2xl:px-16`}
            style={{ gap: "0" }}
          >
            {offerings.map((offering, index) => {
              const IconComponent = FintechIcons[offering.iconName];
              return (
                <div
                  className={`${style.grid.span(4)} items`}
                  key={offering.id}
                >
                  <FlexiCard
                    title={offering.title}
                    description={offering.description}
                    icon={<IconComponent />}
                    iconPosition="left"
                  ></FlexiCard>
                </div>
              );
            })}
          </div>
          {/* <div className="text-center mt-24">
            <Link className="btn btn-lg bg-white  btn-outline  " href={""}>
              {" "}
              Build a Custom Maintenance Plan
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div> */}
        </section>
      </div>

      <section
        className="bg-[#1B1B1B] bg-no-repeat bg-cover bg-fixed hidden lg:block"
        style={{
          backgroundImage:
            "url('/images/fintech-bg.webp')  ",
        }}
      >
        <div className="">
          <div
            className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
              } `}
          >
            <div className={`${style.grid.span(5)} text-white py-20 sm:pl-10 mx-auto self-stretch  2xl:max-w-4xl`}>
              <div className="sticky top-[200px] ">
                <FintechIcons.fintechsol className={"mb-4"} />
                <h2 className="max-w-xl  !leading-normal ">
                  Fintech Solutions Designed for the Future of Finance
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

                <h3 className="!lg:max-w-[360px]">  Fintech Solutions Designed for the Future of Finance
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
      <section className="   bg-fixed py-20">
        <ProvenResults
          title="Delivering Measurable Impact in Fintech Software Development"
          linkText="Explore Fintech Case Studies"
          linkHref="/case-studies"
          caseStudies={caseStudiesData}
        />
      </section>
      <HomePortfolioSection />

      <section className="bg-[url('/images/carousel-bg.svg')]   mx-auto pt-5">

        <IndustryCarousel
          testimonials={testimonialsData}
          title={
            <>What <span className="text-primary">Fintech Leaders</span> Say About Us
            </>
          }
        />

      </section>

      <section className=" bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <EveryNeed
          title="Flexible Delivery Models for Next-Gen Fintech Projects"
          subtitle="Choose the right engagement approach based on your system needs, team structure, and business goals."

          items={needsData}
        />

      </section>

      <div className={style.spacer.base}></div>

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
        {/* <div className="text-center mt-24">
          <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
            Contact Experts
            <Icons.BtnArrowBlue className={"ms-2"} />
          </Link>
        </div> */}
      </section>

      <section className=" bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2 className="sm:max-w-[90%] sm:mx-auto">
            Partner with Seasia for
            <span className="text-primary"> Next-Gen Fintech </span>
          </h2>
          <p className="mt-5 mb-5 w-full sm:w-[60%] mx-auto">
            Build the Future of Finance with Seasia’s AI-Powered and Secure Fintech Solutions
          </p>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              Request a Demo
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
