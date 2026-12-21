"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import { preload } from "react-dom";
import * as style from "./components/primitives/common";
import * as styleHome from "./components/primitives/home";
import {
  BtnArrow,
  BtnArrowBlueStatic as BtnArrowBlue,
  Hybrid,
  Nearshore,
  Onshore,
} from "./components/icons/home";
import Link from "next/link";
import IndexBanner from "./components/revampcomp/IndexBanner";
import HomePortfolioSection from "./components/HomePortfolioSection";
import AIQuestionnaire from "@/components/AIQuestionnaire";

const EnterpriseWarmupSectionLazy = dynamic(
  () => import("./components/revampcomp/index/EnterpriseWarmupSection"),
  { ssr: false }
);
const SeasiaAIPodsSectionLazy = dynamic(
  () => import("./components/revampcomp/index/SeasiaAIPodsSection"),
  { ssr: false }
);
const ReleaseGovernanceSectionLazy = dynamic(
  () => import("./components/revampcomp/index/ReleaseGovernanceSection"),
  { ssr: false }
);
const HomeEnterpriseCtaSectionLazy = dynamic(
  () => import("./components/revampcomp/index/HomeEnterpriseCtaSection"),
  { ssr: false }
);
const HumanAiIntentSectionLazy = dynamic(
  () => import("./components/revampcomp/index/HumanAiIntentSection"),
  { ssr: false }
);
const AiDeliveryToolchainSectionLazy = dynamic(
  () => import("./components/revampcomp/index/AiDeliveryToolchainSection"),
  { ssr: false }
);
const ProvedChipsLazy = dynamic(
  () => import("./components/ProvedChips"),
  { ssr: false }
);

const DeliveryOptionsLazy = dynamic(
  () => import("./components/DeliveryOptions"),
  { ssr: true },
);
const InsightsResourcesLazy = dynamic(
  () => import("./components/InsightsResources"),
  { ssr: false },
);

const ProvedchipsmobileLazy = dynamic(
  () => import("./components/Provedchipsmobile"),
  { ssr: false },
);

const ServicesLazy = dynamic(() => import("./components/revampcomp/index/Services"), {
  ssr: true,
});

const GlobalTrustLazy = dynamic(() => import("./components/revampcomp/index/TrustedLogoRow"), {
  ssr: false,
});

const caseStudiesData = [
  {
    icon: <Onshore />,
    title: "AI Pod Engagement ",
    description: (
      <>
        Pre-structured, domain-specialized teams with AI tooling included, outcome milestones defined, and governance   active <br /> from day one.
        <br />
        <br />
        <span className="font-bold">Best fit for:</span>
      </>
    ),
    points: [
      "Product builds",
      "AI deployments",
      "Workflow modernization",
      "Faster mid-market cycles"
    ],
  },
  {
    icon: <Nearshore />,
    title: "Transformation Partnership",
    description: (
      <>
        A fully managed engineering partnership integrated into your roadmap, with SAM governing delivery, reporting, quality, and risk across long-term programs.
        <br />
        <br />
        <span className="font-bold">Best fit for:</span>
      </>
    ),
    points: [
      "Enterprise-scale modernization",
      "Compliance-heavy environments",
      "Multi-phase product roadmaps",
    ],
  },
  {
    icon: <Hybrid />,
    title: "Intelligence-as-a-Service",
    description: (
      <>
        Continuous AI engineering support for delivery optimization, model management, release intelligence, and workflow automation without full engagement overhead.
        <br />
        <br />
        <span className="font-bold">Best fit for:</span>
      </>
    ),
    points: [
      "Existing teams that need AI augmentation ",
      "Adaptive delivery intelligence",
      "0ngoing modernization support",
    ],
  },
];
const chipsData = [
  {
    title: "HealthTech",
    description:
      "Our HealthTech Pod supports patient-facing apps, EHR integrations, HIPAA-aligned infrastructure, AI diagnostics support, and digital health platforms. ",
    chips: [
    ],
  },

  {
    title: "LegalTech",
    description:
      "Our LegalTech Pod supports document intelligence, contract analysis, compliance automation, AI-assisted legal research, and secure workflow systems. ",
    chips: [
    ],
  },

  {
    title: "FinTech & BFSI",
    description:
      "Our FinTech roadmap supports fraud detection, payment infrastructure, regulatory reporting, AI-led risk intelligence, and secure financial platforms.",
    chips: [
    ],
  },

  {
    title: "EdTech ",
    description:
      "Our EdTech roadmap supports LMS platforms, AI tutoring, adaptive assessments, learning analytics, and personalized learning systems",
    chips: [
    ],
  },

  {
    title: "Logistics & Mobility",
    description:
      "Build connected platforms for fleet management, route intelligence, EV operations, supply chain visibility, and field workflow automation.",
    chips: [

    ],
  },

  {
    title: "Retail & Commerce",
    description:
      "Modernize customer experiences with AI-powered personalization, inventory intelligence, marketplace platforms, and omnichannel systems.",
    chips: [
    ],
  },

  {
    title: "Real Estate & PropTech",
    description:
      "Create digital platforms for property search, workflow automation, GIS mapping, valuation intelligence, and AI-assisted customer journeys. ",
    chips: [
    ],
  },

  {
    title: "Public Sector & GovTech",
    description:
      "Engineer secure, accessible, and compliance-conscious platforms for public services, citizen engagement, and operational modernization.",
    chips: [

    ],
  },
];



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
          className="home-hero relative min-h-[760px] overflow-hidden bg-white sm:min-h-[60vh] xl:min-h-[calc(100vh-88px)]"
        >
          
          <div className="pointer-events-none absolute bottom-0 right-0 top-0 z-0 hidden items-center sm:flex">
            <Image
              src="/images/homebanner-face.webp"
              alt="Abstract human profile with an AI neural network"
              width={764}
              height={1027}
              priority
              fetchPriority="high"
              quality={100}
              className="h-auto w-auto max-h-full"
            />
          </div>
          <div
            className="pointer-events-none absolute inset-0 z-0 block sm:hidden"
          >
            <Image
              src="/images/bg3.webp"
              alt="Abstract human profile with an AI neural network"
              width={750}
              height={1024}
              priority
              fetchPriority="high"
              sizes="100vw"
              quality={75}
              className="object-cover object-center"
            />
          </div>
          <div className="relative z-40 flex h-full items-center justify-end sm:py-16 py-8 ">
            <IndexBanner showPartners />
          </div>
        </div>
        {/* <HomeStatsSection /> */}
        <div className="bg-[url(/revamp/enterpriseBg.webp)] bg-cover bg-center bg-no-repeat ">
          <section data-scroll-section className="py-10 sm:py-10 pb-4">
            <div className="container mx-auto mt-4">
              <GlobalTrustLazy />
            </div>
          </section>
          <AIQuestionnaire />
          <EnterpriseWarmupSectionLazy />
        </div>

        <ReleaseGovernanceSectionLazy />
        <SeasiaAIPodsSectionLazy />
        <HumanAiIntentSectionLazy />


        <section
          data-scroll-section
          className={`${styleHome.services.base} 2xl:px-12 md:px-12 px-4`}
        >
          <ServicesLazy />
        </section>

        <section
          data-scroll-section
          className="bg-white lg:bg-no-repeat lg:bg-cover lg:bg-fixed 2xl:px-12 md:px-12 px-4 py-10 lg:py-20"
        >
          <div className="container mx-auto">
            <div className="flex items-start justify-between md:flex-nowrap flex-wrap gap-4 px-4 lg:px-0">
              <div>

                <h2 className="text-center sm:text-left text-[24px] font-bold leading-[1.2] tracking-tight text-[#141414] sm:text-[34px] lg:text-[38px] xl:text-[40px]">
                  Three Ways to Engage Seasia. <br className="hidden sm:block" />
                  One Standard of Delivery.
                </h2>

              </div>



            </div>
          </div>

          <DeliveryOptionsLazy
            title=""
            linkText=""
            linkHref=""
            caseStudies={caseStudiesData}
          />
          <div className="text-center mx-auto mt-16">
            <h5 className="mb-3 text-2xl !font-semibold">Need something more specific? We build around your roadmap
            </h5>
            <p className="mb-6 text-base max-w-4xl mx-auto">
            Whether you need an AI Pod, a managed transformation team, or a custom software development engagement, Seasia can structure the right model around your goals, timelines, and technical environment.
            </p>

            <Link
              className="btn btn-lg text-base! rounded-full  btn-outline text-[#2C2C2C] "
              href={"/contact"}
            >
              {" "}
              Discuss Your Requirement
              <span aria-hidden="true">
                <BtnArrowBlue className={"ms-3 [&_path]:fill-[#337BFF]"} />
              </span>
            </Link>
          </div>
        </section>

        <HomePortfolioSection heading="Proof That Reads in Outcomes, Not Scope." />

        {/* Industries Section    */}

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
                    Domain <br /> Dept for Industries <br />Where Precision <br />Matters.
                  </h2>
                  <p className="mt-5 mb-4 max-w-[370px]">
                    Seasia&apos;s engineering depth spans multiple sectors, with AI Pod readiness prioritized across HealthTech, LegalTech, FinTech, and EdTech.
                  </p>

                   <Link href="/industries" className="btn btn-lg bg-white  btn-outline text-[#2C2C2C] mt-6">

                    Explore Industries
                   <span aria-hidden="true">
                     <BtnArrowBlue className={"ms-2 [&_path]:fill-[#337BFF]"} />
                   </span>
                  </Link>
                  
                                    
                </div>
              </div>

              <div className={`${style.grid.span(6)} text-white`}>
                <ProvedChipsLazy data={chipsData} />
              </div>
            </div>
          </div>
        </section>
        {/* End Industries Section  */}
        <section
          data-scroll-section
          className="bg-[#1B1B1B] bg-no-repeat px-8 py-24  2xl:py-30 block lg:hidden  "
        >
          <div className="container mx-auto" id="industries-section">
            <div
              className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                }`}
            >
              <div className={`${style.grid.span(6)} text-white self-stretch`}>
                <div
                  className="sticky-wrapper "
                  data-scroll
                  data-scroll-sticky
                  data-scroll-target="#industries-section"
                >

                  <h3 className="!text-[26px] font-bold leading-[1.2] tracking-tight text-white sm:!text-[34px] lg:!text-[38px] xl:!text-[40px]">
                    Domain Depth for Industries Where Precision Matters.
                  </h3>
                  <p className="mt-5 mb-4 max-w-[350px]">
                    Seasia engineering depth spans multiple sectors, with AI Pod readiness prioritized across HealthTech, LegalTech, FinTech, and EdTech.
                  </p>
                   <Link href="/industries" className="btn btn-lg bg-white  btn-outline text-[#2C2C2C] mt-6">

                    Explore Industries
                   <span aria-hidden="true">
                     <BtnArrowBlue className={"ms-2 [&_path]:fill-[#337BFF]"} />
                   </span>
                  </Link>
                </div>
              </div>

              <div className={`${style.grid.span(6)} text-white`}>
                <ProvedchipsmobileLazy data={chipsData} />
              </div>
            </div>
          </div>
        </section>
        {/* End Industries Section  */}

        <AiDeliveryToolchainSectionLazy />

        <HomeEnterpriseCtaSectionLazy />
        <section
          data-scroll-section
          className="bg-[#F9F9F9]  container mx-auto "
        >
          <InsightsResourcesLazy />
        </section>


      </div>
    </div>
  );
}
