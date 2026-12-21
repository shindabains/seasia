import * as style from "../components/primitives/common.js";
import * as Icons from "../components/icons.jsx";
import * as Icon from "../data/icons.jsx";
import Link from "next/link";
import Image from "next/image";
import TrustedExcellence from "../components/TrustedExcellence.jsx";
import InnerBanner from "../components/InnerBanner.jsx";
import FeatureList from "../components/FeatureList.jsx";
import FlexiCard from "../components/FlexiCard.jsx";
import BulletListedFlex from "../components/BulletListed-Flex.jsx";
import EngagementCard from "../components/EngagementCard.jsx";
import FAQAccordion from "../components/FAQAccordion.jsx";
import Keyhighlight from "../components/Keyhighlight.jsx"
import ProvedChips from "../components/ProvedChips.jsx";
import ProvenResults from "../components/ProvenResults.jsx";
import HomePortfolioSection from "../components/HomePortfolioSection";
import Process from "../components/Process.jsx";
import EveryNeed from "../components/EveryNeed.jsx";
import * as dataIcons from "../data/icon-shav.jsx";
import WhatTheySay from "../components/WhatTheySay.jsx";
import InsightsResources from "../components/InsightsResources.jsx";
import AOSWrapper from "../components/AOSWrapper.jsx";
import TechStackSection from "../components/TechStackSection.jsx";

import {
  chipsData,
  caseStudiesData,
  stepsData,
  features,
  offerings,
  keyHighlight,
  needsData,
  whyModernize,
  whyModernize2,
  faqs,
} from "../data/custom-web-development-services";
// export const metadata = {
//   title: "Custom Web Development Company - Seasia Infotech",
//   description: "Seasia is a leading Custom Web Development Company delivering AI-first, scalable, and user-centric web solutions tailored to your business goals.",
// };



export default function aiCognitiveTechnologies() {
  const techStackCustomWebData = [
    {
      "category": "Frontend",
      "items": [
        { "name": "React", "icon": "/images/icons/react-native.svg" },
        { "name": "Angular", "icon": "/images/icons/angular17.svg" },
        { "name": "Vue", "icon": "/images/icons/vueJs.svg" }
      ]
    },
    {
      "category": "Backend",
      "items": [
        { "name": "", "icon": "/images/icons/nodejs.svg" },
        { "name": "", "icon": "/images/icons/net.svg" },
        { "name": "Java", "icon": "/images/icons/java.svg" },
        { "name": "Python", "icon": "/images/icons/python.svg" },
        { "name": "", "icon": "/images/icons/php.svg" }
      ]
    },
    {
      "category": "Databases",
      "items": [
        { "name": "MySQL", "icon": "/images/icons/mySql.svg" },
        { "name": "PostgreSQL", "icon": "/images/icons/postgresql.svg" },
        { "name": "MongoDB", "icon": "/images/icons/mongodb.svg" },
        { "name": "Firebase", "icon": "/images/icons/firebase.svg" }
      ]
    },
    {
      "category": "CMS",
      "items": [
        { "name": "WordPress", "icon": "/images/icons/wordpress.svg" },
        { "name": "Drupal", "icon": "/images/icons/drupal.svg" },
        { "name": "Strapi", "icon": "/images/icons/strapi.svg" },
        { "name": "Contentful (headless)", "icon": "/images/icons/contentful.svg" }
      ]
    },
    {
      "category": "DevOps",
      "items": [
        { "name": "Docker", "icon": "/images/icons/docker.svg" },
        { "name": "Kubernetes", "icon": "/images/icons/kubernetes.svg" },
        { "name": "Jenkins", "icon": "/images/icons/jenkins.svg" },
        { "name": "GitHub Actions", "icon": "/images/icons/githubAction.svg" },
        { "name": "", "icon": "/images/icons/aws.svg" },
        { "name": "Azure", "icon": "/images/icons/azure.svg" }
      ]
    },
    {
      "category": "Integrations",
      "items": [
        { "name": "Stripe", "icon": "/images/icons/stripe.svg" },
        { "name": "PayPal", "icon": "/images/icons/paypal.svg" },
        { "name": "", "icon": "/images/icons/twilio.svg" },
        { "name": "OpenAI", "icon": "/images/icons/openAi.svg" },
        { "name": "Google Maps", "icon": "/images/icons/google-maps.svg" },
        { "name": "IoT Protocols", "icon": "/images/icons/iot.svg" }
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
                Custom
                <span className="text-primary mx-3">
                  Web Development Services
                </span>
                that Power Unique Digital Experiences
              </>
            }
            description="Seasia Infotech is the custom web development company that global brands trust for professional web development services – from immersive marketing sites to enterprise-grade platforms. We architect bespoke website development that is fast, secure, and future-proof, so every interaction moves your business forward."
            buttonText="Request A Consultation "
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
              "20 years delivering products",
              "CMMI-Level 5 | ISO 27001 certified",
              "Goodfirms Recognition",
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
          <h2 className="sm:text-center mt-8 px-3 2xl:p-0">
            Custom Web Development Services We Offer
          </h2>
          <div
            className={`${style.grid.base}  items-start mt-10 offerings-custom 2xl:px-16`}
            style={{ gap: "0" }}
          >
            {offerings.map((offering) => {
              const IconComponent = Icons[offering.iconName];
              return (
                <div
                  className={`${style.grid.span(4)} items`}
                  key={offering.id}
                >
                  <FlexiCard
                    title={offering.title}
                    description={offering.description}
                    icon={IconComponent ? <IconComponent /> : null}
                    iconPosition="left"
                  >
                  </FlexiCard>
                </div>
              );
            })}
          </div>

        </section>
      </div>
      <div className={style.spacer.base}></div>
      {/* <section className="bg-[url('/images/backsroll.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
        <div className="container mx-auto p-3 2xl:p-0">
          <div className={`${style.grid.base}  items-center `}>
            <div className={`${style.grid.span(4)} `}>
              <Icons.AiSeasia className={"mb-4"} />
              <h2 className="text-white">
                Why Choose Seasia as Your Web Development Company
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

      <section className="bg-[url('/images/modernization/webdev-whychoose.webp')] bg-no-repeat bg-cover bg-fixed py-20">
        <div className="container mx-auto">
          <div className={`${style.grid.base}  items-center`}>
            <div className={`${style.grid.span(4)} p-3 2xl:p-0`}>
              <dataIcons.WSDWhyChoose />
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
                    const IconComponent = dataIcons[modernize.iconName];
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
                            <div className="flex flex-col gap-2">
                              {modernize.description.map((line, i) => (
                                <div key={i} className="text-white">
                                  {line}
                                </div>
                              ))}
                            </div>
                          ) : (
                            <> {modernize.description} </>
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
                    const IconComponent = dataIcons[modernize.iconName];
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
                            <div className="flex flex-col gap-2">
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
          title="Flexible Engagement Models for Every Need "
          subtitle=""

          items={needsData}
        />
        <div className="text-center mt-24">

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
                <h2>
                  High-Impact, Industry-Specific Web Solutions
                </h2>
                <Link className="btn btn-lg bg-white  btn-outline text-black sm:mt-4" href={"/industries"}>
                  {" "}
                  View All Industries
                  <Icons.BtnArrowBlue className={"ms-2"} />
                </Link>
              </div>

            </div>
            <div className={`${style.grid.span(7)} text-white `}>
              <ProvedChips data={chipsData} />
            </div>
          </div>
        </div>
      </section>
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
        <div className="container mx-auto">
          <h2>Client Stories & Case Studies </h2>

          <div className=" grid grid-cols-2 mt-4">
            <p>
              From a self-serve SaaS analytics portal that scaled to 3M+ users to an FDA-validated tele-health platform, explore proofs of value across sectors.
            </p>
            <div className=" text-end">
              <Link className="btn btn-lg bg-white  btn-outline  " href={"/case-study"}>
                {" "}
                View More
                <Icons.BtnArrowBlue className={"ms-2"} />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <HomePortfolioSection />
      <div className={style.spacer.base}></div>
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
        <Process
          title="Our Custom Web Development Process"
          subtitle=""
          steps={stepsData}
        />
      </section>
      {/* Key Highlights Section */}
      <section className="py-16 px-3  2xl:px-0">
        <div className="container mx-auto flex flex-col md:flex-row md:items-center">
          <h2 className="font-bold md:w-1/4 mb-8 md:mb-0">
            Key Highlights
          </h2>
          <div className="md:w-3/4">
            <div className={`${style.flexGridKey.base}`}>
              {keyHighlight.map((item, index) => (
                <Keyhighlight key={index} {...item} />
              ))}
            </div>
          </div>
        </div>
      </section>
      <div className={style.spacer.base}></div>


      <AOSWrapper>
        <TechStackSection title='Technologies & Tools We Leverage' techStackData={techStackCustomWebData} />
      </AOSWrapper>

      <div className={style.spacer.base}></div>
      <section className="bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Need Help Choosing Your
            <span className="text-primary"> App Tech Stack?</span>
          </h2>

          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Request Advisory
              <Icons.BtnArrowBlue className={"ms-2"} />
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
            Ready to
            <span className="text-primary"> transform bold ideas </span>
            into revenue-driving digital experiences?
          </h2>
          <p className="mt-5 mb-5 w-full 2xl:w-[60%] mx-auto">
            Seasia Infotech combines enterprise rigor with startup agility to
            deliver affordable custom website development services that scale as
            you grow.
          </p>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Talk to Our Experts
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}


