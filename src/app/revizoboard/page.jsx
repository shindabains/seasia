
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
  imageSrc: "/images/revizoboard-feature.png",
  title1: "Main Features",
  title2: "",

  points: [
    {
      heading: "",
      text: "CI/CD"
    },
    {
      heading: "",
      text: "Code Verification"
    },

  ]
};

const techStackData = [

  {
    "category": "",
    "items": [
      { "name": "", "icon": "/images/icons/aws.svg" },
      { "name": "React Js", "icon": "/images/icons/react-native.svg" },
      { "name": "Python", "icon": "/images/icons/python.svg" },
      { "name": "Django", "icon": "/images/icons/django.svg" }
    ]
  },

];


export default function RevizoBoard() {
  return (
    <main>
      <CoachBanner title="RevizoBoard" subTitle="" description="Application developed to overcome the several limitations which were being faced by the dev, qa and business teams. It helps identifying status of different applications in different environments. If the code deployed on the server matches with the code in the Github, it is underlined Green. If the code deployed on the server doesn’t match with code in the Github, it is underlined as Red. It also shows the current code commit number on the application and in the Github" imageName="/images/revizoboard-banner.webp" />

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
