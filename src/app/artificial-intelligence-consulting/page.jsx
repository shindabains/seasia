import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import Link from "next/link";
import Image from "next/image";
import WhatTheySay from "../components/WhatTheySay";
import InnerBanner from "../components/InnerBanner";
import FeatureList from "../components/FeatureList";
import FlexiCard from "../components/FlexiCard";
import ProvedChips from "../components/ProvedChips";
import Keyhighlight from "../components/Keyhighlight";
import TrustedExcellence from "../components/TrustedExcellence";
import Process from "../components/Process";
import FAQAccordion from "../components/FAQAccordion";
import EveryNeed from "../components/EveryNeed";
import InsightsResources from "../components/InsightsResources";
import {
  chipsData,
  stepsData,
  features,
  features2,
  offerings,
  keyHighlight,
  faqs,
  needsData,
} from "../data/artificial-intelligence-consulting";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
// export const metadata = {
//   title: "Artificial Intelligence Consulting Services - Seasia Infotech",
//   description:
//     "Seasia offers Artificial Intelligence Consulting Services to help enterprises reinvent possibilities with AI through custom and cutting-edge solutions.",
// };

export default function ArtificialIntelligenceConsulting() {
  const techStackArtificialInteliData = [

    {
      category: "Cloud",
      items: [
        { name: "", icon: "/images/icons/aws.svg" },
        { name: "Azure", icon: "/images/icons/azure.svg" },
        { name: " Google Cloud Platform", icon: "/images/icons/google-cloud.svg" },
      ],
    },
    {
      category: "Model Providers",
      items: [
        { name: "OpenAI", icon: "/images/icons/openAi.svg" },
        { name: "Hugging Face", icon: "/images/icons/hugFace.svg" },
        { name: "", icon: "/images/icons/anthropic.svg" },
        { name: "Meta AI", icon: "/images/icons/metaAi.svg" },
      ],
    },
    {
      category: "Data",
      items: [
        { name: "Databricks", icon: "/images/icons/dataBrick.svg" },
        { name: "Snowflake", icon: "/images/icons/snowFlake.svg" },
        { name: "BigQuery", icon: "/images/icons/bigQuery.svg" },
      ],
    },
    {
      category: "Ops & Visualization",
      items: [
        { name: "MLflow", icon: "/images/icons/ml-flow.svg" },
        { name: "", icon: "/images/icons/dvc.svg" },
        { name: "Power BI", icon: "/images/icons/powerBi.svg" },
        { name: "Tableau", icon: "/images/icons/tableau.svg" },
      ],
    },

  ];
  return (
    <main>
      <section className={style.bannerBack.base}>
        <div className="container mx-auto h-full flex items-center">
          <InnerBanner
            highlight="Strategic AI Consulting"
            title={
              <>
                <br />
                That Transforms Vision <br /> into Scalable Innovation
              </>
            }
            description="From ideation to enterprise-grade adoption, Seasia Infotech’s AI & Machine Learning consulting experts guide you at every step of your digital transformation."
            buttonText="Book AI Consultation"
            buttonIcon={<Icons.BtnArrowBlue className={"[&_path]:fill-[#337BFF]"} />}
            redirectTo="/contact"
          />
        </div>
      </section>

      <section className=" bg-[url('/images/glimpse.webp')] bg-no-repeat bg-position">
        <div className="container mx-auto">
          <TrustedExcellence
            title={"Trusted Excellence"}
            items={[
              "200+ AI Projects Delivered",
              "Trusted by Global Leaders",
              "ISO 27001",
              "CMMI Level 5",
            ]}
          />
        </div>
      </section>

      <section
        className="container mx-auto backdrop-blur-lg bg-white/10 py-4 offering-sec my-10 relative overflow-visible"
      >
        <div className="relative z-10">
          <h2 className="text-center mt-8 px-3 2xl:p-0">
            What We Offer: AI Consulting Services Overview
          </h2>
          <div
            className={`${style.grid.base}  items-start mt-10 offerings-custom mb-8`}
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
                  />
                </div>
              );
            })}
          </div>
          <div className="text-center  mt-2 mb-5">
            <Link href="/contact" className="btn bg-white  btn-outline">
              Design AI Plan
              <span className="text-primary">
                <Icons.BtnArrow />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[url('/images/picture1.webp')] bg-no-repeat bg-cover bg-fixed py-16">
        <div className="container mx-auto p-3 2xl:p-0">
          <div className={`${style.grid.base}  items-center `}>
            <div className={`${style.grid.span(4)} `}>
              <Icons.Ai1 className={"mb-4"} />
              <h2 className="text-white">Why Seasia for AI & ML Consulting?</h2>
            </div>
            <div className={`${style.grid.span(1)} `} />
            <div
              className={`${style.grid.span(
                7
              )} backdrop-blur-[35px] bg-[#0F193382] shadow-2xl bg-blue/10 p-0 2xl:p-12`}
            >
              <div className={`${style.grid.base} items-center`}>
                <div className={`${style.grid.span(6)} `}>
                  {features2.map((feature, index) => {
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
                <div
                  className={`${style.grid.span(6)} border-t xl:border-t-0 xl:border-l border-white pl-0`}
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
          </div>
        </div>
      </section>

      <section className="bg-[url('/images/bg-white.webp')] bg-no-repeat bg-cover bg-fixed py-16 px-3 2xl:px-0">
        <h2 className="text-center text-dark">
          Start Your <span className="text-primary">AI Project</span> with us
        </h2>
        <div className="text-center  mt-5">
          <Link href="/contact" className="btn bg-white  btn-outline">
            Explore Use Cases{" "}
            <span className="text-primary">
              <Icons.BtnArrow />
            </span>
          </Link>
        </div>
      </section>

      <section className="bg-[url('/images/engagement-bg.webp')] bg-no-repeat bg-cover py-20 pb-12 px-3 2xl:px-0">
        <EveryNeed
          title="Engagement Models for AI Security Solutions"
          items={needsData}
        />
        <div className="text-center  mt-8">
          <Link href="/contact" className="btn bg-white  btn-outline">
            Book Discovery Call
            <span className="text-primary">
              <Icons.BtnArrow />
            </span>
          </Link>
        </div>
      </section>

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
        <Process
          title="Our AI Consulting Process Discovery & Readiness Audit"
          steps={stepsData}
        />
      </section>

      <section className="py-20 px-3  2xl:px-0">
        <div className="container mx-auto flex flex-col md:flex-row md:items-center">
          <h2 className="font-bold md:w-1/4 mb-8 md:mb-0">Key Highlights</h2>
          <div className="md:w-3/4">
            <div className={`${style.flexGridKey.base}`}>
              {keyHighlight.map((item, index) => (
                <Keyhighlight isTwoCards={true} key={index} {...item} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
        <div className="container mx-auto">
          <div
            className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
              }`}
          >
            <div className={`${style.grid.span(5)} text-white   self-stretch`}>
              <div className="sticky top-[200px] me-6">
                <h2>
                  Industry-Specific<br></br> Artificial Intelligence<br></br>{" "}
                  Consulting Solutions
                  <Link
                    className="btn btn-lg bg-white mt-2 btn-outline text-[#2C2C2C] "
                    href={"/industries"}
                  >
                    {" "}
                    Explore Industries
                    <Icons.BtnArrowBlue className={"ms-2"} />
                  </Link>
                </h2>

              </div>
            </div>
            <div className={`${style.grid.span(7)} text-white `}>
              <ProvedChips data={chipsData} />
            </div>
          </div>
        </div>
      </section>

      <AOSWrapper>
        <TechStackSection title='Tools & Platforms We Work With' techStackData={techStackArtificialInteliData} />
      </AOSWrapper>

      <section className="bg-[url('/images/bg-cta.webp')] bg-no-repeat bg-cover bg-fixed py-16 px-3 2xl:px-0">
        <h2 className="text-center text-dark">
          Need Help Picking the
          <span className="text-primary ms-2">Right Stack?</span>
        </h2>
        <div className="text-center  mt-5">
          <Link href="/contact" className="btn bg-white  btn-outline">
            Request Advisory{" "}
            <span className="text-primary">
              <Icons.BtnArrow />
            </span>
          </Link>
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

      <section className="bg-[url('/images/bg-white.webp')] bg-no-repeat bg-cover bg-fixed py-16 px-3 2xl:px-0">
        <h2 className="sm:text-center text-dark">
          Ready to Unlock<span className="text-primary mx-2">AI-Driven</span>
          Growth?
        </h2>
        <p className="sm:text-center sm:mx-auto sm:max-w-[60%]">
          Whether you’re AI-curious or AI-mature, our AI solutions providers
          meet you where you are to deliver predictive analytics consulting,
          custom AI solutions, and enterprise AI adoption that scales!
        </p>
        <div className="sm:text-center  mt-5">
          <Link href="/contact" className="btn bg-white  btn-outline">
            Schedule AI Audit
            <span className="text-primary">
              <Icons.BtnArrow />
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}
