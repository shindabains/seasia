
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
  imageSrc: "/images/leadsPortal-feature.png",
  title1: "Main Features",
  title2: "",

  points: [
    {
      heading: "",
      text: "Lead Metrics"
    },
    {
      heading: "",
      text: "Al Lead Scoring"
    },
    {
      heading: "",
      text: "Reporting and Analytics"
    },
    {
      heading: "",
      text: "User Management"
    },
    {
      heading: "",
      text: "Lead Categories and History"
    },
    {
      heading: "",
      text: "Security"
    },
  ]
};

const techStackData = [

  {
    "category": "",
    "items": [
      { "name": "React", "icon": "/images/icons/react-native.svg" },
      { "name": "Laravel", "icon": "/images/icons/laravel.svg" },
      { "name": "MySQL", "icon": "/images/icons/mySql.svg" },
    ]
  },

];


export default function LeadsPortal() {
  return (
    <main>
      <CoachBanner
        title="Leads Portal"
        subTitle="AI/ML Based"
        description={`
    The Lead Management Portal, tailored for seasia's affiliated companies is a powerful platform built to provide diverse admin users with extensive load management tools and features. The portal offers a centralized repository for tracking and evaluating load details. Admin users can easily access critical insights, including the total number of customers who have reached out, the status of leads (active dead, awarded), and a breakdown of load categories. This A driven lead scoring mechanism aids admins in quickly identifying potential spam or low quality leads, ensuring that the focus remains on high-value opportunities
  `}
        imageName="/images/leadsPortal-banner.png"
      />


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
