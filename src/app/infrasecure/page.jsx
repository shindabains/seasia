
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
  imageSrc: "/images/viraFeature.png",
  title1: "Main Features",
  title2: "",

  points: [
    {
      heading: "",
      text: "Continuous cloud vulnerability scanning for misconfigurations, excessive permissions, exposed assets, and weak authentication "
    },
    {
      heading: "",
      text: "AI-driven threat detection with real-time risk insights and automated remediation."
    },
    {
      heading: "",
      text: "Built-in compliance for HIPAA, PCI DSS, GDPR, and SOC 2."
    },
    {
      heading: "",
      text: "Scalable, always-on cloud security that is proactive, compliant, and resilient 24/7."
    },

  ]
};

const techStackData = [
  {
    category: "",
    items: [
      { name: "Azure", icon: "/images/icons/azure.svg" },
      { name: "Python", icon: "/images/icons/python.svg" }
    ]
  },
];




export default function Raptorvista() {
  return (
    <main>
      <CoachBanner title="VIRA (Virtual Infra Risk Advisor)" subTitle="Automated Cloud Security Auditing and Compliance Management Platform" description="VIRA (Virtual Infrastructure Risk Advisor) is an automated platform for cloud security auditing and vulnerability assessment across environments like Azure and AWS. It continuously scans for critical risks such as misconfigurations, excessive permissions, exposed assets, and compliance violations empowering organizations to maintain a resilient and compliant cloud posture. Operating as a Cybersecurity Risk Advisor for Infrastructure, VIRA delivers detailed multi-service assessments with visual severity breakdowns, helping teams prioritize and remediate threats efficiently. Its real-time insights support proactive risk management and faster decision-making. Built-in compliance mapping for standards like HIPAA, PCI DSS, and GDPR ensures ongoing governance and audit readiness. With its intelligent automation, VIRA enables security teams and partners supporting them to move from reactive defense to a strategic, preventative approach to cloud security. VIRA offers a robust solution for organizations seeking modern, scalable cloud security posture management ensuring confidence in every cloud environment." imageName="/images/vira-banner.webp" />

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
