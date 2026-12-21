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
import * as dataIcons from "../data/icon-shav";
import EveryNeed from "../components/EveryNeed";
import InsightsResources from "../components/InsightsResources";
import WhatTheySay from "../components/WhatTheySay";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
//35 page
import {
  chipsData,
  caseStudiesData,
  stepsData,
  features,
  needsData,
  offerings,
  faqs,
  keyHighlight,
  whyCloudSecurity,
} from "../data/power-bi";
// export const metadata = {
//   title: "Power BI Dashboard | Tableau Visualization Services - Seasia",
//   description: "Leverage Power BI Dashboards & Tableau Visualization Services to unlock insights, boost efficiency, and support data-driven business strategies.",
// };

export default function aiCognitiveTechnologies() {
  const techStackPowerBiData = [
    {
      category: "Visualization & Ops",
      items: [
        { name: "Power BI", icon: "/images/icons/powerBi.svg" },
        { name: "Tableau", icon: "/images/icons/tableau.svg" },
        { name: "Qlik", icon: "/images/icons/qlix.svg" },
      ],
    },
    {
      category: "Cloud & Data",
      items: [
        { name: "", icon: "/images/icons/aws.svg" },
        { name: "Azure", icon: "/images/icons/azure.svg" },
        { name: "Google Cloud", icon: "/images/icons/googleCloud.svg" },
        { name: "Snowflake", icon: "/images/icons/snowFlake.svg" },
        { name: "BigQuery", icon: "/images/icons/bigQuery.svg" },
        { name: "Databricks", icon: "/images/icons/dataBrick.svg" },
      ],
    },
    {
      category: "Ops & ML",
      items: [
        { name: "MLflow", icon: "/images/icons/ml-flow.svg" },
        { name: "", icon: "/images/icons/dvc.svg" },
        { name: "Power BI Embedded", icon: "/images/icons/powerBiEmbeded.svg" },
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
                Custom
                <span className="text-primary mx-3">
                  Power BI & Tableau Visualizations
                </span>
                That <br />Transform Data into Actionable Insights
              </>
            }
            description="We design interactive data dashboards and end-to-end business intelligence visualization services, from discovery to deployment by leveraging the full power of Power BI and Tableau visualization services. "
            buttonText="Request a BI Consultation"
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
              "ISO 27001",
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
          className="container mx-auto backdrop-blur-lg   bg-white/10 -mt-10 py-16"
          style={{ backdropFilter: "blur(17.5px" }}
        >
          <h2 className="sm:text-center mt-8 px-3 2xl:p-0">
            What We Offer: BI Visualization Services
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
              Visualize with Experts
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>

        </section>
      </div>
      <section className="bg-[url('/images/power-bg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
        <div className="container mx-auto">
          <div className={`${style.grid.base}  items-center`}>
            <div className={`${style.grid.span(4)} p-3 2xl:p-0`}>
              <dataIcons.CloudSecurityWhychoose />
              <h2 className="text-white">Why Choose Seasia Infotech for BI Visualizations?</h2>
            </div>
            <div className={`${style.grid.span(1)} `} />
            <div className={`${style.grid.span(7)}`}>
              <div
                className={`${style.grid.base}  items-start mt-6 offerings-odd text-white p-6 backdrop-blur-md bg-[#0F193382] !border-l-0 `}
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
          title="Our Flexible Engagement Models"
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
                <h2>
                  Industry-Specific Visualization <br /> Solutions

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

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed pt-16">
        <div className="container mx-auto grid grid-cols-2">
          <h2>Explore All AI Case Studies</h2>

          <div className=" text-end">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/case-study"}>
              {" "}
              View More
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section>
      <HomePortfolioSection />
      <div className={style.spacer.base}></div>
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
        <Process
          title="Our BI Visualization Process "
          subtitle=""
          steps={stepsData}
        />
      </section>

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

      <AOSWrapper>
        <TechStackSection title='Platforms & Tools We Work With' techStackData={techStackPowerBiData} />
      </AOSWrapper>

      <section className="bg-[url('/images/modernization/preditive-bg.webp')] py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Need Help Choosing Your <span className="text-primary">BI Stack?</span>
            <span className="text-primary"> </span>
          </h2>

          <div className="text-center mt-12">
            <Link className="btn btn-lg  btn-outline  " href={"/contact"}>
              {" "}
              Request BI Advisory <Icon.BtnArrowBlue className={"ms-2"} />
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
            Unlock Business Insights with
            <span className="text-primary">
              {" "}
              Custom Dashboards
            </span>
          </h2>
          <p className="mt-5 mb-5 w-full 2xl:w-[60%] mx-auto">
            Ready to turn raw data into decisive action? Our custom Power BI and Tableau solutions put insight at every stakeholder’s fingertips. Seasia Infotech, a trusted partner for the best Power BI and Tableau dashboard services for enterprises.
          </p>
          <div className="text-center mt-12">
            <Link className="btn btn-lg  btn-outline  " href={"/contact"}>
              {" "}
              Talk with BI Experts
              <Icon.BtnArrowBlue className={"ms-2"} />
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
