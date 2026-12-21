
import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import Link from "next/link";
import CoachBanner from "../components/CoachBanner";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import Bulletsection from "../components/Bulletsection";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";

const healthcareData = {
  imageSrc: "/images/raptorFeature.png",
  title1: "Main Features",
  title2: "",

  points: [
    {
      heading: "",
      text: "Zero Driver Initialization & Boilerplate-Free – Create tests faster with no manual driver setup or repetitive code."
    },
    {
      heading: "",
      text: "Fully Externalized Configuration – Manage all settings externally for flexibility and easier maintenance."
    },
    {
      heading: "",
      text: "Dual Testing Support (BDD & Non-BDD) – Support both UI and API testing with Behavior-Driven or traditional approaches."
    },
    {
      heading: "",
      text: "AWS DB Testing Integration – Validate end-to-end workflows with AWS-hosted database support."
    },
    {
      heading: "",
      text: "Multi-Environment & Cross-Platform Support – Run tests smoothly across QA, AUTO, UAT, and PROD environments."
    },
    {
      heading: "",
      text: "Comprehensive Utility Suite – Handle files, Excel, PDF, CSV, images, and emails with built-in utilities."
    },
    {
      heading: "",
      text: "Advanced Logging & Visual Reporting – Get detailed debug logs and snapshot-based reports for easy analysis."
    },
    {
      heading: "",
      text: "Extensible & Customizable Framework – Adapt and scale the framework to meet team-specific requirements."
    }
  ]
};

const techStackData = [
  {
    category: "Programming Language",
    items: [
      { name: "Java", icon: "/images/icons/java.svg" }
    ]
  },
  {
    category: "Programming Framework",
    items: [
      { name: "Selenium", icon: "/images/icons/selenium.svg" },
      { name: "TestNG", icon: "/images/icons/testng.svg" },
      { name: "Cucumber (BDD)", icon: "/images/icons/cucumber.svg" }
    ]
  },
  {
    category: "Build & CI/CD Tools",
    items: [
      { name: "", icon: "/images/icons/maven.svg" },
      { name: "Jenkins", icon: "/images/icons/jenkins.svg" },
      { name: "", icon: "/images/icons/aws.svg" },
      { name: "CodeBuild", icon: "/images/icons/codeBuild.svg" }
    ]
  },
  {
    category: "Cloud & Containerization",
    items: [
      { name: "Docker", icon: "/images/icons/docker.svg" },
      { name: "", icon: "/images/icons/aws.svg" }
    ]
  },
  {
    category: "Integrations",
    items: [
      { name: "BrowserStack", icon: "/images/icons/browserstack.svg" },
      { name: "SauceLabs", icon: "/images/icons/saucelabs.svg" },
      { name: "TestRail", icon: "/images/icons/testrail.svg" },
      { name: "JIRA", icon: "/images/icons/jiraService.svg" },
      { name: "QuartzDesk", icon: "" }
    ]
  },
  {
    category: "Database Support",
    items: [
      { name: "", icon: "/images/icons/aws.svg" }
    ]
  }
];




export default function Raptorvista() {
  return (
    <main>

      <CoachBanner title="RaptorVista" subTitle="The Future of Test Automation" description="RaptorVista is Seasia’s flagship AI-driven test automation framework, designed to eliminate repetitive configurations and maximize testing efficiency. Built to rule the automation market, it streamlines the entire QA process from setup to execution by integrating Modular, Keyword, Data, and Behavior-Driven frameworks into one powerful solution. With advanced reporting, seamless CI/CD integration, and multi-environment flexibility, RaptorVista delivers a truly unified automation experience for enterprise" imageName="/images/raptorvista-banner.png" />


      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover">
        <Bulletsection {...healthcareData} />;
      </section>

      <AOSWrapper>
        <TechStackSection title="Technology Stack" techStackData={techStackData} />
      </AOSWrapper>

      <section className="cotainer mx-auto ">
        <WhatTheySay />
      </section>

      <section className="container mx-auto ">
        <InsightsResources />
      </section>

    </main>
  );
}
