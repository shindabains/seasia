"use client";

import { useRef, useState } from "react";


const INITIAL_COUNT = 6;

function textWithEmphasis(parts) {
  return parts.map((part, index) =>
    typeof part === "string" ? (
      part
    ) : (
      <strong key={index} className="font-semibold text-[#1A1A1A]">
        {part.strong}
      </strong>
    )
  );
}

const services = [
  {
    title: "Salesforce Consulting & Strategy",
    description: textWithEmphasis([
      "We audit existing orgs, untangle technical debt, and map multi-cloud architectures to clear revenue goals. Our architects align license tiers and release roadmaps before writing a single line of code.",
    ]),
    icon: "/images/salesforce/salesforce-icon1.svg",
  },
  {
    title: "Salesforce Implementation",
    description: textWithEmphasis([
      "Our structured Salesforce implementation services",
      "cover greenfield deployments, phased global rollouts, and custom object modeling. We configure clean user workflows that drive immediate team adoption without halting daily operations.",
    ]),
    icon: "/images/salesforce/salesforce-icon2.svg",
  },
  {
    title: "Salesforce Customization & Development",
    description: textWithEmphasis([
      "When standard declarative tools fall short, our Salesforce customization services",
      " bridge the gap. We write modular Apex triggers, build custom business logic, and refactor legacy Visualforce pages into fast, modern interfaces.",
    ]),
    icon: "/images/salesforce/salesforce-icon3.svg",
  },
  {
    title: "Salesforce Integration Services",
    description: textWithEmphasis([
      "Disconnected software creates costly data silos across your organization. Our Salesforce integration services",
      " connect your CRM bi-directionally with SAP, NetSuite, Microsoft Dynamics, and proprietary legacy databases using secure REST and SOAP APIs.",
    ]),
    icon: "/images/salesforce/salesforce-icon4.svg",
  },
  {
    title: "Salesforce Data Migration",
    description: textWithEmphasis([
      "Moving years of customer history carries high operational risk if handled carelessly. Our Salesforce data migration services",
      " handle complex schema mapping, automated deduplication, and zero-loss ETL cutovers.",
    ]),
    icon: "/images/salesforce/salesforce-icon5.svg",
  },
  {
    title: "Salesforce Administration",
    description: textWithEmphasis([
      "We manage day-to-day org health, including role hierarchies, permission sets, security audits, and automated Flow orchestration. Your internal teams stay focused on sales and support while we keep backend governance tight.",
    ]),
    icon: "/images/salesforce/salesforce-icon6.svg",
  },
  {
    title: "Salesforce Managed Services & Support",
    description: textWithEmphasis([
      "Our SLA-backed Salesforce managed services",
      " provide 24/7 monitoring, proactive release updates, and continuous feature enhancements. We keep your environment stable through every seasonal Salesforce update.",
    ]),
    icon: "/images/salesforce/salesforce-icon7.svg",
  },
  {
    title: "Salesforce Lightning Development",
    description: textWithEmphasis([
      "We migrate outdated Classic environments to modern Lightning Experience interfaces. Our engineers build reusable, high-speed Lightning Web Components (LWC) tailored to how your reps actually work.",
    ]),
    icon: "/images/salesforce/salesforce-icon8.svg",
  },
  {
    title: "Salesforce AppExchange App Development",
    description: textWithEmphasis([
      "For ISVs and software vendors, we handle full-cycle AppExchange product engineering. We manage managed-package architecture, security review compliance, and ongoing version upgrades.",
    ]),
    icon: "/images/salesforce/salesforce-icon9.svg",
  },
  {
    title: "Salesforce MuleSoft Integration",
    description: textWithEmphasis([
      "Enterprise ecosystems demand reliable API-led connectivity across dozens of endpoints. We architect MuleSoft Anypoint pipelines that synchronize customer, order, and inventory records in real time.",
    ]),
    icon: "/images/salesforce/salesforce-icon10.svg",
  },
  {
    title: "Salesforce Agentforce & AI Implementation",
    description: textWithEmphasis([
      "We deploy autonomous AI agents and configure Einstein Copilot grounded in your private enterprise data. Our Retrieval-Augmented Generation (RAG) pipelines ensure AI agents resolve cases and qualify leads without hallucinating.",
    ]),
    icon: "/images/salesforce/salesforce-icon11.svg",
  },
  {
    title: "Dedicated Salesforce Developers",
    description: textWithEmphasis([
      "Scale your internal engineering capacity without six-month recruiting delays. You can hire Salesforce developers, certified solution architects, and LWC specialists directly embedded into your sprint cycles.",
    ]),
    icon: "/images/salesforce/salesforce-icon12.svg",
  },
  {
    title: "Salesforce Mobile App Development",
    description: textWithEmphasis([
      "Field teams and traveling executives need fast access to customer records anywhere. We build custom apps using the Salesforce Mobile SDK with offline-first data syncing and tailored branding.",
    ]),
    icon: "/images/salesforce/salesforce-icon13.svg",
  },
  {
    title: "Salesforce Marketing Automation",
    description: textWithEmphasis([
      "We wire behavioral triggers, lead-scoring models, and multi-channel customer journeys directly into your CRM pipeline. Marketing and sales teams work from shared, real-time engagement signals.",
    ]),
    icon: "/images/salesforce/salesforce-icon14.svg",
  },
];

export default function ServiceCategories() {
  const [showAll, setShowAll] = useState(false);
  const sectionRef = useRef(null);
  const visible = showAll ? services : services.slice(0, INITIAL_COUNT);

  const toggle = () => {
    setShowAll((open) => {
      if (open) {
        requestAnimationFrame(() => {
          sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
      return !open;
    });
  };

  return (
    <section ref={sectionRef} className="scroll-mt-24 bg-[url('/images/feature-bg.webp')] bg-cover">
      <style>{`
        .sf-services > article {
          border-bottom: 1px solid #e6e6e6;
        }
        .sf-services > article:last-child {
          border-bottom: 0;
        }
        @media (min-width: 768px) {
          .sf-services > article {
            border-right: 1px solid #e6e6e6;
            border-bottom: 1px solid #e6e6e6;
          }
          .sf-services > article:nth-child(2n) {
            border-right: 0;
          }
          .sf-services > article:nth-last-child(-n + 2) {
            border-bottom: 0;
          }
        }
        @media (min-width: 1024px) {
          .sf-services > article:nth-child(2n) {
            border-right: 1px solid #e6e6e6;
          }
          .sf-services > article:nth-child(3n) {
            border-right: 0;
          }
          .sf-services > article:nth-last-child(-n + 2) {
            border-bottom: 1px solid #e6e6e6;
          }
          .sf-services[data-count="6"] > article:nth-last-child(-n + 3) {
            border-bottom: 0;
          }
          .sf-services[data-count="14"] > article:nth-last-child(-n + 2) {
            border-bottom: 0;
          }
          .sf-services > article:last-child {
            border-right: 0;
          }
        }
      `}</style>
      <div className="px-4 py-16 lg:px-8 lg:py-20">
        <div className="container mx-auto bg-white px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
          <h2 className="text-center">Key Service Categories Across the Salesforce Lifecycle</h2>
          <p className="mx-auto mt-4 max-w-4xl text-center text-[#5F5F5F]">
            Covering the complete Salesforce lifecycle requires more than surface-level configuration. Our Salesforce consulting and engineering teams build, integrate, and manage scalable multi-cloud environments built for long-term performance.
          </p>
          <div className="sf-services mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3" data-count={visible.length}>
            {visible.map((service) => (
              <article key={service.title} className="px-5 py-8 sm:px-6">
                <img src={service.icon} alt="" width={52} height={52} className="mb-4 h-[52px] w-[52px]" />
                <h3 className="!text-[18px] !font-[700] !leading-snug xl:!text-[20px]">{service.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#5A5A5A] sm:text-[16px]">{service.description}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 flex justify-center">
            <button type="button" className="btn btn-primary" aria-expanded={showAll} onClick={toggle}>
              {showAll ? "View less" : "View all"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
