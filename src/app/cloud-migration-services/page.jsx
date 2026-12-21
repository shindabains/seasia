import * as style from "../components/primitives/common";
import * as Icons from "../data/icon-shav.jsx";
import Link from "next/link";
import Image from "next/image";
import * as dataIcons from "../data/icon-shav.jsx";
import { offerings, Toolchain, whyModernize } from "../data/cloud-infrastructure";
import { architectureType, caseStudiesData, chipsData } from "../data/cloud-migration";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import * as CloudIcons from "../cloud-migration-services/cloudIcons.jsx";
import data from "../data/cloud-infrastructure";
import InnerBanner from "../components/InnerBanner";
import FeatureList from "../components/FeatureList";
import FlexiCard from "../components/FlexiCard";
import EngagementCard from "../components/EngagementCard";
import FAQAccordion from "../components/FAQAccordion";
import TrustedExcellence from "../components/TrustedExcellence";
import ProvedChips from "../components/ProvedChips";
import ProvenResults from "../components/ProvenResults";
import HomePortfolioSection from "../components/HomePortfolioSection";
import * as React from "react";
import Process from '../components/Process';
import BulletListed from "../components/BulletListed";
import EveryNeed from "../components/EveryNeed";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
// export const metadata = {
//   title: "Cloud Migration Services - AWS, Azure, GCP | Cloud Services ",
//   description: "We offer Cloud Migration Services to seamlessly migrate workloads to AWS, Azure, or GCP, ensuring secure, efficient, and optimized deployments.",
// };




const faqs = [
  {
    question: "How to migrate legacy applications to AWS, Azure, or GCP?",
    answer:
      "Migrating legacy applications involves assessing compatibility, selecting the right cloud environment, modernizing components, and using specialized tools provided by AWS, Azure,or GCP. We provide comprehensive strategies to ensure seamless transition, performance optimization, and secure integration.",
  },
  {
    question: "What’s the cloud migration checklist for developers and architects? ",
    answer:
      'Our detailed checklist includes assessing existing infrastructure, defining migration goals, choosing the appropriate cloud strategy (lift-and-shift, replatform, or refactor), ensuring compliance, performing thorough testing, and planning for ongoing management and support. ',
  },
  {
    question: "How do you ensure end-to-end cloud migration with minimal downtime? ",
    answer:
      'We achieve minimal downtime by meticulous pre-migration planning, rigorous testing, phased migration approaches, real-time monitoring, and leveraging automated tools and agile methodologies to swiftly address any potential disruptions during the migration process. ',
  },
  {
    question: "What are the differences in cloud migration strategies for AWS, Azure, and GCP?  ",
    answer:
      'AWS, Azure, and GCP each offer unique strengths; AWS excels in extensive tooling and mature infrastructure, Azure integrates seamlessly with Microsoft services and hybrid cloud scenarios, while GCP is ideal for advanced data analytics, Kubernetes deployments, and AI-driven applications. We help you choose the best strategy tailored to your specific business and technological needs. ',
  },
];

const needsData = [
  {
    heading: "Cloud Migration Services for Enterprise Apps ",
    sections: [
      {
        //badge: "What You Get",
        text: "Flexible, scalable services tailored for enterprise applications, minimizing disruption. ",
      },
    ],
  },
  {
    heading: "AWS Cloud Migration Solutions ",
    sections: [
      {
        //badge: "What You Get",
        text: "Specialized migration solutions optimized for AWS environments. ",
      },
    ],
  },
  {
    heading: "Azure Cloud Migration Services ",
    sections: [
      {
        //badge: "What You Get",
        text: "Dedicated Azure migration experts ensuring seamless transformation. ",
      },
    ],
  },
  {
    heading: "GCP Cloud Migration Experts ",
    sections: [
      {
        //badge: "What You Get",
        text: "Comprehensive migration expertise leveraging Google Cloud’s unique capabilities. ",
      },
    ],
  },
];

const migrationServicesData = [
  {
    icon: CloudIcons.CloudNativeMigration,
    title: "Cloud-Native Application Migration",
    description:
      "Effortlessly migrate your existing applications with our expert-led cloud-native migration strategy, ensuring performance, scalability, and reliability.",
    number: "01",
  },
  {
    icon: CloudIcons.MigrateEnterpriseApps,
    title: "Migrating Enterprise Apps To AWS, Azure, Or GCP",
    description:
      "Transition smoothly with specialized migration strategies tailored for AWS, Azure, or GCP, ensuring optimal performance and security.",
    number: "02",
  },
  {
    icon: CloudIcons.CloudReplatforming,
    title: "Development For Cloud Replatforming",
    description:
      "Adapt your applications efficiently with our precise cloud replatforming approach, enhancing agility, scalability, and future-proofing your technology stack.",
    number: "03",
  },
  {
    icon: CloudIcons.SaaSMigration,
    title: "Cloud Migration For SaaS Transformation",
    description:
      "Accelerate your SaaS journey through strategic cloud migration, optimizing cost efficiency, scalability, and go-to-market speed.",
    number: "04",
  },
  {
    icon: CloudIcons.KubernetesMigration,
    title: "Kubernetes-Based Cloud Migration",
    description:
      "Leverage Kubernetes orchestration for secure, efficient, and scalable migrations, enhancing operational resilience and agility.",
    number: "05",
  },
  {
    icon: CloudIcons.AgileMigration,
    title: "Agile-Based Cloud Migration Execution",
    description:
      "Execute migrations rapidly with agile methodologies, reducing risks, improving transparency, and achieving faster outcomes.",
    number: "06",
  },
];



export default function cloudMigration() {
  const techStackCloudMigrationData = [
    {
      category: "Cloud Platforms",
      items: [
        { name: "", icon: "/images/icons/aws.svg" },
        { name: "Microsoft Azure", icon: "/images/icons/azure.svg" },
        { name: "Google Cloud", icon: "/images/icons/googleCloud.svg" },
      ],
    },
    {
      category: "Infrastructure Automation",
      items: [
        { name: "Terraform", icon: "/images/icons/terraform.svg" },
        { name: "AWS CloudFormation", icon: "/images/icons/awsCloudFoundation.svg" },
        { name: "Azure Resource Manager (ARM)", icon: "/images/icons/azureResource.svg" },
        { name: "Google Cloud Deployment Manager", icon: "/images/icons/googleCloudDev.svg" },
        { name: "Ansible", icon: "/images/icons/ansible.svg" },
      ],
    },
    {
      category: "Containerization & Orchestration",
      items: [
        { name: "Kubernetes", icon: "/images/icons/kubernetes.svg" },
        { name: "Helm", icon: "/images/icons/helm.svg" },
        { name: "Docker", icon: "/images/icons/docker.svg" },
      ],
    },
    {
      category: "CI/CD & DevOps Tools",
      items: [
        { name: "GitLab CI/CD", icon: "/images/icons/gitlab.svg" },
        { name: "Jenkins", icon: "/images/icons/jenkins.svg" },
        { name: "Argo CD", icon: "/images/icons/argo.svg" },
        { name: "GitHub Actions", icon: "/images/icons/githubAction.svg" },
      ],
    },
    {
      category: "Agile Frameworks",
      items: [
        { name: "Scrum", icon: "/images/icons/scrum.svg" },
        { name: "Kanban", icon: "/images/icons/kanban.svg" },
        { name: "DevOps best practices", icon: "/images/icons/devops.svg" },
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
                Cloud Migration Services: <span className="text-[#337BFF]">AWS, Azure, and GCP Solutions</span> for Enterprise Growth
              </>
            }
            description="From enterprise app replatforming to end-to-end cloud migration with minimal downtime, Seasia Infotech promises secure, scalable, and agile solutions for your business. "
            buttonText="Start Cloud Migration"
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
              "Proven Serverless Expertise",
              "Global Enterprise Clients",
              "99.9% Uptime Delivery",
              "Agile & Scalable Solutions",
            ]}
          />
        </div>
      </section>

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
        <Process
          title="Your Cloud Migration Journey with Seasia Infotech"
          steps={migrationServicesData}
        />

        <div className="text-center  mt-10">
          <Link href="/contact" className="btn bg-white  btn-outline">
            Request Migration Plan {" "}
            <span className="text-primary">
              <Icons.BtnArrow />
            </span>
          </Link>
        </div>
      </section>

      <section className="bg-[url('/images/modernization/cloud-migration-solution-bg.svg')] bg-no-repeat  bg-cover bg-fixed py-16">
        <div className="container mx-auto p-3 2xl:p-0">
          <div className={`${style.grid.base}  items-center `}>
            <div className={`${style.grid.span(4)} `}>
              <Icons.CloudMigrationSolutions className={"mb-4"} />
              <h2 className="text-white mb-4">
                Solutions by Cloud Platform
              </h2>
              <Link className="btn btn-lg bg-white  btn-outline text-[#2C2C2C] " href={"/contact"}>
                {" "}
                Discuss Cloud Platforms{" "}
                <Icons.BtnArrowBlue className={"ms-2"} />
              </Link>
            </div>
            <div className={`${style.grid.span(1)} `} />
            <div
              className={`${style.grid.span(
                7
              )} backdrop-blur-lg shadow-2xl bg-[rgba(15,25,51,0.51)] p-0 2xl:p-12`}
            >
              {architectureType.map((item, index) => {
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

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover bg-fixed py-20">
        <ProvenResults
          title="Visual Case Study Wall: Success Across AWS, Azure & GCP"
          linkText="Explore All Case Studies"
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
      </section>


      <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
        <div className="container mx-auto">
          <div
            className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
              }`}
          >
            <div className={`${style.grid.span(5)} text-white self-stretch`}>
              <div className="sticky top-[200px]">
                <h2 >
                  Industry-Specific Cloud Migration Solutions
                </h2>
                <Link
                  className="btn btn-lg bg-white mt-2 btn-outline text-[#2C2C2C] "
                  href={"/industries"}
                >
                  {" "}
                  Explore Industries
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

      <div className={style.spacer.base}></div>

      <AOSWrapper>
        <TechStackSection title='Tools & Platform Highlights' techStackData={techStackCloudMigrationData} />
      </AOSWrapper>

      <section className="cotainer mx-auto ">
        <WhatTheySay />
      </section>

      <section className="container mx-auto ">
        <InsightsResources />
      </section>

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <div className="container mx-auto">
          <h2 className="text-center mb-6">Frequently asked questions</h2>

          <FAQAccordion faqs={faqs} accordionName="my-accordion-3" />
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Contact Experts{" "}
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Build a<span className="text-primary"> Scalable Future </span>in the Cloud
          </h2>
          <p className="mt-5 mb-5 w-full 2xl:w-[60%] mx-auto">
            Cloud Migration Consulting and Development for Enterprise Apps
          </p>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Talk to Cloud Migration Experts Now{" "}
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}


