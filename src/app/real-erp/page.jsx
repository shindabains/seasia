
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
  imageSrc: "/images/realErp-feature.png",
  title1: "Main Features",
  title2: "",

  points: [
    {
      heading: "",
      text: "Property Management"
    },
    {
      heading: "",
      text: "Tenant Management"
    },
    {
      heading: "",
      text: "Vendor Management"
    },
    {
      heading: "",
      text: "Owner Management"
    },
    {
      heading: "",
      text: "Accounting"
    },
    {
      heading: "",
      text: "Stripe Payment Gateway"
    },
    {
      heading: "",
      text: "Reporting"
    },
    {
      heading: "",
      text: "Maintenance"
    },
    {
      heading: "",
      text: "Tenant Background Check"
    },
  ]
};

const techStackData = [

  {
    "category": "",
    "items": [
      { "name": "", "icon": "/images/icons/php.svg" },
      { "name": "MySQL", "icon": "/images/icons/mySql.svg" },
      { "name": "HTML", "icon": "/images/icons/html.svg" },
      { "name": "CSS", "icon": "/images/icons/css.svg" },
    ]
  },

];


export default function RealErp() {
  return (
    <main>
      <CoachBanner
        title="Real ERP"
        subTitle=""
        description={`
    Designed for small, medium and large property management companies, It is a comprehensive business management solution that covers all aspects of residential and commercial rental properties with integrated communication, marketing, accounting, property management tools. It’s intuitive design allows tenants, prospects, landlords, property managers and staff to easily access any necessary information they need in the system. With this, property managers and landlords can manage the day-to-day operations of residential and commercial properties by processing and tracking lease agreements, operational and tenant-related documents, work orders, move-in and move-outs, and property information changes.
  `}
        imageName="/images/realErp-banner.png"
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
