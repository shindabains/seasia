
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
  imageSrc: "/images/intelliExtract-feature.png",
  title1: "Main Features",
  title2: "",

  points: [
    {
      heading: "",
      text: "Train Al Deep Learning Based Models to Detect, Analyse and Extract Information from the document"
    },
    {
      heading: "",
      text: "Totally Customizable Rules Work Together to Support Various Documents."
    },
    {
      heading: "",
      text: "Run Model Inferences on Real Time to Avoid Fraudulent Transactions"
    },
    {
      heading: "",
      text: "Text identification"
    },
    {
      heading: "",
      text: "Feature extractions"
    },
    {
      heading: "",
      text: "Scalable and Adaptable"
    },
    {
      heading: "",
      text: "Handle Complex Layouts with ease"
    },

  ]
};

const techStackData = [

  {
    "category": "",
    "items": [
      { "name": "OpenAI", "icon": "/images/icons/openAi.svg" },
      { "name": "GPT", "icon": "/images/icons/openAi.svg" },
      { "name": "Python", "icon": "/images/icons/python.svg" },
      { "name": "Django", "icon": "/images/icons/django.svg" },
      { "name": "React JS", "icon": "/images/icons/react-native.svg" }
    ]
  },

];


export default function IntelliExtract() {
  return (
    <main>
      <CoachBanner
        title="IntelliExtract"
        subTitle="AI/ML Based"
        description={`
    Introducing our cutting-edge AI-based document analysis tool, a revolution in information extraction. Leveraging the power of natural language processing and machine learning, this intelligent solution can swiftly scan and analyze vast volumes of documents, extracting valuable information such as key insights and data points. Moreover, it efficiently transforms scattered and unmanageable data from your forms and images into a digital structured format in no time.
  `}
        imageName="/images/intelliExtract-banner.webp"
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
