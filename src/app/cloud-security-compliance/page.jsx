import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import Link from "next/link";
import Image from "next/image";
import * as dataIcons from "../data/icon-shav";
import { securityCompliance, CloudSecurity, whyCloudSecurity, chipsData, caseStudiesData, } from "../data/cloud-security-compliance.ts";
import data from "../data/cloud-security-compliance";
import InnerBanner from "../components/InnerBanner";
import FeatureList from "../components/FeatureList";
import FlexiCard from "../components/FlexiCard";
import EngagementCard from "../components/EngagementCard";
import FAQAccordion from "../components/FAQAccordion";
import TrustedExcellence from "../components/TrustedExcellence";
import ProvedChips from "../components/ProvedChips";
import ProvenResults from "../components/ProvenResults";
import CaseStudies from "../components/CaseStudies";
import * as React from "react";
import Process from '../components/Process';
import EveryNeed from "../components/EveryNeed";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import Keyhighlight from "../components/Keyhighlight.jsx";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
// export const metadata = {
//   title: "ai-data-cognitive-technologies",
//   description: "Learn more about our company",
// };

const faqs = [
  {
    question: "What is cloud security compliance and why is it important?",
    answer:
      "Ensuring your cloud environments meet industry-specific and governmental regulations is critical for data security, privacy, and avoiding costly fines.",
  },
  {
    question: "Can cloud security help prevent data breaches? ",
    answer:
      'Yes, proactive cloud security strategies significantly reduce the risk of data breaches through constant monitoring, threat detection, and rapid response capabilities.',
  },
  {
    question: "How do I ensure compliance in the cloud? ",
    answer:
      'Implementing rigorous governance frameworks, regular audits, and automated compliance monitoring tools ensures continuous regulatory compliance. ',
  },
  {
    question: "How long does it take to implement a cloud security strategy? ",
    answer:
      'Typically, a comprehensive cloud security strategy can be developed and implemented within 4-12 weeks, depending on complexity and enterprise requirements.',
  },
  {
    question: "Do you offer cloud security services for financial institutions?",
    answer:
      'Absolutely, we provide specialized solutions meeting the rigorous demands of BFSI, including compliance with SOC 2, PCI-DSS, and GDPR.',
  },
];

const needsData = [
  {
    heading: "Short-Term Security Audit",
    sections: [
      {
        badge: "What You Get",
        text: "2–6 weeks of vulnerability scanning, IAM review, and cloud risk mapping. ",
      },
      {
        badge: "Ideal For",
        text: "Testing compliance and risks pre-expansion.  ",
      },
    ],
  },
  {
    heading: "Compliance Gap Analysis",
    sections: [
      {
        badge: "What You Get",
        text: "Regulatory framework mapping, technical controls validation, remediation roadmap. ",
      },
      {
        badge: "Ideal For",
        text: "Audit preparation for HIPAA, PCI-DSS, ISO 27001.  ",
      },
    ],
  },
  {
    heading: "Ongoing Cloud Security Consulting",
    sections: [
      {
        badge: "What You Get",
        text: "Dedicated cloud security expert integration within your DevSecOps team. ",
      },
      {
        badge: "Ideal For",
        text: "Enterprises in multi-cloud or cloud migration phases.  ",
      },
    ],
  },
  {
    heading: "Managed Cloud Security Services",
    sections: [
      {
        badge: "What You Get",
        text: "Comprehensive 24x7 monitoring, patch management, compliance reporting. ",
      },
      {
        badge: "Ideal For",
        text: "Enterprises requiring continuous threat management.  ",
      },
    ],
  },
];
const keyHighlight = [
  {
    title: "Advanced CSPM and SIEM integration. ",
    icon: Icons.Driven1,

  },
  {
    title: "Automation-driven security management. ",
    icon: Icons.Driven1,

  },
  {
    title: "Extensive support for multi-cloud and hybrid environments. ",
    icon: Icons.Driven1,

  },

];

export default function CloudSecurityCompliance() {
  const techStackCLoudSecuqrityData = [
    {
      category: "Cloud Platforms",
      items: [
        { name: "", icon: "/images/icons/aws.svg" },
        { name: "Azure", icon: "/images/icons/azure.svg" },
        { name: "Google Cloud Platform", icon: "/images/icons/googleCloud.svg" },
      ],
    },
    {
      category: "Compliance Tools",
      items: [
        { name: "Prisma Cloud", icon: "/images/icons/prismaCloud.svg" },
        { name: "", icon: "/images/icons/wiz.svg" },
        { name: "", icon: "/images/icons/checkov.svg" },
        { name: "Lacework", icon: "/images/icons/lacework.svg" },
      ],
    },
    {
      category: "IAM & Governance",
      items: [
        { name: "Okta", icon: "/images/icons/okta.svg" },
        { name: "AWS IAM", icon: "/images/icons/awsIam.svg" },
        { name: "Azure AD", icon: "/images/icons/azureAd.svg" },
      ],
    },
    {
      category: "Security Analytics",
      items: [
        { name: "", icon: "/images/icons/splunk.svg" },
        { name: "", icon: "/images/icons/sunoLogic.svg" },
        { name: "Datadog", icon: "/images/icons/datadog.svg" },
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
                Enterprise-Grade <span className="text-[#337BFF]"> Cloud Security & Compliance </span> to Safeguard What Matters Most
              </>
            }
            description="Protect your data, infrastructure, and operations with Seasia Infotech’s robust cloud security services and compliance-first approach tailored specifically for regulated industries. Our solutions offer peace of mind, ensuring seamless data protection in cloud computing, rigorous compliance, and proactive threat management. "
            buttonText="Request Cloud Security Consultation"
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
              "AWS, Azure, GCP Certified",
              "ISO 27001",
              " 20 Years of Cloud Excellence",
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
          <h2 className="2xl:text-center mt-8 px-3 2xl:px-12">
            Cloud Security & Compliance Services We Offer
          </h2>
          <div
            className={`${style.grid.base}  items-start mt-10 offerings-custom 2xl:px-16`}
            style={{ gap: "0" }}
          >
            {securityCompliance.map((securityCompliance, index) => {
              const IconComponent = dataIcons[securityCompliance.iconName];

              return (
                <div
                  className={`${style.grid.span(4)} items`}
                  key={securityCompliance.id}
                >
                  <FlexiCard
                    title={securityCompliance.title}
                    description={securityCompliance.description}
                    icon={<IconComponent />}
                    iconPosition="left"
                  >
                  </FlexiCard>
                </div>
              );
            })}
          </div>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Build Security Roadmap
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </section>
        <div className={style.spacer.base}></div>
      </div>

      <section className="bg-[url('/images/modernization/whychoose-bg-cloudsecurity.svg')] bg-no-repeat bg-cover bg-fixed py-20">
        <div className="container mx-auto">
          <div className={`${style.grid.base}  items-center`}>
            <div className={`${style.grid.span(4)} p-3 2xl:p-0`}>
              <dataIcons.CloudSecurityWhychoose />
              <h2 className="text-white">Why Choose Seasia Infotech for Cloud Security & Compliance?</h2>
            </div>
            <div className={`${style.grid.span(1)} `} />
            <div className={`${style.grid.span(7)}`}>
              <div
                className={`${style.grid.base}  items-start mt-6 offerings-odd text-white p-6 backdrop-blur-md !border-l-0 `}
                style={{ gap: "0" }}
              >
                {whyCloudSecurity.map((modernize, index) => {
                  const IconComponent = dataIcons[modernize.iconName];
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


      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <EveryNeed
          title="Engagement Models for Every Security Need"
          items={needsData}
        />
        <div className="text-center mt-12">
          <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
            {" "}
            Request for Right Model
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
              <div className="sticky top-[200px] sm:max-w-[70%]">
                <h2 >
                  Industry-Specific Cloud Security Solutions

                </h2>
                <Link className="btn btn-lg bg-white  btn-outline text-black sm:mt-4" href={"/industries"}>
                  {" "}
                  View Industries Solutions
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
        <Process
          title="Our Cloud Security Consulting Process "
          // subtitle="We follow a structured approach to deliver the best results for our clients."
          steps={CloudSecurity}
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
      <div className={style.spacer.base}></div>

      <AOSWrapper>
        <TechStackSection title='Tools & Platforms We Work With' techStackData={techStackCLoudSecuqrityData} />
      </AOSWrapper>


      <div className={style.spacer.base}></div>

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Need Help Choosing the <span className="text-primary"> Right Stack? </span>
          </h2>

          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Request Advisory{" "}
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section>





      {/* <div className={style.spacer.base}></div> */}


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
            Ready to Secure Your    <span className="text-primary"> Cloud Future? </span>
          </h2>

          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Connect With Seasia
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}

