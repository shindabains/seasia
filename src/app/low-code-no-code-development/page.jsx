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
import EveryNeed from "../components/EveryNeed";
import BulletListedFlex from "../components/BulletListed-Flex";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";

import {
  chipsData,
  caseStudiesData,
  stepsData,
  features,
  needsData,
  offerings,
  whyModernize,
  whyModernize2,
  keyHighlight,
  faqs,
} from "../data/low-code-no-code-development"
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
// export const metadata = {
//   title: "Low-Code No-Code Development Services - Seasia",
//   description: "Our low code no code app development solutions let you utilize streamlined automation, intelligent workflows, and unparalleled agility.",
// };



export default function aiCognitiveTechnologies() {
  const techStackLowCodeData = [
    {
      "category": "Low-Code",
      "items": [
        { "name": "OutSystems", "icon": "/images/icons/outsystems.svg" },
        { "name": "Mendix", "icon": "/images/icons/mendix.svg" },
        { "name": "Microsoft Power Apps", "icon": "/images/icons/microsoftpowerapps.svg" },
        { "name": "", "icon": "/images/icons/appian.svg" }
      ]
    },
    {
      "category": "No-Code",
      "items": [
        { "name": "Bubble", "icon": "/images/icons/bubble.svg" },
        { "name": "", "icon": "/images/icons/glide.svg" },
        { "name": "Webflow", "icon": "/images/icons/webflow.svg" },
        { "name": "Appgyver", "icon": "/images/icons/appgyver.svg" },
        { "name": "Adalo", "icon": "/images/icons/adalo.svg" }
      ]
    },
    {
      "category": "Integration",
      "items": [
        { "name": "Zapier", "icon": "/images/icons/zapier.svg" },
        { "name": "Make", "icon": "/images/icons/make.svg" },
        { "name": "n8n", "icon": "/images/icons/n8n.svg" },
        { "name": "Retool", "icon": "/images/icons/retool.svg" }
      ]
    },
    {
      "category": "Backends",
      "items": [
        { "name": "Firebase", "icon": "/images/icons/firebase.svg" },
        { "name": "Airtable", "icon": "/images/icons/airtable.svg" },
        { "name": "Supabase", "icon": "/images/icons/supabase.svg" },
        { "name": "Xano", "icon": "/images/icons/xano.svg" }
      ]
    },
    {
      "category": "DevOps",
      "items": [
        { "name": "Docker", "icon": "/images/icons/docker.svg" },
        { "name": "Jenkins", "icon": "/images/icons/jenkins.svg" },
        { "name": "GitHub Actions", "icon": "/images/icons/githubAction.svg" }
      ]
    },
    {
      "category": "AI/ML",
      "items": [
        { "name": "OpenAI", "icon": "/images/icons/openAi.svg" },
        { "name": "Azure AI", "icon": "/images/icons/azure.svg" },
        { "name": "Google Cloud Vertex", "icon": "/images/icons/googleVertexAi.svg" }
      ]
    }
  ];

  return (
    <main>
      <section className={style.bannerBack.base}>
        <div className="container mx-auto h-full flex items-center">
          <InnerBanner
            highlight=""
            title={
              <>
                Accelerate Innovation with
                <span className="text-primary mx-0 flex">Low-Code & No-Code</span>
                Development Services
              </>
            }
            description="Seasia Infotech empowers startups and enterprises with secure, enterprise-grade low-code no-code development services that slash time-to-market and cost without compromising quality. "
            buttonText="Explore Our Custom Solutions"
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
              "20+ Years of App Engineering",
              "Certified Experts in OutSystems, Mendix, Bubble & more",
              "ISO 27001 & CMMI Level 5 – Trusted by Global Enterprises",
            ]}
          />
        </div>
      </section>
      <div className={style.spacer.base}></div>
      <div
        className="bg-[url('/images/offeringbg.webp')]  bg-cover "
        style={{ backgroundPosition: "center" }}
      >
        <section
          className="container mx-auto backdrop-blur-lg   bg-white/10 -mt-10 py-16"
          style={{ backdropFilter: "blur(17.5px" }}
        >
          <h2 className="text-center mt-8 px-3 2xl:p-0">
            Low Code No Code Development Services We Offer
          </h2>
          <div
            className={`${style.grid.base}  items-start mt-10 offerings-custom 2xl:px-16`}
            style={{ gap: "0" }}
          >
            {offerings.map((offering, index) => {
              const IconComponent = Icon[offering.iconName];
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
                  >

                  </FlexiCard>
                </div>
              );
            })}
          </div>
          <div className="text-center mt-24">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Let’s Build Your App
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>

        </section>
      </div>
      {/* <section className="bg-[url('/images/backsroll.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
        <div className="container mx-auto p-3 2xl:p-0">
          <div className={`${style.grid.base}  items-center `}>
            <div className={`${style.grid.span(4)} `}>
              <Icons.AiSeasia className={"mb-4"} />
              <h2 className="text-white">
                Why Partner with Seasia for Low Code No Code Development?
              </h2>
            </div>
            <div className={`${style.grid.span(1)} `} />
            <div
              className={`${style.grid.span(
                7
              )} backdrop-blur-lg shadow-2xl bg-[rgba(15,25,51,0.51)] p-0 2xl:p-12`}
            >
              {features.map((feature, index) => {
                const IconComponent = Icons[feature.iconName];
                return (
                  <FeatureList
                    key={feature.id}
                    title={feature.title}
                    description={feature.description}
                    icon={<IconComponent />}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </section> */}

      <section className="bg-[url('/images/modernization/cicd-choose-bg.svg')] bg-no-repeat bg-cover bg-fixed py-20">
        <div className="container mx-auto">
          <div className={`${style.grid.base}  items-center`}>
            <div className={`${style.grid.span(4)} p-3 2xl:p-0`}>
              <Icons.PartnetLCNC />
              <h2 className="text-white">Why Choose Seasia Infotech for Cloud Security & Compliance?</h2>
            </div>
            <div className={`${style.grid.span(1)} `} />
            <div className={`${style.grid.span(7)}`}>
              <div className="flex flex-col md:flex-row  items-center p-6 backdrop-blur-md ">
                <div
                  className={`flex flex-col w-full md:w-1/2 text-white !border-l-0`}
                  style={{ gap: "" }}
                >
                  {whyModernize.map((modernize, index) => {
                    const IconComponent = Icons[modernize.iconName];
                    return (
                      <div
                        className={`py-10 border border-white border-r-0 last:border-b-0 border-t-0 !px-0 md:border-l-0
       `}
                        key={index}
                      >
                        <BulletListedFlex
                          key={modernize.id}
                          title={modernize.title}
                          description={""}
                          icon={<IconComponent />}
                        >
                          {Array.isArray(modernize.description) ? (
                            <div className="">
                              {modernize.description.map((line, i) => (
                                <div key={i} className="text-white">{line}</div>
                              ))}
                            </div>
                          ) : (
                            <>    {item.description}</>
                          )}
                        </BulletListedFlex>
                      </div>
                    );
                  })}
                </div>

                <div
                  className={`flex  flex-col w-full md:w-1/2 text-white !border-l-0`}
                  style={{ gap: "0" }}
                >
                  {whyModernize2.map((modernize, index) => {
                    const IconComponent = Icons[modernize.iconName];
                    return (
                      <div
                        className={`border border-white border-t-0 border-r-0 last:border-b-0 py-10 !px-0 `}
                        key={index}
                      >
                        <BulletListedFlex
                          key={modernize.id}
                          title={modernize.title}
                          description={""}
                          icon={<IconComponent />}
                        >
                          {Array.isArray(modernize.description) ? (
                            <div className="">
                              {modernize.description.map((line, i) => (
                                <div key={i} className="text-white">{line}</div>
                              ))}
                            </div>
                          ) : (
                            <>    {item.description}</>
                          )}
                        </BulletListedFlex>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <EveryNeed
          title="Flexible Engagement Models for Every Need"
          subtitle=""

          items={needsData}
        />
        <div className="text-center mt-12">
          <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
            {" "}
            Book Your Free Consultation{" "}
            <Icons.BtnArrowBlue className={"ms-2"} />
          </Link>
        </div>
      </section>

      <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
        <div className="container mx-auto">
          <div
            className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
              }`}
          >
            <div className={`${style.grid.span(5)} text-white   self-stretch`}>

              <div className="sticky top-[200px]">
                <h2 className="mb-2">
                  High-Impact, Industry-Specific Solutions
                </h2>
                <p className="sm:max-w-[60%] mb-5">Seasia delivers domain-focused cloud computing for enterprises across industries:</p>
                <Link
                  className="btn btn-lg bg-white btn-outline text-[#2C2C2C]"
                  href="/industries"
                >
                  Discover Industries Solutions
                  <Icons.BtnArrowBlue className="ms-2" />
                </Link>
              </div>
            </div>
            <div className={`${style.grid.span(7)} text-white `}>
              <ProvedChips data={chipsData} />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat custom-aimlpage-clientsec bg-cover bg-fixed py-20">
        <div className="container mx-auto">
          <div className="flex gap-2 justify-between ">
            <h2>Client Success Stories</h2>
            <div className=" text-end">
              <Link className="btn btn-lg bg-white  btn-outline  " href={"/case-study"}>
                {" "}
                View More
                <Icons.BtnArrowBlue className={"ms-2"} />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 mt-4 items-start">
            <p>
              Curious how low-code & no-code development services translate into real-world impact? Our growing library of success stories showcases the breadth of industries, platforms, and challenges we’ve solved – from rapid MVP launches for ambitious startups to enterprise-grade digital transformations for Fortune-500 leaders.
            </p>

          </div>
        </div>
      </section>
      <HomePortfolioSection />
      <div className={style.spacer.base}></div>
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
        <Process
          title="Our Development Process "
          subtitle=""
          steps={stepsData}
        />
      </section>

      <div className={style.spacer.base}></div>


      <AOSWrapper>
        <TechStackSection title='Platforms & Tools We Work With' techStackData={techStackLowCodeData} />
      </AOSWrapper>

      <section className=" bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Need Help Choosing Your
            <span className="text-primary"> Right Platform?</span>
          </h2>

          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Request Advisory <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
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
          <h2>
            Ready to outpace competitors with
            <span className="text-primary">
              {" "}
              rapid app development and business automation  {" "}
            </span>
            with no-code platforms?
          </h2>
          <p className="mt-5 mb-5 w-full 2xl:w-[60%] mx-auto">
            From proof-of-concept to enterprise rollout, Seasia Infotech
            delivers secure, scalable, and future-proof solutions.
          </p>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Talk to Low-Code Experts
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section>
      <div className={style.spacer.base}></div>
    </main>
  );
}

