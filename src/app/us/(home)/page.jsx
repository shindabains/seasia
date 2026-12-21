"use client";
import dynamic from "next/dynamic";
import Image from "next/image";

import * as style from "../../components/primitives/common";
import {
  BtnArrow,
  BtnArrowBlueStatic as BtnArrowBlue,
} from "../../components/icons/home";
import {
  OffshoreDElivery,
  HybridModel,
  OnshorePartnership,
  HeartPulse,
  Landmark,
  ShieldCheck,
  BrainCircuit,
  BuiltAround,
  AiOrch,
  NoRamp,
  EnterpriseGover,
  ScaleAs,
  DesignedEnterprise
} from "../usIcons";
import Link from "next/link";
import IndexBanner from "../../components/revampcomp/IndexBanner";
import AiServicesSection from "../../components/revampcomp/index/AiServicesSection";
import EnterpriseWarmupSection from "../../components/revampcomp/index/EnterpriseWarmupSection";
import HomeEnterpriseCtaSection from "../../components/revampcomp/index/HomeEnterpriseCtaSection";
import ProvedChips from "../../components/ProvedChips";
import WhatTheySay from "../../components/WhatTheySay";
import FAQAccordion from "../../components/FAQAccordion";
import { preload } from "react-dom";
import * as Icons from "../../components/icons";
const HomecaseStudiesLazy = dynamic(
  () => import("../../components/Homecasestudies"),
  { ssr: true },
);
const RealStoriesMobileLazy = dynamic(
  () => import("../../components/ui/HomepageStoriesMobile"),
  { ssr: false },
);

const faqs = [
  {
    question: "What does an AI software development company do?",
    answer:
      "An AI software development company helps businesses design, build, deploy, and maintain AI-powered software systems. This can include LLM applications, generative AI tools, RAG pipelines, AI chatbots, predictive analytics platforms, and workflow automation systems.",
  },
  {
    question: "Why do enterprises choose Seasia Infotech?",
    answer:
      "Enterprises choose Seasia for enterprise-grade engineering, flexible delivery models, AI development expertise, cloud modernization capabilities, and strong governance through mature delivery practices.",
  },
  {
    question: "Does Seasia offer generative AI development?",
    answer:
      "Yes. Seasia provides generative AI development, LLM development services, RAG pipeline development, AI chatbot development, AI copilots, and agentic AI systems for enterprise use cases.",
  },
  {
    question: "Is Seasia a custom software development company for enterprises?",
    answer:
      "Yes. Seasia builds custom software, enterprise platforms, mobile apps, APIs, cloud-native systems, and AI-powered applications for businesses across healthcare, fintech, legal, edtech, real estate, manufacturing, and logistics.",
  },
  {
    question: "Can Seasia provide an offshore AI development team?",
    answer:
      "Yes. Seasia offers offshore and hybrid AI development teams for businesses that need cost-efficient, scalable engineering capacity without compromising delivery quality or project visibility.",
  },
  {
    question: "Does Seasia work with regulated industries?",
    answer:
      "Yes. Seasia supports regulated sectors such as healthcare, fintech, legal, and enterprise technology with compliance-first architecture, secure SDLC, encrypted data handling, access control, audit-ready workflows, and responsible AI governance.",
  },
  {
    question: "What makes Seasia different from a typical offshore software development company?",
    answer:
      "Seasia combines offshore engineering efficiency with structured delivery governance, region-friendly collaboration, AI-first technical capabilities, enterprise security standards, and flexible engagement models.",
  },
  {
    question: "Can Seasia modernize existing enterprise software?",
    answer:
      "Yes. Seasia helps businesses modernize legacy systems through cloud migration, API development, microservices, DevSecOps, UI modernization, data engineering, and AI integration.",
  },
];

const chipsData = [
  {
    title: "Healthcare & MedTech",
    description:
      "HIPAA-aware AI apps, clinical workflow automation, benefits management systems, & mental health platforms.",
    chips: [
    ],
  },

  {
    title: "BFSI & Fintech",
    description:
      "Fraud detection AI, loan automation, debt recovery software, payment systems, and risk analytics dashboards.",
    chips: [
    ],
  },

  {
    title: "LegalTech",
    description:
      "AI contract review, legal document management, case research automation, and compliance tools.",
    chips: [
    ],
  },

  {
    title: "EdTech ",
    description:
      "AI-powered LMS platforms, adaptive learning engines, coaching platforms, assessment automation, and student engagement tools.",
    chips: [
    ],
  },
  {
    title: "Real Estate & PropTech ",
    description:
      "AI investment platforms, rental management ERP, property analytics, valuation tools, and transaction workflow automation.",
    chips: [
    ],
  },
  {
    title: "Manufacturing & Logistics ",
    description:
      "Fleet management AI, factory IoT systems, supply chain optimization, predictive maintenance, and operational analytics.",
    chips: [
    ],
  },
];

const complianceCards = [
  {
    icon: <HeartPulse className="" />,
    title: "Healthcare & MedTech Compliance",
    points: [
      "HIPAA-aligned AI and applications",
      "Secure patient data handling",
      "Encrypted storage and transmission",
      "Audit-ready workflows",
    ],
  },
  {
    icon: <Landmark className="" />,
    title: "Fintech & Payment Security",
    points: [
      "PCI DSS-compliant systems",
      "Secure payment integrations",
      "Fraud detection AI",
      "Financial data protection",
    ],
  },
  {
    icon: <ShieldCheck className="" />,
    title: "Enterprise Security Standards",
    points: [
      "Built on SOC 2 Type II & ISO 27001 principles",
      "Secure SDLC and DevSecOps",
      "Role-based access control",
      "Continuous monitoring and logging",
    ],
  },
  {
    icon: <BrainCircuit className="" />,
    title: "Responsible AI & Data Governance",
    points: [
      "GDPR-aligned architecture",
      "Privacy-by-design systems",
      "Explainable AI workflows",
      "Model auditability and control",
    ],
  },
];

const aiPodsCards = [
  {
    icon: <BuiltAround className="" />,
    title: "Built Around The Outcome",
    description:
      "Each AI Pod is structured around a specific business objective, combining solution architects, engineers, AI specialists, QA experts, business analysts, and domain consultants aligned to a common goal.",
  },
  {
    icon: <AiOrch className="" />,
    title: "AI-Orchestrated From Day One",
    description:
      "AI copilots, intelligent QA, release intelligence, workflow automation, and domain-specific delivery patterns are embedded throughout the software development lifecycle to improve quality and accelerate delivery.",
  },
  {
    icon: <NoRamp />,
    title: "No Ramp-Up. Just Momentum.",
    description:
      "Your engagement doesn't begin with team assembly. It begins with execution backed by domain expertise, AI orchestration, and proven delivery governance.",
  },
  {
    icon: <EnterpriseGover />,
    title: "Enterprise Governance Built In",
    description:
      "Architecture reviews, security controls, compliance standards, documentation, and delivery oversight are incorporated from day one, not added later as projects grow in complexity.",
  },
  {
    icon: <ScaleAs />,
    title: "Scale As Priorities Evolve",
    description:
      "Expand across AI, cloud, platform engineering, QA, data, and product functions without rebuilding teams or disrupting delivery momentum.",
  },
  {
    icon: <DesignedEnterprise />,
    title: "Designed For Enterprise Initiatives",
    description:
      "Whether you're building AI products, modernizing legacy systems, automating business processes, or launching digital platforms, AI Pods provide the structure needed to move faster without sacrificing control.",
  },
];

const AiPodsOverviewSection = () => (
  <section
    data-scroll-section
    aria-label="Introducing Seasia AI Pods"
    className="relative overflow-hidden bg-[url('/images/seasiaAiPodsBg.png')] bg-cover bg-no-repeat px-4 py-14 sm:px-0 sm:py-16 lg:py-20"
    style={{
      backgroundImage: "url('/images/seasiaAiPodsBg.png')",
      backgroundSize: "cover",
      backgroundRepeat: "no-repeat",
    }}
  >
    <div className="container mx-auto 2xl:px-0 md:px-12 px-4">
      <div className="mx-auto max-w-[1060px] text-center">
        <h2 className=" !font-bold leading-[1.16] text-[#2f2f2f] ">
          Introducing Seasia AI Pods
        </h2>
        <p className="mt-2 !text-[24px] leading-[1.45] text-[#2c2c2c] ">
          Domain-Expert Teams, AI-Enabled by Design, Governed from Day One.
        </p>
        <p className="mx-auto mt-6 max-w-[840px] text-[13px] leading-[1.75] text-[#1f2933] sm:text-[14px]">
          Seasia AI Pods brings together the right specialists, proven delivery
          frameworks, and AI-powered execution capabilities into a single
          engagement model, helping organizations move from discovery to
          deployment with greater speed and confidence.
        </p>
      </div>

      <div className="mx-auto mt-10 grid grid-cols-1 border-[#d5d8dc] sm:mt-12 md:grid-cols-3">
        {aiPodsCards.map(({ icon, title, description }, index) => (
          <article
            key={title}
            className={[
              "min-h-[210px] px-5 py-7 sm:px-8 sm:py-8 lg:px-10",
              index < 3 && "md:border-b md:border-[#d5d8dc]",
              index % 3 !== 2 && "md:border-r md:border-[#d5d8dc]",
              index >= 3 && index !== aiPodsCards.length - 1 && "border-b border-[#d5d8dc] md:border-b-0",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            <div className="flex items-center text-black" aria-hidden>
              {icon}
            </div>
            <h3 className="mt-4 !text-[24px] !font-bold !leading-normal text-black">
              {title}
            </h3>
            <p className="mt-4 text-[18px] leading-[1.65] text-[#242424]">
              {description}
            </p>
          </article>
        ))}
      </div>
    </div>
  </section>
);
const ComplianceCard = ({ icon, title, points }) => (
  <article className="min-h-[278px] border border-[#d9e0ea] bg-white/20 px-7 py-8 sm:px-8">
    <div className="flex items-center text-black" aria-hidden>
      {icon}
    </div>
    <h3 className="mt-3 !text-[24px] !font-bold leading-snug text-black sm:!text-[24px]">
      {title}
    </h3>
    <ul className="mt-5 space-y-3">
      {points.map((point) => (
        <li key={point} className="flex items-center gap-3 text-black">
          <span
            className="mt-[-1px]  shrink-0 text-[22px] leading-none"
            aria-hidden
          >
            <svg width="19" height="15" viewBox="0 0 19 15" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18.3252 8.07112C18.7157 7.6806 18.7157 7.04743 18.3252 6.65691L11.9612 0.292946C11.5707 -0.0975785 10.9375 -0.0975785 10.547 0.292946C10.1565 0.68347 10.1565 1.31664 10.547 1.70716L16.2038 7.36401L10.547 13.0209C10.1565 13.4114 10.1565 14.0446 10.547 14.4351C10.9375 14.8256 11.5707 14.8256 11.9612 14.4351L18.3252 8.07112ZM0 7.36401V8.36401H17.6181V7.36401V6.36401H0V7.36401Z" fill="black" />
            </svg>

          </span>
          <span className="text-[18px] leading-[1.35] sm:text-[18px]">
            {point}
          </span>
        </li>
      ))}
    </ul>
  </article>
);
const usEnterpriseWarmupContent = {
  ariaLabel: "Flexible engagement models",
  headingLines: ["Flexible Engagement Models"],
  description:
    "One standard of delivery, three ways to engage. Choose the model that fits your organization's needs, budget, and collaboration style.",
  listAriaLabel: "Engagement model options",
  quote: null,
  painPoints: [
    {
      number: "1",
      Icon: OffshoreDElivery,
      title: "Offshore Delivery",
      description:
        "Maximum cost efficiency backed by dedicated U.S. timezone overlap, ensuring responsive communication & continuous development progress.",
      variant: "side",
    },
    {
      number: "2",
      Icon: HybridModel,
      title: "Hybrid Model",
      description:
        "Impeccable project leadership combined with world-class engineering talent. The best balance of local accountability, delivery speed, and cost efficiency.",
      variant: "center",
    },
    {
      number: "3",
      Icon: OnshorePartnership,
      title: "Onshore Partnership",
      description:
        "High-touch collaboration for regulated industries requiring on-site presence, deeper stakeholder involvement, or complex enterprise alignment.",
      variant: "side",
    },
  ],
};

const usIndexBannerContent = {
  srOnlyTitle: "AI-Native Solutions for Businesses Ready to Move Faster",
  cardContent:
    "Built on decades of software engineering experience, our AI-enabled teams bring together strategy, architecture, automation, and governance to accelerate enterprise transformation.",
  headingLines: [
    { text: "AI-Native Solutions", primary: true },
    { text: "for Businesses Ready" },
    { text: "to Move Faster" },
  ],  
  descriptions: [
    "Whether you're automating workflows, deploying intelligent assistants, modernizing legacy systems, or building AI-powered products, we help you get from concept to production with confidence.",
    "No hype. No experiments. Just technology that delivers measurable business outcomes.",
  ],
  descriptionClass: "sm:block hidden",
  ctaText: "Book a Discovery Call",
  ctaHref: "/contact",
};

const usEnterpriseCtaContent = {
  ariaLabel: "Ready to build enterprise AI that actually ships",
  heading: "Ready To Build Enterprise AI That Actually Ships?",
  description:
    "Whether you need a custom AI product, offshore AI development team, cloud modernization partner, or enterprise software development company for the evolving global markets, Seasia can help you move from strategy to production with clarity.",
  backgroundImage: "/revamp/readyTo.webp",
  ctaButtons: [{ label: "Talk to an AI Consultant", href: "/contact" }],
};

export default function NewHomeClient() {
  preload("/revamp/enterpriseBg.webp", {
    as: "image",
    fetchPriority: "high",
  });

  return (
    <div className="">
      <div data-scroll-container className="min-h-screen relative xl:pb-5 ">
        <div
          data-scroll-section
          className="relative h-[60vh]  xl:h-[calc(100vh-88px)] overflow-hidden bg-white"
        >

          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-0 hidden w-[80%] sm:block lg:w-[48%]"
            aria-hidden
          >
            <Image
              src="/images/bg5.webp"
              alt=""
              fill
              priority
              fetchPriority="high"
              sizes="80vw"
              quality={100}
              className="object-cover object-right"
            />
          </div>
          <div
            className="pointer-events-none absolute inset-0 z-0 block sm:hidden"
            aria-hidden
          >
            <Image
              src="/images/bg3.webp"
              alt=""
              fill
              priority
              fetchPriority="high"
              sizes="100vw"
              quality={75}
              className="object-cover object-center"
            />
          </div>
          <div className="relative z-40 flex h-full items-center justify-end sm:py-16 py-8">
            <IndexBanner {...usIndexBannerContent} />
          </div>
        </div>
        <AiPodsOverviewSection />
        <AiServicesSection />
        <section
          data-scroll-section
          aria-label="Enterprise-grade compliance and security"
          className="relative overflow-hidden bg-[url(/images/enterpriseGrade.webp)] bg-cover bg-no-repeat px-4 py-16 sm:px-0 sm:py-20 lg:py-24"
        >
          <div className="container mx-auto 2xl:px-0 md:px-12 px-4">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8 xl:gap-10">
              <div className="lg:col-span-5 xl:col-span-4">
                <h2 className=" !text-[34px] !font-bold leading-[1.14] text-black sm:!text-[42px] lg:!text-[40px] xl:!text-[42px]">
                  Enterprise-Grade<br /> Compliance &<br /> Security, Built Into<br /> Every AI Solution
                </h2>
                <p className="mt-5 max-w-[390px] text-[15px] leading-[1.45] text-black sm:text-base">
                  From healthcare to fintech and legal systems, we offer custom software development services that meet strict regulatory, security, and data protection standards, so your teams can deploy with confidence.
                </p>
              </div>
              <div className="lg:col-span-7 xl:col-span-8">
                <div className="grid gap-4 sm:grid-cols-2 lg:gap-4">
                  {complianceCards.map((card) => (
                    <ComplianceCard key={card.title} {...card} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
        <section
          data-scroll-section
          className="relative z-[1] bg-[url(/revamp/domainBg.webp)] bg-cover bg-no-repeat py-20   before:absolute before:inset-0 before:ml-auto before:w-[50%] before:bg-[rgba(0,0,0,0.51)] before:backdrop-blur-[17.5px] before:content-[''] image-blur hidden lg:block"
        >
          <div className="container mx-auto 2xl:px-0 px-10" id="industries-section">
            <div
              className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                }`}
            >
              <div className={`${style.grid.span(6)} text-white self-stretch `}>
                <div
                  className="sticky-wrapper sticky top-1.5 2xl:pt-30 sm:pt-30"
                  data-scroll
                  data-scroll-sticky
                  data-scroll-target="#industries-section"
                >
                  <h2 className="max-w-[450px] leading-6">
                    Deep Expertise in<br /> the Industries That<br /> Matter Most.
                  </h2>
                  <p className="mt-5 mb-4 max-w-[370px]">
                    We do not build generic technology for everyone. We bring domain-specific experience across six high-growth industries, helping businesses address compliance, workflow complexity, buyer expectations, and integration challenges from the start.
                  </p>

                  <Link href="/industries" className="btn btn-lg bg-white  btn-outline text-[#2C2C2C] mt-6">

                    Explore Industries
                    <Icons.BtnArrowBlue className={"ms-2 [&_path]:fill-[#337BFF]"} />
                  </Link>

                </div>
              </div>

              <div className={`${style.grid.span(6)} text-white`}>
                <ProvedChips data={chipsData} />
              </div>
            </div>
          </div>
        </section>
        <div className="bg-[url(/revamp/enterpriseBg.png)] bg-cover bg-top bg-no-repeat">
          <EnterpriseWarmupSection {...usEnterpriseWarmupContent} />
        </div>
        <section
          data-scroll-section
          className=" bg-no-repeat bg-cover px-4 sm:px-0 py-10 sm:py-20"
        >
          <div className="container mx-auto mb-10 flex justify-between flex-col sm:flex-row gap-4 mt-2 2xl:px-0 md:px-6 px-4">
            <div className="2xl:px-0 ">
              <h3 className="!text-[32px] 2xl:!text-[52px]  sm:max-w-[100%] leading-1.5">
                Proof That Reads in Outcomes, Not Scope.
              </h3>
              <p className="max-w-5xl mt-4">
                Our portfolio is measured by the business impact created: release cycles compressed, risk reduced, workflows automated, and enterprise systems made easier to operate.
              </p>
            </div>
            <Link
              className="btn btn-lg text-base! bg-white  btn-outline text-[#2C2C2C] "
              href={"/case-study"}
            >
              {" "}
              View More
              <BtnArrowBlue className={"ms-3 [&_path]:fill-[#337BFF]"} />
            </Link>
          </div>
          <div className="hidden lg:block 2xl:px-12 md:px-12 px-4">
            <HomecaseStudiesLazy />
          </div>
          <div cla1ssName="w-full lg:hidden">
            <RealStoriesMobileLazy />
          </div>
        </section>
        <section className="cotainer mx-auto ">
          <WhatTheySay />
        </section>
        <HomeEnterpriseCtaSection {...usEnterpriseCtaContent} />
        <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover   py-20 px-3 2xl:px-0">
          <div className="container mx-auto">
            <h2 className="text-center">Frequently asked questions</h2>
            <div className="mt-6">
              <FAQAccordion faqs={faqs} accordionName="my-accordion-3" />
            </div>
          </div>
        </section>
      </div>


    </div>
  );
}

