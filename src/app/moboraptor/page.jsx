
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
  imageSrc: "/images/moboraptorFeature.png",
  title1: "Main Features",
  title2: "",

  points: [
    {
      heading: "",
      text: "Zero Setup Hassle - No driver initialization or complex emulator setup required.",
    },
    {
      heading: "",
      text: "Reusable Utilities - Pre-built Selenium/Appium utilities for waits, scrolls, and interactions reduce boilerplate code.",
    },
    {
      heading: "",
      text: "Cross-Environment Support - Run tests seamlessly across QA, UAT, Prod, and more.",
    },
    {
      heading: "",
      text: "Multi-Platform & Multi-Device -  Supports Android, iOS, browsers, real devices, emulators, and simulators.",
    },
    {
      heading: "",
      text: "CI/CD Ready - Integrates with Jenkins, AWS CodeBuild, Azure Pipelines for automated delivery.",
    },
    {
      heading: "",
      text: "Flexible Framework -  Supports BDD & non-BDD approaches, API testing, and load testing.",
    },
    {
      heading: "",
      text: "Config-Driven Customization - Property-based externalization makes framework adaptation easy..",
    },
    {
      heading: "",
      text: "Advanced Reporting & Logging - Detailed logs, snapshots, and recordings for enhanced test insights.",
    },
  ],
};

const techStackMoboraptorData = [
  {
    category: "Mobile Automation",
    items: [
      { name: "Appium", icon: "/images/icons/appium.svg" },
      { name: "XCUITest (iOS)", icon: "/images/icons/xctest.svg" },
      { name: "Detox", icon: "/images/icons/detox.svg" },
      { name: "Espresso (Android)", icon: "/images/icons/espresso.svg" }
    ]
  },
  {
    category: "Cross-Platform & Cloud",
    items: [
      { name: "Selenium", icon: "/images/icons/selenium.svg" },
      { name: "BrowserStack", icon: "/images/icons/browserstack.svg" },
      { name: "Sauce Labs", icon: "/images/icons/saucelabs.svg" },
      { name: "AWS Device Farm", icon: "/images/icons/aws-device-farm.svg" }
    ]
  },
  {
    category: "Integrations",
    items: [
      { name: "Jenkins", icon: "/images/icons/jenkins.svg" },
      { name: "GitLab CI", icon: "/images/icons/gitlab.svg" },
      { name: "Jira", icon: "/images/icons/jiraService.svg" },
      { name: "TestRail", icon: "/images/icons/testrail.svg" },
      { name: "Zephyr", icon: "/images/icons/zephyr.svg" }
    ]
  },
  {
    category: "Languages",
    items: [
      { name: "Java", icon: "/images/icons/java.svg" },
      { name: "Python", icon: "/images/icons/python.svg" },
      { name: "JavaScript", icon: "/images/icons/javaScript.svg" },
      { name: "C#", icon: "/images/icons/cHash.svg" },
      { name: "Kotlin", icon: "/images/icons/kotlin.svg" },
      { name: "Swift", icon: "/images/icons/swift.svg" }
    ]
  },
  {
    category: "Utilities",
    items: [
      { name: "Selenium", icon: "/images/icons/selenium.svg" },
      { name: "Postman", icon: "/images/icons/postman.svg" },
      { name: "TestRail", icon: "/images/icons/testrail.svg" }
    ]
  }
];



export default function Moboraptor() {
  return (
    <main>
      <CoachBanner title="MoboRaptor" subTitle="Powerful Hybrid Automation for Mobile and Web Testing" description="Mobo-Raptor is a next-generation hybrid automation framework that streamlines mobile and web testing. It enables fast, scalable, and flexible test automation across Android, iOS, browsers, real devices, and emulators. With zero setup, rich reporting, CI/CD support, and easy third-party integrations, it empowers QA teams to deliver faster, smarter, and more reliable releases." imageName="/images/moboraptor-banner2.webp" />

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover">
        <Bulletsection {...healthcareData} />;
      </section>

      <AOSWrapper>
        <TechStackSection title="Technology Stack" techStackData={techStackMoboraptorData} />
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
