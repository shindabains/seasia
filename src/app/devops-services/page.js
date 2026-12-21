import * as style from "../components/primitives/common.js";
import * as Icons from "../components/icons.jsx";
import * as Icon from "../data/icons.jsx";
import Link from "next/link";
import Image from "next/image";
import * as dataIcons from "../data/icon-shav.jsx";
import { Toolchain, caseStudiesData, } from "../data/cloud-infrastructure";
import { cicdService, chipsData, whyModernize, stepsData, whyModernize2 } from "../data/cicd-devops";
import data from "../data/cloud-infrastructure";
import InnerBanner from "../components/InnerBanner.jsx";
import FeatureList from "../components/FeatureList.jsx";
import FlexiCard from "../components/FlexiCard.jsx";
import EngagementCard from "../components/EngagementCard.jsx";
import FAQAccordion from "../components/FAQAccordion.jsx";
import TrustedExcellence from "../components/TrustedExcellence.jsx";
import ProvedChips from "../components/ProvedChips.jsx";
import ProvenResults from "../components/ProvenResults.jsx";
import CaseStudies from "../components/CaseStudies.jsx";
import * as React from "react";
import Process from '../components/Process.jsx';
import BulletListedFlex from "../components/BulletListed-Flex.jsx";
import EveryNeed from "../components/EveryNeed.jsx";
import WhatTheySay from "../components/WhatTheySay.jsx";
import InsightsResources from "../components/InsightsResources.jsx";
import Keyhighlight from "../components/Keyhighlight.jsx";
import AOSWrapper from "../components/AOSWrapper.jsx";
import TechStackSection from "../components/TechStackSection.jsx";
// export const metadata = {
//   title: "CI/CD & DevOps Services | CI/CD Pipeline - Seasia",
//   description: "We offer CI/CD & DevOps Services to streamline your CI/CD pipeline, enabling faster releases, automation, and efficiency in the software lifecycle.",
// };
const keyHighlight = [
  {
    title: "Adoption of Agile delivery with continuous integration best practices",
    icon: Icon.Agile,
  },
  {
    title: "Automated environments with Infrastructure as Code",
    icon: Icon.Infra,
  },
  {
    title: "Real-time pipeline health monitoring and proactive alerts",
    icon: Icon.Pipeline,
  },
];

const needsData = [
  {
    heading: "Short-Term Advisory",
    sections: [
      {
        badge: "What You Get",
        text: "2–6 weeks CI/CD readiness audit and automation roadmap ",
      },
      {
        badge: "Ideal For",
        text: "Small businesses, pilot initiatives ",
      },
    ],
  },
  {
    heading: "Pipeline Build & Setup ",
    sections: [
      {
        badge: "What You Get",
        text: "6–12-week sprints for pipeline setup and deployment ",
      },
      {
        badge: "Ideal For",
        text: "Rapid automation for SaaS & web apps ",
      },

    ],
  },
  {
    heading: "Dedicated DevOps Experts ",
    sections: [
      {
        badge: "What You Get",
        text: "Full-time embedded DevOps engineers ",
      },
      {
        badge: "Ideal For",
        text: "Enterprises modernizing legacy systems ",
      }
    ],
  },
  {
    heading: "Managed CI/CD Services ",
    sections: [
      {
        badge: "What You Get",
        text: "Continuous pipeline maintenance, monitoring & optimization ",
      },
      {
        badge: "Ideal For",
        text: "Organizations seeking fully managed DevOps services ",
      },
    ],
  },
];
const faqs = [
  {
    question: "What does a CI/CD service provider do?",
    answer:
      "A CI/CD service provider designs, implements, manages, and optimizes continuous integration and continuous deployment pipelines. They automate the build, test, and release cycles of software, enhancing the speed and reliability of software delivery./CD",
  },
  {
    question: "How can DevOps services speed up software delivery? ",
    answer:
      'DevOps services streamline and automate software development and deployment processes. By integrating practices like continuous integration, continuous deployment, Infrastructure as Code, and proactive monitoring, DevOps significantly reduces deployment times and accelerates software delivery. ',
  },
  {
    question: "What are the best practices for CI/CD pipeline implementation?",
    answer:
      "Key best practices include automating testing and deployments, maintaining consistent environments through Infrastructure as Code, monitoring pipeline health continuously, integrating security checks early (DevSecOps), and regularly reviewing pipeline performance to optimize efficiency.",
  },
  {
    question: "How to automate CI/CD pipelines for SaaS platforms?  ",
    answer:
      'Automating CI/CD pipelines for SaaS platforms involves setting up automated testing frameworks, deploying cloud-native CI/CD tools like Jenkins, GitLab CI, or Azure DevOps, managing infrastructure using Terraform or Ansible, and ensuring continuous monitoring and feedback loops to quickly iterate and improve deployments. ',
  },
  {
    question: "Why use Infrastructure as Code in DevOps?",
    answer:
      "Infrastructure as Code (IaC) ensures environments are provisioned consistently, reducing human errors and enabling version control for infrastructure changes. IaC facilitates repeatable and predictable deployments, making it a cornerstone practice in modern DevOps methodologies./CD",
  },

];

export default function aiCognitiveTechnologies() {
  const techStackCicdData = [
    {
      category: "CI/CD & Automation",
      items: [
        { name: "Jenkins", icon: "/images/icons/jenkins.svg" },
        { name: "GitLab CI", icon: "/images/icons/gitlab.svg" },
        { name: "CircleCI", icon: "/images/icons/circleCi.svg" },
        { name: "Azure DevOps", icon: "/images/icons/azureDevops.svg" },
        { name: "AWS CodePipeline", icon: "/images/icons/awsCodePipeline.svg" },
      ],
    },
    {
      category: "Container Orchestration",
      items: [
        { name: "Kubernetes", icon: "/images/icons/kubernetes.svg" },
        { name: "Helm", icon: "/images/icons/helm.svg" },
        { name: "Docker", icon: "/images/icons/docker.svg" },
      ],
    },
    {
      category: "Infrastructure Automation",
      items: [
        { name: "Terraform", icon: "/images/icons/terraform.svg" },
        { name: "Ansible", icon: "/images/icons/ansible.svg" },
        { name: "CloudFormation", icon: "/images/icons/cloudFormation.svg" },
        { name: "Azure arm", icon: "/images/icons/azureArm.svg" },
      ],
    },
    {
      category: "Monitoring & Analytics",
      items: [
        { name: "Prometheus", icon: "/images/icons/prometheus.svg" },
        { name: "Grafana", icon: "/images/icons/grafana.svg" },
        { name: "ELK Stack", icon: "/images/icons/elkStack.svg" },
        { name: "Datadog", icon: "/images/icons/datadog.svg" },
      ],
    },
    {
      category: "Cloud Platforms",
      items: [
        { name: "", icon: "/images/icons/aws.svg" },
        { name: "Azure", icon: "/images/icons/azure.svg" },
        { name: "Google Cloud Platform", icon: "/images/icons/googleCloud.svg" },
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
                Strategic CI/CD & DevOps <span className="text-[#337BFF]">Services That Accelerate Software </span> Delivery and Innovation
              </>
            }
            description="From CI/CD pipeline design and deployment to enterprise-grade DevOps implementation, Seasia Infotech offers comprehensive solutions tailored to your organization's unique needs. Our expert team ensures seamless automation, robust security, and rapid innovation, guiding you through each phase of your cloud-native transformation journey. "
            buttonText="Request a CI/CD Consultation"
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
              "20+ Years of Cloud & DevOps Excellence",
              "Enterprise-Grade CI/CD Implementations",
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
          <h2 className="text-center mt-8 px-3 2xl:px-12">
            Comprehensive CI/CD & DevOps Services We Offer
          </h2>
          <div
            className={`${style.grid.base}  items-start mt-10 offerings-custom 2xl:px-16`}
            style={{ gap: "0" }}
          >
            {cicdService.map((cicdService, index) => {
              const IconComponent = dataIcons[cicdService.iconName];

              return (
                <div
                  className={`${style.grid.span(4)} items splendor`}
                  key={cicdService.id}
                >
                  <FlexiCard
                    title={cicdService.title}
                    description={cicdService.description}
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
              Automate CI/CD
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </section>
        <div className={style.spacer.base}></div>
      </div>

      <section className="bg-[url('/images/modernization/cicd-choose-bg.svg')] bg-no-repeat bg-cover bg-fixed py-20">
        <div className="container mx-auto">
          <div className={`${style.grid.base}  items-center`}>
            <div className={`${style.grid.span(4)} p-3 2xl:p-0`}>
              <dataIcons.ModernizeReact />
              <h2 className="text-white sm:max-w-[95%]">Why Choose Seasia Infotech for CI/CD & DevOps?</h2>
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
                            <ul className="list-disc pl-5">
                              {modernize.description.map((line, i) => (
                                <li key={i} className="text-white">{line}</li>
                              ))}
                            </ul>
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
                            <ul className="list-disc pl-5">
                              {modernize.description.map((line, i) => (
                                <li key={i} className="text-white">{line}</li>
                              ))}
                            </ul>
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
          title="Tailored Engagement Models for Every Need"
          items={needsData}
        />
        <div className="text-center mt-12">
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
            <div className={`${style.grid.span(5)} text-white   self-stretch`}>
              <div className="sticky top-[200px] px-10">
                <h2>
                  Industry-Specific CI/CD & DevOps Solutions

                </h2>
                <Link className="btn btn-lg bg-white  btn-outline  text-black " href={"/industries"}>
                  Industries Solutions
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
          title="Our CI/CD & DevOps Process"
          // subtitle="We follow a structured approach to deliver the best results for our clients."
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
      <div className={style.spacer.base}></div>


      <AOSWrapper>
        <TechStackSection title='Tools & Platforms We Excel In' techStackData={techStackCicdData} />
      </AOSWrapper>

      <div className={style.spacer.base}></div>
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Need Help Choosing the <span className="text-primary"> Right Toolchain? </span>
          </h2>

          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Request a DevOps Advisory{" "}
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



      <section className=" bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2 className="">
            Ready to Accelerate Your <span className="text-primary">Software Delivery </span>
            with CI/CD & DevOps?
          </h2>
          <p className="mt-5 mb-5 w-full 2xl:w-[60%] mx-auto">
            Whether you are initiating CI/CD automation or scaling sophisticated DevOps practices across multi-cloud environments, our expert teams are here to deliver custom CI/CD and DevOps solutions that enhance reliability, speed up innovation, and foster growth.
          </p>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Request CI/CD Assessment
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}


