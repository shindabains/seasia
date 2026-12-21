import * as style from "../components/primitives/common.js";
import * as Icons from "../components/icons.jsx";
import Link from "next/link";
import Image from "next/image";
import * as dataIcons from "../data/icon-shav.jsx";
import Process from "../components/Process.jsx";
import {
  offerings,
  Toolchain,
  chipsData,
  caseStudiesData,
  whyModernize,
  stepsData,
  FlexibleEngagement,
  engagementData, // 👈 engagementData ko named export se import kiya
} from "../data/data-science-solutions.ts";
import Keyhighlight from "../components/Keyhighlight.jsx";
import InnerBanner from "../components/InnerBanner.jsx";
import FeatureList from "../components/FeatureList.jsx";
//import FlexiCard from "../components/FlexiCard";
import CloudInfraCard from "../components/CloudInfraCard.jsx";
import EngagementCard from "../components/EngagementCard.jsx";
import FAQAccordion from "../components/FAQAccordion.jsx";
import TrustedExcellence from "../components/TrustedExcellence.jsx";
import ProvedChips from "../components/ProvedChips.jsx";
import ProvenResults from "../components/ProvenResults.jsx";
import HomePortfolioSection from "../components/HomePortfolioSection";
import * as React from "react";
import * as styleHome from "../components/primitives/home.js";
import EveryNeed from "../components/EveryNeed.jsx";
import WhatTheySay from "../components/WhatTheySay.jsx";
import InsightsResources from "../components/InsightsResources.jsx";
import AOSWrapper from "../components/AOSWrapper.jsx";
import TechStackSection from "../components/TechStackSection.jsx";

const techStackAiLearningData = [
  {
    category: "Blockchain",
    items: [
      { name: "Etherem", icon: "/images/icons/etherem.svg" },
    ],
  },
  {
    category: "AI & Machine Learning",
    items: [
      { name: "Custom adaptive algorithms", icon: "/images/icons/customAdaptiveAlgo.svg" },
    ],
  },
  {
    category: "Web Technologies",
    items: [
      { name: "React Native", icon: "/images/icons/react-native.svg" },
      { name: "", icon: "/images/icons/nodejs.svg" },
    ],
  },
  {
    category: "Cloud Infrastructure",
    items: [
      { name: "", icon: "/images/icons/aws.svg" },
    ],
  },

];


const keyHighlight = [
  {
    title: "Dedicated Cloud Pods",
    icon: Icons.Pods,

  },
  {
    title: "Weekly Sprints",
    icon: Icons.Sprints,

  },
  {
    title: "Transparent Progress Tracking",
    icon: Icons.Tracking,

  },

];

const needsData = [
  {
    heading: "Data Strategy & Consulting ",
    sections: [
      {
        badge: "Description",
        text: "Create your analytics roadmap, define measurable KPIs, and ensure business alignment",
      },
    ],
  },
  {
    heading: "Rapid Analytics Prototyping",
    sections: [
      {
        badge: "Description",
        text: "Build proof-of-concept models to validate business value before large-scale investment. ",
      },
    ],
  },
  {
    heading: "Full-Scale Model Development & Deployment ",
    sections: [
      {
        badge: "Description",
        text: "Manage the entire data science lifecycle - from ingestion to AI/ML model deployment.  ",
      },
    ],
  },
  {
    heading: "Managed Analytics & MLOps Services ",
    sections: [
      {
        badge: "What You Get",
        text: "Continuous monitoring, retraining, and AI/ML model optimization for sustained accuracy. ",
      },
    ],
  },
];

// export const metadata = {
//   title: "ai-data-cognitive-technologies",
//   description: "Learn more about our company",
// };

const FlexiCard = ({ title, description, icon, iconPosition = "left", children }) => {
  return (
    <div className="flex flex-col gap-3">
      {/* Icon + Title Row */}
      <div
        className={`flex items-center mb-2 gap-3 ${iconPosition === "right" ? "flex-row-reverse" : "flex-row"
          }`}
      >
        {icon && <div className="text-3xl group-hover:text-white transition-colors duration-300">{icon}</div>}

      </div>

      {title && <h5 className="!font-bold group-hover:text-white transition-colors duration-300">{title}</h5>}

      {/* Description */}
      {description && <p className=" group-hover:text-white transition-colors duration-300">{description}</p>}

      {/* Children (optional extra content) */}
      {children}
    </div>
  );
};

const faqs = [
  {
    question: "What does a data science consulting company do?",
    answer:
      "We help businesses turn raw data into actionable insights using machine learning, advanced analytics, and AI-powered decision-making.",
  },
  {
    question: "How can data science improve business decisions?",
    answer:
      "By identifying trends, predicting outcomes, and optimizing operations across industries such as BFSI, healthcare, and retail.",
  },
  {
    question: "Which industries benefit most from data science?",
    answer:
      "Enterprises in manufacturing, logistics, and financial services see strong ROI through predictive analytics consulting.",
  },
  {
    question: "What is the difference between data analytics and data science?",
    answer:
      "Data analytics focuses on descriptive insights, while data science predicts future trends and prescribes optimal actions.",
  },
  {
    question: "How does Seasia Infotech help enterprises with data science? ",
    answer:
      "We provide end-to-end enterprise data science solutions - from data strategy and consulting to model development and ongoing optimization.",
  }
];


const offerings2 = [
  {
    id: "134334",
    iconName: "DataScienceIcon1",
    title: "Data Strategy & Consulting",
    description:
      "Develop a clear analytics roadmap, define KPIs, and align data initiatives with your enterprise goals. Our data strategy and consulting approach ensures measurable outcomes and long-term scalability. ",
  },
  {
    id: "13634",
    iconName: "DataScienceIcon2",
    title: "Predictive & Prescriptive Analytics",
    description:
      "Enable AI-powered decision-making with models that forecast outcomes, recommend actions, and uncover hidden opportunities.",
  },
  {
    id: "13s634",
    iconName: "DataScienceIcon3",
    title: "Generative AI & Agentic AI Solutions",
    description:
      "Build next-gen Generative AI development frameworks including chatbots, digital agents, and custom AI assistants to automate workflows and enhance user engagement.",
  },
  {
    id: "13sws634",
    iconName: "DataScienceIcon4",
    title: "Machine Learning & Deep Learning Development",
    description:
      "We design and deploy advanced machine learning model development pipelines and deep learning solutions from NLP and image recognition to time-series forecasting.",
  },
  {
    id: "13swsss634",
    iconName: "DataScienceIcon5",
    title: "Data Visualization & BI Reporting",
    description:
      "Empower decision-makers with real-time data analytics and visualization tools, interactive dashboards, and business intelligence (BI) solutions that drive clarity and action.",
  },
  {
    id: "13swssssw634",
    iconName: "DataScienceIcon6",
    title: "Big Data & Cloud Analytics Integration",
    description:
      "Modernize your analytics infrastructure with big data and cloud analytics integrating AWS, Azure, or GCP for cloud-based data science that scales with your business.",
  },
];





export default function CloudInfrastructure() {
  return (
    <main>
      {/* Banner Section */}
      <section className={style.bannerBack.base}>
        <div className="container mx-auto h-full flex items-center">
          <InnerBanner
            highlight=""
            title={
              <>
                Enterprise Data Science Solutions for <span className="text-[#337BFF]">Predictive, Scalable, and Smarter Decision-Making</span> {" "}
              </>
            }
            description={
              <>
                Utilize the transformative power of data with Seasia Infotech’s enterprise data science solutions. As a leading data science services company, we help organizations harness the potential of machine learning, generative AI, and advanced analytics to make intelligent, data-driven decisions.
                <br />
                From data strategy and consulting to full-scale AI/ML model deployment, we ensure every insight translates into measurable business value.
              </>
            }

            buttonText="Expert Assessment"
            buttonIcon={<Icons.BtnArrowBlue />}
            redirectTo="/contact"
          />
        </div>
      </section>

      {/* Trusted Excellence */}
      <section>
        <div className="container mx-auto">
          <TrustedExcellence
            title="Trusted Excellence"
            items={[
              "AWS, Azure, GCP Certified",
              "ISO 27001",
              "20 Years of Cloud Excellence",
            ]}
          />
        </div>
      </section>


      {/* Offerings2 */}
      <div
        className="bg-[url('/images/offeringbg.webp')]  bg-cover "
        style={{ backgroundPosition: "center" }}
      >
        <section
          className="container mx-auto backdrop-blur-lg   bg-white/10 -mt-10 py-16"
          style={{ backdropFilter: "blur(17.5px" }}
        >
          <h2 className="text-center mt-8 px-10 2xl:p-10">
            End-to-End Data Science Consulting Solutions for Enterprises
          </h2>

          <div
            className={`${style.grid.base}  items-start mt-10 offerings-custom 2xl:px-16`}
            style={{ gap: "0" }}
          >
            {offerings2.map((offering, index) => {
              const IconComponent = dataIcons[offering.iconName];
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


        </section>
      </div>

      {/* Why Modernize */}
      <section className="bg-[url('/images/modernization/datascience-whychoose-bg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
        <div className="container mx-auto">
          <div className={`${style.grid.base} items-center`}>
            <div className={`${style.grid.span(4)} p-3 2xl:p-0`}>
              <dataIcons.ModernizeWhySeasia />
              <h2 className="text-white">Why Choose Seasia for Data Science Consulting?</h2>
            </div>
            <div className={`${style.grid.span(1)} `} />
            <div className={`${style.grid.span(7)}`}>
              <div
                className={`${style.grid.base} items-start mt-6 offerings-odd text-white p-6 backdrop-blur-md !border-l-0`}
                style={{ gap: "0" }}
              >
                {whyModernize.map((modernize, index) => {
                  const IconComponent = dataIcons[modernize.iconName];
                  return (
                    <div
                      className={`${style.grid.span(6)} items`}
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




      {/* Case Studies */}
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover bg-fixed py-20">
        <ProvenResults
          title="Client Success Stories"
          linkText="Explore All Case Studies"
          linkHref="/case-studies"
          caseStudies={caseStudiesData}
        />
      </section>

      <HomePortfolioSection />

      {/* Industries */}
      <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3">
        <div className="container mx-auto">
          <div
            className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
              }`}
          >
            <div className={`${style.grid.span(5)} text-white self-stretch`}>


              <div className="sticky top-[200px]">
                <h2 className="mb-2">
                  Industry-Specific Use Cases for Data <br />Science Consulting <br />
                </h2>
                <Link
                  className="btn btn-lg bg-white btn-outline text-[#2C2C2C]"
                  href="/industries"
                >
                  View More Use Cases
                  <Icons.BtnArrowBlue className="ms-2" />
                </Link>
              </div>

            </div>
            <div className={`${style.grid.span(7)} text-white`}>
              <ProvedChips data={chipsData} />
            </div>
          </div>
        </div>
      </section>
      {/* Process */}

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <EveryNeed
          title="Engagement Models"
          // subtitle="Each model is flexible, transparent, and built for scalability enabling enterprises to adopt cloud computing for business growth at their own pace."
          items={needsData}
        />
        {/* <div className="text-center mt-12">
          <Link className="btn btn-lg bg-white  btn-outline  " href={""}>
            {" "}
            Book a Free Discovery Call{" "}
            <Icons.BtnArrowBlue className={"ms-2"} />
          </Link>
        </div> */}
      </section>


      <AOSWrapper>
        <TechStackSection title="Analytics Platforms & Technologies We Leverage" techStackData={techStackAiLearningData} />
      </AOSWrapper>


      <section className="cotainer mx-auto ">
        <WhatTheySay />
      </section>

      <section className="container mx-auto ">
        <InsightsResources />
      </section>

      {/* FAQs */}
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <div className="container mx-auto">
          <h2 className="text-center">Frequently Asked Questions</h2>
          <FAQAccordion faqs={faqs} accordionName="my-accordion-3" />
        </div>
      </section>

      {/* Engagement Models */}


      {/* Final CTA */}
      <section className=" bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Unlock the Full Value of Your Data. Talk to Our <span className="text-primary">Data Science Experts Today.</span>
          </h2>
          <p className="mt-5 mb-5 w-full 2xl:w-[60%] mx-auto">
            Drive faster insights. Make smarter decisions. Innovate with AI.
          </p>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white btn-outline" href="/contact">
              Connect with Team
              <Icons.BtnArrowBlue className="ms-2" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
