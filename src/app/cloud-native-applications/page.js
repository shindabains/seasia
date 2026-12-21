import * as style from "../components/primitives/common";
import * as Icons from "../data/icon-shav.jsx";
import Link from "next/link";
import Image from "next/image";
import * as dataIcons from "../data/icon-shav.jsx";
import { offerings, whyModernize, caseStudiesData, chipsData, stepsData } from "../data/server-less";
import data from "../data/cloud-infrastructure";
import InnerBanner from "../components/InnerBanner";
import BulletListed from "../components/BulletListed";
import FlexiCard from "../components/FlexiCard";
import EngagementCard from "../components/EngagementCard";
import FAQAccordion from "../components/FAQAccordion";
import TrustedExcellence from "../components/TrustedExcellence";
import ProvedChips from "../components/ProvedChips";
import ProvenResults from "../components/ProvenResults";
import HomePortfolioSection from "../components/HomePortfolioSection";
import * as React from "react";
import Process from '../components/Process';
import EveryNeed from "../components/EveryNeed";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import Corevalue2 from "../components/Corevalue2";
import * as Icons1 from "../data/icons";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
// export const metadata = {
//   title: "Cloud Native Applications | Serverless Computing - Seasia",
//   description: "Boost Cloud Native Applications with Serverless Computing for faster development, seamless scaling, cost-efficiency, and reduced infrastructure overhead.",
// };
const corevalue2 = [
  {
    icon: Icons1.MVP,
    title: "",
    description: "Proven expertise in building serverless applications and scalable cloud-native software. ",
  },
  {
    icon: Icons1.MVP,
    title: "",
    description: "Advanced event-driven architecture enabling responsive microservices. ",
  },
  {
    icon: Icons1.MVP,
    title: "",
    description: "DevOps excellence with CI/CD pipelines tailored for efficient deployments.  ",
  },
  {
    icon: Icons1.MVP,
    title: "",
    description: "Commitment to secure, low-latency, cost-efficient cloud-native solutions.  ",
  },
  {
    icon: Icons1.MVP,
    title: "",
    description: "Comprehensive vendor-agnostic expertise across AWS, Azure, GCP, Kubernetes, and beyond.  ",
  },
];
const needsData = [
  {
    heading: "Serverless Application Development",
    sections: [
      {
        //badge: "What You Get",
        text: "Agile, scalable, and cost-effective serverless solutions. ",
      },
    ],
  },
  {
    heading: "Cloud-Native App Modernization",
    sections: [
      {
        //badge: "What You Get",
        text: "Modernize legacy applications with advanced cloud-native techniques.  ",
      },
    ],
  },
  {
    heading: "Event-Driven Architecture Services ",
    sections: [
      {
        //badge: "What You Get",
        text: "Develop responsive systems with event-driven patterns.  ",
      },
    ],
  },
  {
    heading: "Hybrid Architecture Advisory & Execution ",
    sections: [
      {
        //badge: "What You Get",
        text: "Combine traditional and modern architectures effectively.  ",
      },
    ],
  },
];

const faqs = [
  {
    question: "How does serverless architecture work?",
    answer:
      "Serverless architecture automatically manages infrastructure, allowing developers to deploy code as individual functions, triggered by specific events, eliminating the need for traditional server management. ",
  },
  {
    question: "Why choose serverless over traditional servers? ",
    answer:
      'Serverless reduces operational costs, offers instant scalability, eliminates infrastructure management, and accelerates development cycles compared to traditional servers. ',
  },
  {
    question: "What are the benefits of serverless computing? ",
    answer:
      'Cost-efficiency, scalability, rapid deployment, reduced latency, and minimized operational overhead are a few of the benefits of serverless computing. ',
  },
  {
    question: "How to build scalable cloud-native applications? ",
    answer:
      'Employ microservices architecture, containerization, Kubernetes orchestration, robust CI/CD pipelines, and event-driven architecture best practices. ',
  },
  {
    question: "What's the difference between cloud-native and monolithic architecture?   ",
    answer:
      'Cloud-native architecture enables flexible, scalable microservices, whereas monolithic architectures are rigid, tightly coupled, and difficult to scale. ',
  },
  {
    question: "What are serverless architecture best practices?   ",
    answer:
      'Implement granular function design, manage state externally, optimize cold-start latency, robust logging and monitoring, and secure API gateways. ',
  },
];

export default function aiCognitiveTechnologies() {
  const techStackCloudModernData = [
    {
      category: "Serverless Computing",
      items: [
        { name: "AWS Lambda", icon: "/images/icons/awsLambda.svg" },
        { name: "Azure Functions", icon: "/images/icons/azureFunction.svg" },
        { name: "GCP Cloud Functions", icon: "/images/icons/gcpCloudFunction.svg" },
      ],
    },
    {
      category: "Cloud-Native Orchestration",
      items: [
        { name: "Kubernetes", icon: "/images/icons/kubernetes.svg" },
      ],
    },
    {
      category: "Event-Driven Architecture",
      items: [
        { name: "Amazon EventBridge", icon: "/images/icons/amazonEvent.svg" },
        { name: "Google Pub/Sub", icon: "/images/icons/googlePubSub.svg" },
        { name: "Apache Kafka", icon: "/images/icons/kafka.svg" },
      ],
    },
    {
      category: "CI/CD & Deployment",
      items: [
        { name: "Advanced CI/CD Pipelines", icon: "/images/icons/ciCdPipline.svg" },
      ],
    },
    {
      category: "API Management & Security",
      items: [
        { name: "Secure API Gateways", icon: "/images/icons/secureApi.svg" },
        { name: "Service Meshes", icon: "/images/icons/servicesMesh.svg" },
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
                Serverless & Cloud-Native Applications: <span className="text-[#337BFF]">Modern Architecture</span> for Scalable Business Solutions
              </>
            }
            description="From event-driven microservices to fully managed serverless applications, Seasia Infotech builds secure, cost-effective, and cloud-native software at enterprise scale. "
            buttonText="Build Cloud-First Apps"
            buttonIcon={<Icons.BtnArrowBlue />}
            redirectTo="/contact"
          />
        </div>
      </section>

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed">
        <div className="container mx-auto">
          <TrustedExcellence
            title={"Trusted Excellence"}
            items={[
              "200+ Cloud-Native Applications Delivered ",
              "Trusted by Leading Enterprises",
              "ISO 27001 Certified | CMMI Level 5  ",
            ]}
          />
        </div>
      </section>

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
        <Process
          title="Your Serverless & Cloud-Native Journey"
          // subtitle="We follow a structured approach to deliver the best results for our clients."
          steps={stepsData}
        />
        <div className="text-center mt-12">
          <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
            {" "}
            Go Cloud-Native
            <Icons.BtnArrowBlue className={"ms-2"} />
          </Link>
        </div>
      </section>

      <section className="bg-[url('/images/modernization/solution-bg-serverless.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
        <div className="container mx-auto p-3 2xl:p-0">
          <div className={`${style.grid.base}  items-center `}>
            <div className={`${style.grid.span(4)} `}>
              <Icons.ServersolutionArchitecture className={"mb-4"} />
              <h2 className="text-white sm:max-w-[80%]">
                Solutions by Architecture Type
              </h2>
            </div>
            <div className={`${style.grid.span(1)} `} />
            <div
              className={`${style.grid.span(
                7
              )} backdrop-blur-lg shadow-2xl bg-[rgba(15,25,51,0.51)] p-0 2xl:p-12`}
            >
              {whyModernize.map((item, index) => {
                const IconComponent = dataIcons[item.iconName];
                return (
                  <BulletListed
                    key={item.id}
                    title={item.title}
                    description={""}
                    icon={<IconComponent />}
                  >
                    {Array.isArray(item.description) ? (
                      <ul className="list-disc pl-5">
                        {item.description.map((line, i) => (
                          <li key={i} className="text-white">{line}</li>
                        ))}
                      </ul>
                    ) : (
                      <>    {item.description}</>
                    )}
                  </BulletListed>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      <section className=" px-3  2xl:px-0">
        <div className="container mx-auto bg-[#FFFFFF82] backdrop-blur-[35px] py-16 sm:py-25 mt-[-2%] items-center">
          <h2 className="font-bold sm:max-w-[85%] sm:text-center sm:mx-auto sm:mb-10">
            Why Choose Us for Serverless & Cloud-Native Development?
          </h2>
          <div className="px-4">
            <div className={`${style.corevalue2.base}`}>
              {corevalue2.map((item, index) => (
                <Corevalue2 isTwoCards={true} key={index} {...item} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover bg-fixed py-20 mt-[-2%]">
        <ProvenResults
          title="Real-World Cloud-Native Transformations"
          linkText="Explore All Success Stories"
          linkHref="/case-studies"
          caseStudies={caseStudiesData}
        />
      </section>

      <HomePortfolioSection />

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <EveryNeed
          title="Choose an Engagement Model that Works for You"
          items={needsData}
        />
        <div className="text-center mt-12">
          <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
            {" "}
            Choose Your Development Model{" "}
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
              <h2 className="sticky top-[200px] sm:max-w-[85%]">
                Industry-Specific Solutions through Serverless & Cloud-native Apps
                <div className="flex mt-5">
                  <Link className="btn btn-lg bg-white  btn-outline text-[#2C2C2C] " href={"/industries"}>
                    {" "}
                    Explore all Indrustries{" "}
                    <Icons.BtnArrowBlue className={"ms-2"} />
                  </Link>
                </div>
              </h2>
            </div>
            <div className={`${style.grid.span(7)} text-white `}>
              <ProvedChips data={chipsData} />
            </div>
          </div>
        </div>
      </section>

      <div className={style.spacer.base}></div>

      <AOSWrapper>
        <TechStackSection title='Tools & Technologies We Work With' techStackData={techStackCloudModernData} />
      </AOSWrapper>

      <div className={style.spacer.base}></div>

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
            Accelerate Your <span className="text-primary"> Digital Innovation </span>
            with Serverless & Cloud-Native Application Development
          </h2>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Connect with Experts
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}


