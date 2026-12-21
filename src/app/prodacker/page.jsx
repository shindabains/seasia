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
  imageSrc: "/images/prodacker-features.png",
  title1: "Main Features",
  title2: "",

  points: [
    {
      heading: "Productivity Tracking",
      text: "Monitor team productivity with Prodacker’s AI-driven productivity tracker. Detect unethical activities via screenshot analysis and receive notifications to ensure team efficiency.",
    },
    {
      heading: "Project Management Tools",
      text: "Manage sprints, assign resources, and organize tasks to keep projects on track and streamline workflows.",
    },
    {
      heading: "Virtual Office Management",
      text: "Easily manage remote teams, keeping everyone connected and productive in a virtual workspace.",
    },
    {
      heading: "Lead Portal",
      text: "A dedicated portal for lead nurturing and management to streamline sales and client engagement.",
    },
    {
      heading: "HR Management",
      text: "Simplifies HR tasks with automated attendance and leave tracking, social walls, and more, making employee administration easier.",
    },
    {
      heading: "Asset Management",
      text: "Track and manage office assets efficiently, ensuring accountability and optimal usage of resources.",
    },
    {
      heading: "Ticket System with Helpdesk",
      text: "Resolve IT and administrative issues with a complete ticketing system, ensuring uninterrupted workflow.",
    },
  ],
};

const techStackData = [
  {
    category: "",
    items: [
      { name: "React", icon: "/images/icons/react-native.svg" },
      { name: "React UI", icon: "/images/icons/react-native.svg" },
      { name: "React Material UI", icon: "/images/icons/materialUi.svg" },
      { name: "Formik", icon: "/images/icons/formik.svg" },
      { name: "Styled Component", icon: "/images/icons/styledComponents.svg" },
      { name: "Figma", icon: "/images/icons/figma.svg" },
    ],
  },
];

export default function Prodacker() {
  return (
    <main>
      <CoachBanner
        title="Prodacker"
        subTitle="AI/ML Based"
        description="Prodacker is an all-in-one workplace productivity and resource planning platform developed by Seasia. This robust solution is designed to address every key aspect of office workflow, from seamless onboarding to efficient project management.
        Prodacker leverages the Seasia Agile Model (SAM) for project workflows, PRISM for client engagement and inventory management, and an interactive Help Desk. It integrates HR functionalities, such as attendance and leave management, appraisals, and a unique Brownie point system to support employee development.
        Prodacker simplifies complex workflows, optimizes team productivity, and enhances organizational efficiency."
        imageName="/images/prodacker-banner.webp"
      />

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover">
        <Bulletsection {...healthcareData} />
      </section>

      <AOSWrapper>
        <TechStackSection
          title="Technology Stack"
          techStackData={techStackData}
        />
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
