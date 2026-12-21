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
import * as dataIcons from "../data/icon-shav";
import BulletListedFlex from "../components/BulletListed-Flex";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";

import {
  chipsData,
  caseStudiesData,
  stepsData,
  features,
  offerings,
  needsData,
  keyHighlight,
  whyModernize,
  whyModernize2,
  faqs,
} from "../data/api-first-development"
// export const metadata = {
//   title: "API-first Development Services | API-First Engineering - Seasia",
//   description: "Leverage API-first development services to create scalable, secure, and future-ready apps by designing APIs as the core of your application strategy.",
// };
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";

export default function aiCognitiveTechnologies() {
  const techStackApiFirstData = [
    {
      category: "Gateways",
      items: [
        { name: "Kong", icon: "/images/icons/kong.svg" },
        { name: "", icon: "/images/icons/apigee.svg" },
        { name: "MuleSoft", icon: "/images/icons/muleSoft.svg" },
        { name: "AWS API Gateway", icon: "/images/icons/awsApiGateway.svg" },
      ],
    },
    {
      category: "Specifications & Schemas",
      items: [
        { name: "OpenAPI", icon: "/images/icons/openAi.svg" },
        { name: "", icon: "/images/icons/raml.svg" },
        { name: "GraphQL", icon: "/images/icons/graphQl.svg" },
        { name: "AsyncAPI", icon: "/images/icons/asyncApi.svg" },
      ],
    },
    {
      category: "Languages & Frameworks",
      items: [
        { name: "", icon: "/images/icons/nodejs.svg" },
        { name: "Python", icon: "/images/icons/python.svg" },
        { name: "", icon: "/images/icons/net.svg" },
        { name: "Java", icon: "/images/icons/java.svg" },
        { name: "", icon: "/images/icons/go.svg" },
      ],
    },
    {
      category: "CI/CD & DevOps",
      items: [
        { name: "Jenkins", icon: "/images/icons/jenkins.svg" },
        { name: "GitHub Actions", icon: "/images/icons/github.svg" },
        { name: "GitLab CI", icon: "/images/icons/gitlab.svg" },
        { name: "Docker", icon: "/images/icons/docker.svg" },
        { name: "Helm", icon: "/images/icons/helm.svg" },
      ],
    },
    {
      category: "Monitoring & Security",
      items: [
        { name: "Postman", icon: "/images/icons/postman.svg" },
        { name: "SwaggerHub", icon: "/images/icons/swaggerHub.svg" },
        { name: "OAuth 2.0", icon: "/images/icons/oauth.svg" },
        { name: "JWT", icon: "/images/icons/jwt.svg" },
        { name: "Snyk", icon: "/images/icons/snyk.svg" },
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
                API-First Development That Powers Scalable,
                <span className="text-primary mx-3">
                  Future-Ready
                </span>
                Digital Products               </>
            }
            description="Accelerate your digital transformation with Seasia’s API-First engineering services, promising seamless integrations, lightning-fast iterations, and shorter time-to-market for every release. "
            buttonText="Request API Consultation"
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
              "200+ API-first projects delivered",
              "Recognized by GoodFirms, Gartner & CMMI-L5",
              "ISO 27001 certified security",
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
          <h2 className="2xl:text-center mt-8 px-3 2xl:p-0">
            API-First Development Solutions We Offer
          </h2>
          <div
            className={`${style.grid.base}  items-start mt-10 offerings-custom 2xl:px-16`}
            style={{ gap: "0" }}
          >
            {offerings.map((offering, index) => {
              const IconComponent = Icons[offering.iconName];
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
              Let’s Design Your API
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>

        </section>
      </div>
      <div className={style.spacer.base}></div>
      <section className="bg-[url('/images/modernization/apifirst-whychoose.svg')] bg-no-repeat bg-cover bg-fixed py-20">
        <div className="container mx-auto">
          <div className={`${style.grid.base}  items-center`}>
            <div className={`${style.grid.span(4)} p-3 2xl:p-0`}>
              <dataIcons.WhyChooseApiFirst />
              <h2 className="text-white">Why Seasia Infotech for API-First Development</h2>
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
                            <p>
                              {modernize.description.map((line, i) => (
                                <span key={i}>{line}</span>
                              ))}
                            </p>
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
                            <p>
                              {modernize.description.map((line, i) => (
                                <span key={i}>{line}</span>
                              ))}
                            </p>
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
          title="Engagement Models for Every Need"
          subtitle=""

          items={needsData}
        />
        <div className="text-center mt-24">
          <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
            {" "}
            Book a Discovery Call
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
            <div className={`${style.grid.span(5)} text-white self-stretch`}>
              <div className="sticky top-[200px] 2xl:pr-0 pr-5">
                <h2>
                  Industry-Specific API-First Solutions
                </h2>
                <Link
                  className="flex mt-5 max-w-fit btn btn-lg bg-white btn-outline text-[#2C2C2C]"
                  href="/industries"
                >
                  See all Industries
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


      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover bg-fixed py-20 pb-0">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-6">
            <div className="flex-1">
              <h2 className="!leading-tight font-bold mb-2 text-gray-900">Client Stories & Case Studies </h2>
            </div>

            <Link
              href={"/case-study"}
              className="btn btn-lg bg-white btn-outline text-[#2C2C2C]"
            >
              View More
              <Icons.BtnArrowBlue className="ms-2 [&_path]:fill-[#337BFF]" />
            </Link>

          </div>
        </div>

      </section>

      <HomePortfolioSection />
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
        <Process
          title="Our API-First Development Process"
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
                <Keyhighlight isTwoCards={true} key={index} {...item} />
              ))}
            </div>
          </div>
        </div>
      </section>
      <div className={style.spacer.base}></div>

      <AOSWrapper>
        <TechStackSection title='Tools & Platforms We Work With' techStackData={techStackApiFirstData} />
      </AOSWrapper>

      <div className={style.spacer.base}></div>
      <section className=" bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Need Help Choosing Your
            <span className="text-primary"> App Tech Stack?</span>
          </h2>

          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Talk to Us Now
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
          <h2 className="text-center mb-6">Frequently asked questions</h2>

          <FAQAccordion faqs={faqs} accordionName="my-accordion-3" />
        </div>
      </section>
      <section className="bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Start Your
            <span className="text-primary">  API-First Journey </span>
            with Seasia Infotech
          </h2>
          <p className="mt-5 mb-5 w-full 2xl:w-[60%] mx-auto">
            Whether you need a single microservice or an enterprise-wide API marketplace, Seasia Infotech is the API-First product development partner that turns bold ideas into resilient, revenue-ready platforms.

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
      <div className={style.spacer.base}></div>
    </main>
  );
}

