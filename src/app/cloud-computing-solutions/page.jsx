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
} from "../data/cloud-computing-solutions.ts";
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
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";

const techStackAiLearningData = [
  {
    category: "Blockchain",
    items: [{ name: "Etherem", icon: "/images/icons/etherem.svg" }],
  },
  {
    category: "AI & Machine Learning",
    items: [
      {
        name: "Custom adaptive algorithms",
        icon: "/images/icons/customAdaptiveAlgo.svg",
      },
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
    heading: "Cloud Strategy & Consulting",
    sections: [
      {
        badge: "Description",
        text: "Develop a custom roadmap aligned with your enterprise goals.",
      },
    ],
  },
  {
    heading: "Infrastructure Setup & Management",
    sections: [
      {
        badge: "Description",
        text: "Design, deploy, and manage secure cloud environments. ",
      },
    ],
  },
  {
    heading: "Hybrid/Multi-Cloud Management ",
    sections: [
      {
        badge: "Description",
        text: "Integrate multiple clouds for agility and cost efficiency. ",
      },
    ],
  },
  {
    heading: "AI-Driven Cloud Optimization ",
    sections: [
      {
        badge: "What You Get",
        text: "Use data intelligence for cost and performance optimization. ",
      },
    ],
  },
];

// export const metadata = {
//   title: "ai-data-cognitive-technologies",
//   description: "Learn more about our company",
// };

const FlexiCard = ({
  title,
  description,
  icon,
  iconPosition = "left",
  children,
}) => {
  return (
    <div className="flex flex-col gap-3">
      {/* Icon + Title Row */}
      <div
        className={`flex items-center mb-2 gap-3 ${iconPosition === "right" ? "flex-row-reverse" : "flex-row"
          }`}
      >
        {icon && (
          <div className="text-3xl group-hover:text-white transition-colors duration-300">
            {icon}
          </div>
        )}
      </div>

      {title && (
        <h5 className="!font-bold group-hover:text-white transition-colors duration-300">
          {title}
        </h5>
      )}

      {/* Description */}
      {description && (
        <p className=" group-hover:text-white transition-colors duration-300">
          {description}
        </p>
      )}

      {/* Children (optional extra content) */}
      {children}
    </div>
  );
};

const faqs = [
  {
    question: "What are the best cloud computing services for enterprises?",
    answer:
      "Services that combine cloud strategy and consulting, security, scalability, and multi-cloud integration.",
  },
  {
    question: "How to choose between AWS, Azure, and GCP for business?",
    answer:
      "Our experts evaluate compliance, scalability, and budget to recommend the ideal cloud platform for your enterprise.",
  },
  {
    question: "How can enterprises optimize cloud costs?",
    answer:
      "Through AI-driven cloud cost optimization and intelligent workload management.",
  },
];

const cloudComputing = [
  {
    id: "134334",
    iconName: "CloudComputingIcon1",
    title: "Cloud Infrastructure Design & Deployment ",
    description:
      "Design, deploy, and manage secure, scalable cloud infrastructure on AWS, Azure, or GCP. We ensure high performance, reliability, and security across all environments.",
  },
  {
    id: "13634",
    iconName: "CloudComputingIcon2",
    title: "Hybrid & Multi-Cloud Management",
    description:
      "Achieve flexibility and resilience with hybrid cloud solutions and multi-cloud management services that seamlessly integrate on-premises and cloud environments.",
  },
  {
    id: "13s634",
    iconName: "CloudComputingIcon3",
    title: "Cloud Automation & DevOps",
    description:
      "Accelerate releases with automated CI/CD pipelines, Infrastructure as Code, and modern cloud DevOps services for continuous delivery and performance monitoring.",
  },
  {
    id: "13sws634",
    iconName: "CloudComputingIcon4",
    title: "Cloud Security & Compliance",
    description:
      "Safeguard critical data with cloud security and compliance frameworks including IAM, zero-trust architecture, encryption, and global regulatory standards like ISO, HIPAA, and GDPR.",
  },
  {
    id: "13swsss634",
    iconName: "CloudComputingIcon5",
    title: "AI & Data-Driven Cloud Solutions",
    description:
      "Integrate AI and cloud computing to enhance decision-making, automate workflows, and unlock predictive insights.",
  },
  {
    id: "13swssssw634",
    iconName: "CloudComputingIcon6",
    title: "Cloud Optimization & Sustainability",
    description:
      "Reduce spend with intelligent cloud cost optimization and sustainability-driven resource utilization strategies.",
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
                Enterprise <span className="text-[#337BFF]">Cloud</span>{" "}
                <span className="text-[#337BFF] block">
                  Computing Solutions
                </span>
              </>
            }
            description={
              <>
                Unlock agility, resilience, and innovation with Seasia
                Infotech’s enterprise cloud computing services. Our experts help
                businesses harness the power of AWS, Azure, and Google Cloud
                Platform (GCP) to modernize infrastructure, streamline
                operations, and scale efficiently.
                <br />
                If you are migrating legacy
                systems, optimizing costs, or enabling AI and cloud integration,
                Seasia provides end-to-end cloud computing solutions for
                businesses that drive measurable impact.
              </>
            }
            buttonIcon={<Icons.BtnArrowBlue />}
            buttonText="Book a Consult "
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

      <div className={style.spacer.base}></div>

      {/* cloudComputing */}
      <div
        className="bg-[url('/images/offeringbg.webp')]  bg-cover "
        style={{ backgroundPosition: "center" }}
      >
        <section
          className="container mx-auto backdrop-blur-lg   bg-white/10 -mt-10 py-16"
          style={{ backdropFilter: "blur(17.5px" }}
        >
          <h2 className="text-center mt-8 px-3 2xl:p-0">
            Our Cloud Computing Service Offerings
          </h2>
          <p className="text-center">
            Seasia Infotech delivers end-to-end cloud computing services
            tailored to enterprise needs.
          </p>
          <div
            className={`${style.grid.base}  items-start mt-10 offerings-custom 2xl:px-16`}
            style={{ gap: "0" }}
          >
            {cloudComputing.map((offering, index) => {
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
                  ></FlexiCard>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Why Modernize */}
      <section className="bg-[url('/images/modernization/whychoose-cloudcomputing.webp')] bg-no-repeat bg-cover bg-fixed py-20">
        <div className="container mx-auto">
          <div className={`${style.grid.base} items-center`}>
            <div className={`${style.grid.span(4)} p-3 2xl:p-0`}>
              {/* <dataIcons.ModernizeWhySeasia /> */}
              <h2 className="text-white">
                Why Choose Seasia for Cloud Application Development?
              </h2>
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
                  Industry-Specific <br />
                  Cloud Solutions <br />
                </h2>
                <p className="sm:max-w-[60%] mb-5">
                  Seasia delivers domain-focused cloud computing for enterprises
                  across industries:
                </p>
                <Link
                  className="btn btn-lg bg-white btn-outline text-[#2C2C2C]"
                  href="/industries"
                >
                  View More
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
          title="Choose an Engagement Model that Fits Your Needs"
          subtitle="Each model is flexible, transparent, and built for scalability enabling enterprises to adopt cloud computing for business growth at their own pace."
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
        <TechStackSection
          title="Tech Stack & Tooling"
          techStackData={techStackAiLearningData}
        />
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
            Empower Your Enterprise with{" "}
            <span className="text-primary">Cloud Innovation</span>
          </h2>
          <p className="mt-5 mb-5 w-full 2xl:w-[60%] mx-auto">
            Modernize your infrastructure, unlock scalability, and drive
            innovation with Seasia’s cloud computing services.
          </p>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white btn-outline" href="/contact">
              Let's Talk
              <Icons.BtnArrowBlue className="ms-2" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
