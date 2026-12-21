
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
  imageSrc: "/images/bugbot-feature.png",
  title1: "Main Features",
  title2: "",

  points: [
    {
      heading: "",
      text: "RaptorAssist - Generates structured test cases automatically from stories and specifications."
    },
    {
      heading: "",
      text: "Visual Step Creation - Converts screenshots, mockups, and UI assets into actionable steps."
    },
    {
      heading: "",
      text: "Action Extraction from Sessions & Videos - Extracts relevant testing actions from recorded sessions or walkthroughs."
    },
    {
      heading: "",
      text: "One-Click Test Case Export - Download structured test cases quickly in Excel or CSV formats."
    },
    {
      heading: "",
      text: "Synthetic Test Data Generation -  Automatically generates realistic test data to speed testing."
    },
    {
      heading: "",
      text: "Intelligent Bug Tracking - Detects, logs, and prioritizes bugs for faster resolution."
    },
    {
      heading: "",
      text: "Centralized Test Artifact Management - Organizes and shares test assets across teams efficiently."
    },
    {
      heading: "",
      text: "Visual Testing & Validation - Automates UI comparisons to quickly detect visual regressions."
    }
  ]
};

const techStackData = [
  {
    "category": "Tech Stack",
    "items": [
      { "name": "Chrome Extension", "icon": "/images/icons/crome.svg" }
    ]
  },
  {
    "category": "Frontend",
    "items": [
      { "name": "JavaScript", "icon": "/images/icons/javaScript.svg" },
      { "name": "TestNG", "icon": "/images/icons/testng.svg" },
      { "name": "HTML", "icon": "/images/icons/html.svg" },
      { "name": "Django", "icon": "/images/icons/django.svg" }
    ]
  },
  {
    "category": "Backend",
    "items": [
      { "name": "CSS", "icon": "/images/icons/css.svg" },
      { "name": "Python", "icon": "/images/icons/python.svg" }
    ]
  },
  {
    "category": "AI",
    "items": [
      { "name": "Python OpenCV library", "icon": "/images/icons/openCv.svg" },
      { "name": "OpenAI ChatGPT", "icon": "/images/icons/openAi.svg" }
    ]
  },
  {
    "category": "Database",
    "items": [
      { "name": "MySQL", "icon": "/images/icons/mySql.svg" }
    ]
  }
];


export default function BugBot() {
  return (
    <main>
      <CoachBanner title="BugBot" subTitle="AI-Powered Test Automation" description="BugBot is an AI-driven testing suite that streamlines QA workflows. It intelligently generates test cases, performs visual testing, creates synthetic data, tracks bugs, and centralizes test artifacts boosting collaboration, productivity, and software quality. " imageName="/images/bugbot-banner.webp" />

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover">
        <Bulletsection {...healthcareData} />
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
