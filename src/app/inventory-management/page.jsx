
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
  imageSrc: "/images/inventory-feature.png",
  title1: "Main Features",
  title2: "",

  points: [
    {
      heading: "",
      text: "Add Inventory - Maintain a centralized database of all assets, including hardware, software, equipment, and other resources."
    },
    {
      heading: "",
      text: "Asset Tracking - Implement a barcode to track and check the status of casets in real time. This is important for assets that moee between different locations"
    },
    {
      heading: "",
      text: "Asset Maintenance - Schedule and track maintenance and repair activities to ensure that assets remain in good working condition. This can help extend the lifespan of assets and prevent unexpected breakdowns."
    },
  ]
};

const techStackData = [

  {
    "category": "",
    "items": [
      { "name": "Mongo DB", "icon": "/images/icons/mongodb.svg" },
      { "name": "React", "icon": "/images/icons/react-native.svg" },
      { "name": "Dot Net Cons", "icon": "/images/icons/dotNet.svg" },
    ]
  },

];


export default function InventoryManagement() {
  return (
    <main>
      <CoachBanner
        title="Inventory Management"
        subTitle=""
        description={`
    Prodacker inventory Management System is a comprehensive solution that organizations can use to track, monitor, and manage there physical and digital assets throughout their entire lifecycle. This system helps businesses efficiently manage there assets, optimize resource allocation reduce costs and ensure compliance with regulation.
  `}
        imageName="/images/inventory-banner.webp"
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
