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
} from "../data/cloud-infrastructure.ts";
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
    heading: "Dedicated Cloud Transformation Team",
    sections: [
      {
        //badge: "What You Get",
        text: "A specialist squad embedded with your stakeholders to drive end-to-end modernization, from discovery workshops to post-launch optimization.",
      },
    ],
  },
  {
    heading: "Cloud Center of Excellence (CoE) Setup",
    sections: [
      {
        //badge: "What You Get",
        text: "We architect a governance hub that codifies best practices and empowers every business unit to scale cloud adoption with confidence. ",
      },
    ],
  },
  {
    heading: "MVP / PoC Development & Testing ",
    sections: [
      {
        //badge: "What You Get",
        text: "Rapidly validate cloud-native ideas in weeks, reducing risk and securing stakeholder buy-in before full production. ",
      },
    ],
  },
  {
    heading: "Cloud Infrastructure & Security Audit ",
    sections: [
      {
        //badge: "What You Get",
        text: "A 360° health check that benchmarks performance, resilience, and compliance, then hands you a clear, prioritized remediation roadmap. ",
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
    question: "How does cloud-native development accelerate modernization?",
    answer:
      "By decoupling services, enabling on-demand scaling, and automating deployments, cloud-native patterns cut release cycles by up to 60% while future-proofing architecture.",
  },
  {
    question: "How secure are your cloud modernization services?",
    answer:
      "We integrate DevSecOps, zero-trust networking, and continuous compliance scanning (ISO 27001, HIPAA, GDPR).",
  },
  {
    question: "What’s your approach to hybrid cloud development?",
    answer:
      "We design vendor-agnostic, API-driven architectures that balance on-prem control with cloud elasticity, leveraging hybrid cloud solutions best practices.",
  },
  {
    question: "How fast can Seasia deliver a cloud modernization MVP?",
    answer:
      "Leveraging accelerators like SAM and InfraLens, an MVP can be ready in as little as eight weeks.",
  },
  {
    question: "What are the best practices for cloud optimization and cost control?",
    answer:
      "Right-sizing resources, auto-scaling, spot-instance orchestration, and continuous cloud platform optimization reviews every sprint are some of the practices we adhere to.",
  },
];

export default function CloudInfrastructure() {
  const techStackCloudModernData = [
    {
      category: "",
      items: [
        { name: "AWS", icon: "/images/icons/aws.svg" },
        { name: "Microsoft Azure", icon: "/images/icons/azure.svg" },
        { name: "Google Cloud", icon: "/images/icons/googleCloud.svg" },
      ],
    },
  ];
  return (
    <main>
      {/* Banner Section */}
      <section className={style.bannerBack.base}>
        <div className="container mx-auto h-full flex items-center">
          <InnerBanner
            highlight=""
            title={
              <>
                Reimagine Your Enterprise with{" "}
                <span className="text-[#337BFF]">
                  Agile, Scalable Cloud Modernization
                </span>
              </>
            }
            description="Transform your digital future with our expert-driven cloud-native solutions, robust hybrid cloud strategies, and seamless legacy modernization. Our cloud modernization services and optimized cloud platforms empower you to achieve unparalleled success."
            buttonText="Talk with Cloud Experts"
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

      <div className={style.spacer.base}></div>

      {/* Offerings */}
      <section className={`${styleHome.base}`}>
        <CloudInfraCard />
      </section>

      {/* Why Modernize */}
      <section className="bg-[url('/images/modernization/modernize-seasia-bg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
        <div className="container mx-auto">
          <div className={`${style.grid.base} items-center`}>
            <div className={`${style.grid.span(4)} p-3 2xl:p-0`}>
              <dataIcons.ModernizeWhySeasia />
              <h2 className="text-white">Why Modernize with Seasia?</h2>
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

      {/* Toolchain */}
      <section className="bg-[url('/images/modernization/bg-gradient.webp')] bg-no-repeat bg-cover bg-fixed py-20">
        <div className="container mx-auto">
          <div className={`${style.grid.base} items-center`}>
            <div className={`${style.grid.span(4)} p-3 2xl:p-0`}>
              <Icons.Toolchain />
              <h2>Our Proprietary Cloud Tools & Accelerators</h2>
              <p>
                A unified, enterprise-grade suite of proprietary AI tools that
                accelerates software delivery, enhances system reliability, and
                significantly reduces time-to-value.
              </p>
            </div>
            <div className={`${style.grid.span(1)}`} />
            <div className={`${style.grid.span(7)}`}>
              <div
                className={`${style.grid.base} items-start mt-6 offerings-odd !border-l-0`}
                style={{ gap: "0" }}
              >
                {Toolchain.map((offering) => {
                  const IconComponent = dataIcons[offering.iconName];
                  return (
                    <Link
                      className={`${style.grid.span(6)} items group 
              transition-colors duration-300 bg-white hover:bg-[#4284F4]`}
                      key={offering.id}
                      href={offering.link}
                    >
                      <FlexiCard
                        title={offering.title}
                        description={offering.description}
                        icon={<IconComponent />}
                        iconPosition="right"
                      />
                    </Link>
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
          title="Client Results & Case Studies"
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
              <h2 className="sticky top-[200px]">
                Industries We <br />Transform with <br /> AI-Enabled Cloud
                <Link
                  className="btn btn-lg bg-white btn-outline text-[#2C2C2C]"
                  href="/industries"
                >
                  Explore Industries solutions
                  <Icons.BtnArrowBlue className="ms-2" />
                </Link>
              </h2>
            </div>
            <div className={`${style.grid.span(7)} text-white`}>
              <ProvedChips data={chipsData} />
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover bg-fixed py-16">
        <Process
          title="How We Deliver: Seasia’s Cloud Transformation Timeline"
          steps={stepsData}
        />
      </section>
      <section className="py-16 px-3 bg-[#F9F9F9] 2xl:px-0">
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

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <EveryNeed
          title="Flexible Engagement Options for Every Business Model"
          items={needsData}
        />
        <div className="text-center mt-12">
          <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
            {" "}
            Book a Free Discovery Call{" "}
            <Icons.BtnArrowBlue className={"ms-2"} />
          </Link>
        </div>
      </section>

      <AOSWrapper>
        <TechStackSection title='Premier Partnerships' techStackData={techStackCloudModernData} />
      </AOSWrapper>

      <div className={style.spacer.base}></div>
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
            Let’s <span className="text-primary">Modernize</span> Together
          </h2>
          <p className="mt-5 mb-5 w-full 2xl:w-[60%] mx-auto">
            From concept to production-grade, scalable cloud systems, we excel in every aspect. Join forces with Seasia Infotech to ensure your business is future-proof and ready to thrive!
          </p>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white btn-outline" href="/contact">
              Start Your Modernization
              <Icons.BtnArrowBlue className="ms-2" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
