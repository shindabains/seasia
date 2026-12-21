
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
  imageSrc: "/images/aiInspect-feature.png",
  title1: "Main Features",
  title2: "",

  points: [
    {
      heading: "",
      text: "Validating… If it’s a phone or not."
    },
    {
      heading: "",
      text: "Validating… If it’s a phone is damaged or not."
    },
    {
      heading: "",
      text: "Assessing the damage level"
    },

  ]
};

const techStackData = [

  {
    "category": "",
    "items": [
      { "name": "", "icon": "/images/icons/aws.svg" },
      { "name": "Python", "icon": "/images/icons/python.svg" },
      { "name": "Yolo", "icon": "/images/icons/yolo.svg" },
      { "name": "cannyedge detection", "icon": "" },
      { "name": "Open CV", "icon": "/images/icons/openCv.svg" }
    ]
  },

];


export default function AiInspectX() {
  return (
    <main>
      <CoachBanner
        title="AI-InspectX"
        subTitle="AI/ML Based"
        description={`
    AI-InspectX automates screen damage assessment for mobile insurance companies. It identifies mobile screens in images, detects cracks with over 90% accuracy, and recognizes the make and model of the phone. AI-InspectX integrates advanced ML algorithms and image-processing libraries to enhance operational efficiency.
  `}
        imageName="/images/aiInspect-banner.webp"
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
