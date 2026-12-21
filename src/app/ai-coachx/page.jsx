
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
  imageSrc: "/images/aicoachFeatures.png",
  title1: "Seasia’s Retail & E-Commerce Centric Delivery Models for Faster Market Impact",
  title2: "",

  points: [
    {
      heading: "",
      text: "Onshore, Offshore & Hybrid Engagements - Tailored to balance cost efficiency, speed, and proximity.",
    },
    {
      heading: "",
      text: "Dedicated Retail & E-Commerce Squads - Cross-functional teams with deep domain expertise focused solely on your success.",
    },
    {
      heading: "",
      text: "SAM (Seasia Agile Model) - A proven framework to accelerate go-to-market while minimizing risks.",
    },
    {
      heading: "",
      text: "AI Innovation Lab - Driving next-gen personalization, recommendation engines, and predictive analytics for customer-first experiences.",
    },

  ],
};
const techStackData = [

  {
    "category": "",
    "items": [
      { "name": "Open CV", "icon": "/images/icons/openCv.svg" },
      { "name": "Mediapipe", "icon": "/images/icons/mediapipe.svg" },
      { "name": "Python", "icon": "/images/icons/python.svg" },
    ]
  },

];


export default function AiCoachX() {
  return (
    <main>
      <section className="min-h-[calc(100vh-88px)] overflow-hidden relative">
        <CoachBanner title="AI-CoachX" subTitle="AI/ML Based" description="Yoga is a popular practice that promotes physical and mental well-being. In this application with the advancement of AI and ML, there has been an emerging interest in leveraging these tools to enhance yoga practice. This case study explores the application of AI and ML in yoga pose recognition, enabling practitioners to receive realtime feedback and guidance." imageName="/images/ai-coachx-interface.webp" />
      </section>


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
