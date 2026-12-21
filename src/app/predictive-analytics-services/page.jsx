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
import InsightsResources from "../components/InsightsResources";
import WhatTheySay from "../components/WhatTheySay";
import * as dataIcons from "../data/icon-shav";
import {
  chipsData,
  caseStudiesData,
  stepsData,
  features,
  needsData,
  offerings,
  faqs,
  whyCloudSecurity,
} from "../data/predictive-analytics";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
// export const metadata = {
//   title: "AI-Powered Predictive Analytics Services - Seasia Infotech",
//   description: "Seasia's Predictive Analytics Services help forecast trends, optimize operations, and drive growth with AI-powered insights.",
// };

export default function aiCognitiveTechnologies() {
  const techStackPredictiveData = [
    {
      category: "Languages & Frameworks",
      items: [
        { name: "Python", icon: "/images/icons/python.svg" },
        { name: "", icon: "/images/icons/r.svg" },
        { name: "SAS", icon: "/images/icons/sas.svg" },
        { name: "TensorFlow", icon: "/images/icons/tensorflow.svg" },
        { name: "PyTorch", icon: "/images/icons/pytorch.svg" },
        { name: "Scikit-learn", icon: "/images/icons/scikit-learn.svg" },
      ],
    },
    {
      category: "Cloud & MLOps",
      items: [
        { name: "Azure ML", icon: "/images/icons/azureMl.svg" },
        { name: "AWS SageMaker", icon: "/images/icons/awsSageMaker.svg" },
        { name: "Google Vertex AI", icon: "/images/icons/googleVertexAi.svg" },
        { name: "Databricks", icon: "/images/icons/dataBrick.svg" },
        { name: "Snowflake", icon: "/images/icons/snowFlake.svg" },
        { name: "BigQuery", icon: "/images/icons/bigQuery.svg" },
        { name: "MLflow", icon: "/images/icons/ml-flow.svg" },
        { name: "", icon: "/images/icons/dvc.svg" },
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
                AI-Powered
                <span className="text-primary mx-3">
                  Predictive <br /> Analytics Services
                </span>
                Driving Smarter Business Decisions
              </>
            }
            description="Unlock the full potential of Large Language Models (LLMs) with expertly crafted, enterprise-grade prompts that deliver relevant, accurate and context-aware AI outputs - every single time! "
            buttonText="Start Predictive Analytics"
            buttonIcon={<Icon.BtnArrowBlue />}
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
              "Recognized by GoodFirms",
              "20+ Years of Data-Science Excellence",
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
            What We Offer: End-to-End Predictive Analytics Services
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
              Power Your Analytics
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>

        </section>
      </div>
      <section className="bg-[url('/images/predi-bg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
        <div className="container mx-auto">
          <div className={`${style.grid.base}  items-center`}>
            <div className={`${style.grid.span(4)} p-3 2xl:p-0`}>
              <Icons.PrediWhychoose />
              <h2 className="text-white">Why Choose Seasia Infotech for Predictive <br /> Analytics?</h2>
            </div>
            <div className={`${style.grid.span(1)} `} />
            <div className={`${style.grid.span(7)}`}>
              <div
                className={`${style.grid.base}  items-start mt-6 offerings-odd text-white p-6 py-20 backdrop-blur-md bg-[#0F193382] !border-l-0 `}
                style={{ gap: "0" }}
              >
                {whyCloudSecurity.map((modernize, index) => {
                  const IconComponent = Icons[modernize.iconName];
                  return (
                    <div
                      className={`${style.grid.span(6)} items `}
                      key={index}
                    >
                      <FlexiCard
                        title={modernize.title}
                        description={modernize.description}
                        icon={<IconComponent />}
                        iconPosition="left"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[url('/images/engagement-bg.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <EveryNeed
          title="Flexible Engagement Models Available with Us"
          subtitle=""
          items={needsData}
        />
        <div className=" text-center mt-15">
          <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
            {" "}
            Discuss Your Needs
            <Icon.BtnArrowBlue className={"ms-2"} />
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
                <h2 >
                  High-Impact Industry-Specific Solutions
                </h2>
                <Link
                  className="btn btn-lg mt-3 bg-white btn-outline text-[#2C2C2C]"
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

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover bg-fixed py-20">
        <ProvenResults
          title="Client Stories & Case Studies"
          linkText="Explore All Case Studies"
          linkHref="/case-studies"
          caseStudies={caseStudiesData}
        />
      </section>
      <HomePortfolioSection />
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
        <Process
          title="Our Predictive Analytics Process "
          subtitle="Agile sprints, transparent reporting, and model risk controls come as standard."
          steps={stepsData}
        />
      </section>

      <div className={style.spacer.base}></div>



      <AOSWrapper>
        <TechStackSection title='Tools & Platforms We Work With' techStackData={techStackPredictiveData} />
      </AOSWrapper>

      <div className={style.spacer.base}></div>

      <section className="bg-[url('/images/modernization/preditive-bg.webp')] py-20 px-3 2xl:px-0" >
        <div className="container mx-auto sm:text-center">
          <h2>
            Need Help Choosing Your <span className="text-primary">Predictive Analytics Stack?</span>
            <span className="text-primary"> </span>
          </h2>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Request IoT Advisory <Icon.BtnArrowBlue className={"ms-2"} />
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
      <section className=" bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Ready to See AI-Powered
            <span className="text-primary">
              {" "}
              Predictive Analytics in Action?
            </span>
          </h2>
          <p className="mt-5 mb-5 w-full 2xl:w-[60%] mx-auto">
            The global predictive analytics market is projected to soar from
            $17.5B in 2025 to over $100B by 2034. Early adopters are already
            widening their advantage! Don’t let competitors out-forecast,
            out-market, or out-optimize you.
          </p>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Unlock Insights Today
              <Icon.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section>
      <div className={style.spacer.base}></div>
    </main>
  );
}

{
  /* <div className="engagemodel">
 <div className={`${style.flexGrid.base} mt-10`}>
            <div className={`${style.flexGrid.item} text-white`}>
              <Icon.Legacy />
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
              <Icon.Legacy />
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
              <Icon.Legacy />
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
                <Icon.Legacy />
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
              <Icon.Legacy />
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
