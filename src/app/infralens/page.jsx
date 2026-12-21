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
  imageSrc: "/images/infralens-feature.png",
  title1: "Main Features",
  title2: "",

  points: [
    {
      heading: "",
      text: "Centralized Azure Management",
    },
    {
      heading: "",
      text: "Real-Time Monitoring & Insights",
    },
    {
      heading: "",
      text: "Smart Billing & Cost Optimization",
    },
    {
      heading: "",
      text: "Advanced Alerts & Notifications",  
    }, 
    {
      heading: "",
      text: "Full Resource Visibility",
    },
    {
      heading: "",
      text: "User-Friendly & Intuitive Interface",  
    }, 
  ],
};

const techStackData = [
  {
    category: "",
    items: [
      { name: "", icon: "/images/icons/aws.svg" },
      { name: "React Js", icon: "/images/icons/react-native.svg" },
      { name: "Python", icon: "/images/icons/python.svg" },
      { name: "Django", icon: "/images/icons/django.svg" },
    ],
  },
];

export default function InfraLens() {
  return (
    <main>
      <CoachBanner
        title="InfraLens"
        subTitle=""
        description={`
          InfraLens is a comprehensive platform designed to provide a unified view of your entire Azure infrastructure. With InfraLens, managing Azure resources becomes effortless through a centralized dashboard that displays critical information about your services, including App Services, Virtual Machines, Storage Accounts, and more. The platform enables users to track resource usage, optimize costs, and gain valuable insights, all in one place.`}
        imageName="/images/infralens-banner.webp"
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
