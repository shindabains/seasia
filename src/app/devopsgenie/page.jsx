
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
  imageSrc: "/images/devopsgenie-feature.png",
  title1: "Main Features",
  title2: "",

  points: [
    {
      heading: "",
      text: "Ticketing tool"
    },
    {
      heading: "",
      text: "Customized according to needs"
    },
  ]
};

const techStackData = [

  {
    "category": "Frontend",
    "items": [
      { "name": "", "icon": "/images/icons/aws.svg" },
      { "name": "React.Js", "icon": "/images/icons/react-native.svg" },
      { "name": "Python", "icon": "/images/icons/python.svg" },
      { "name": "Django", "icon": "/images/icons/django.svg" }
    ]
  },

];


export default function Devopsgenie() {
  return (
    <main>
      <CoachBanner title="Devopsgenie" subTitle="" description="DevOpsGenie is a specialized ticketing system that offers distinct sections for DevOps, non-production, and production requests, ensuring organized task management. The tool enhances collaboration and streamlines request handling. A key feature of DevOpsGenie is its approval system for production requests, ensuring tasks are executed only after management's approval." imageName="/images/devopsgenie-banner.webp" />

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
