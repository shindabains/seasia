import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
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
import Process from "../components/Process";
import EveryNeed from "../components/EveryNeed";
import HomePortfolioSection from "../components/HomePortfolioSection";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
// export const metadata = {
//   title: "DataOps Services | Enterprise Data Governance Solutions",
//   description: "Optimize data pipelines with expert DataOps Services and Enterprise Data Governance Solutions to ensure quality, security, and seamless integration.",
// };
//8page
import {
  chipsData,
  caseStudiesData,
  stepsData,
  engagementData,
  keyHighlight,
  features, features2,
  offerings,
  faqs,
  needsData,
} from "../data/data-ops-governance-data"
export default function aiCognitiveTechnologies() {
  const techStackDataopsData = [
    {
      category: "Cloud-Native Integration & ETL",
      items: [
        { name: "Azure Data Factory", icon: "/images/icons/azureDataFactory.svg" },
        { name: "AWS Glue", icon: "/images/icons/awsGlue.svg" },
        { name: "GCP Dataflow", icon: "/images/icons/gcpDataFlow.svg" },
      ],
    },
    {
      category: "Cloud Data Warehouses & Lakehouses",
      items: [
        { name: "Databricks", icon: "/images/icons/dataBrick.svg" },
        { name: "Snowflake", icon: "/images/icons/snowFlake.svg" },
        { name: "BigQuery", icon: "/images/icons/bigQuery.svg" },
      ],
    },
    {
      category: "Metadata & Data Governance Platforms",
      items: [
        { name: "Collibra", icon: "/images/icons/collibra.svg" },
        { name: "Informatica", icon: "/images/icons/informatica.svg" },
        { name: "Alation", icon: "/images/icons/alation.svg" },
      ],
    },
    {
      category: "Orchestration & Transformation",
      items: [
        { name: "Apache Airflow", icon: "/images/icons/apacheAirflow.svg" },
        { name: "dbt", icon: "/images/icons/dbt.svg" },
      ],
    },
    {
      category: "Streaming & Messaging",
      items: [
        { name: "Kafka", icon: "/images/icons/kafka.svg" },
      ],
    },
    {
      category: "Distributed Processing Engines",
      items: [
        { name: "Spark", icon: "/images/icons/spark.svg" },
        { name: "Flink", icon: "/images/icons/flink.svg" },
      ],
    },
    {
      category: "Programming",
      items: [
        { name: "MLflow", icon: "/images/icons/ml-flow.svg" },
        { name: "Python", icon: "/images/icons/python.svg" },
      ],
    },
  ];
  return (
    <main>
      <section className={style.bannerBack.base}>
        <div className="container mx-auto h-full flex items-center">
          <InnerBanner
            highlight=" "
            title={
              <>
                Accelerate Data Value with Enterprise
                <span className="text-primary mx-3">
                  DataOps & Governance
                </span>
                Solutions
              </>
            }
            description="Unlock seamless data pipelines, regulatory compliance, and trusted insights with our AI-driven DataOps services and enterprise data governance solutions — all tailored for large-scale, multi-cloud environments."
            buttonText="Connect for Help"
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
              "ISO 27001–certified",
              "CMMI Level 5",
              "Recognized by GoodFirms",
              "20+ Years of Delivery Excellence",
            ]}
          />
        </div>
      </section>
      <div
        className="bg-[url('/images/offeringbg.webp')]  bg-cover "
        style={{ backgroundPosition: "center" }}
      >
        <section
          className="container mx-auto backdrop-blur-lg   bg-white/10 -mt-10 py-16 pb-10"
          style={{ backdropFilter: "blur(17.5px" }}
        >
          <h2 className="text-center mt-8 px-3 2xl:p-0">
            DataOps & Governance Services We Offer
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
                    {/* <Link href={"/"} className="text-primary font-[600] flex">
                      Read More <Icons.BtnArrow className={"ms-4"} />
                    </Link> */}
                  </FlexiCard>
                </div>
              );
            })}
          </div>
          <div className="text-center mt-8">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Build Your Solution
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>

        </section>
      </div>
      <section className="bg-[url('/images/ops.webp')] bg-no-repeat bg-cover bg-fixed py-16">
        <div className="container mx-auto p-3 2xl:p-0">
          <div className={`${style.grid.base}  items-center `}>
            <div className={`${style.grid.span(4)} `}>
              <Icons.Micro className={"mb-4"} />
              <h2 className="text-white">
                Why Choose Seasia for Microservices & Headless CMS?
              </h2>
            </div>
            <div className={`${style.grid.span(1)} `} />
            <div
              className={`${style.grid.span(
                7
              )} backdrop-blur-[35px] shadow-2xl bg-blue/10 p-0 sm:p-12`}
            >

              <div
                className={`${style.grid.base} items-center`}
              >
                <div
                  className={`${style.grid.span(
                    6
                  )} `}
                >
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
                  className={`${style.grid.span(
                    6
                  )} border-l border-white pl-0`}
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

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <EveryNeed
          title="Flexible Engagement Models for Every Need"
          subtitle=""

          items={needsData}
        />
        <div className="text-center mt-12">
          <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
            {" "}
            Discuss Your Needs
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
              <h2 className="sticky top-[200px]  me-9">
                Industry-Specific DataOps & Governance Solutions
                <div className="text-black">
                  <Link className="btn btn-lg bg-white btn-outline gap-7" href={"/industries"}>
                    {" "}
                    See all Industries
                    <Icons.BtnArrowBlue className={"ms-2"} />
                  </Link>
                </div>
              </h2>

            </div>
            <div className={`${style.grid.span(7)} text-white`}>
              <ProvedChips data={chipsData} />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover bg-fixed py-20">
        <ProvenResults
          title="Client Results & Case Studies"
          linkText="Explore All Case Studies"
          linkHref="/case-studies"
          caseStudies={caseStudiesData}
        />
      </section>
      <HomePortfolioSection />

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16 pt-3">
        <Process
          title="Our DataOps & Governance Process "
          subtitle=""
          steps={stepsData}
        />
      </section>

      <AOSWrapper>
        <TechStackSection title='Tools & Platforms We Work With' techStackData={techStackDataopsData} />
      </AOSWrapper>

      <section className="bg-[url('/images/cta-bg.webp')] bg-no-repeat bg-cover py-20 pt-14 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>

            Need Help Choosing Your DataOps Stack?
          </h2>

          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Request a Consultation Now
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
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-16 px-3 2xl:px-0">
        <div className="container mx-auto">
          <h2 className="text-center mb-6">Frequently asked questions</h2>

          <FAQAccordion faqs={faqs} accordionName="my-accordion-3" />
        </div>
      </section>
      <section className="bg-no-repeat bg-cover py-10 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>Ready to Unlock Trusted, Compliant, <span className="text-primary">High-Velocity Data?</span></h2>
          <p className="mt-5 mb-5 w-full 2xl:w-[60%] mx-auto">
            Every quarter you delay tightens regulatory pressure and leaves untapped insights on the table. Partner with Seasia’s DataOps & Governance experts today to fast-track analytics, cut compliance risks, and turn your data estate into a competitive weapon.
          </p>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Connect With Us Now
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
