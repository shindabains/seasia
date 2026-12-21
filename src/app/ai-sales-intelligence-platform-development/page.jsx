import InnerBanner from "../components/InnerBanner";
import * as style from "../components/primitives/common";
import HeroSection from "../components/HeroSection";
import Feature from "../components/Feature";
import ProjectOverview from "../components/ui/ProjectOverview";
import ProvedChips from "../components/ProvedChips";
import * as AteliersIcons from "./ateliersIcons";
import Bulletsection from "../components/Bulletsection";
import FlexiCard from "../components/FlexiCard";
import * as Icons from "../components/icons";
import { caseStudiesData, healthcareData, chipsData } from "../data/Commander";
import AOSWrapper from "../components/AOSWrapper";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import TechStackSection from "../components/TechStackSection";
import Link from "next/link";
export default function Commander() {
  const techStackNlpConputerVisionData = [
    {
      category: "Front-end",
      items: [{ name: "React.js", icon: "/images/icons/react-native.svg" },
      ],
    },
    {
      category: "Back-end",
      items: [{ name: "Node.js", icon: "/images/icons/nodejs.svg" },
      ],
    },
    {
      category: "Integrations",
      items: [{ name: "Gmail", icon: "/images/icons/gmail.svg" },
        { name: "Outlook", icon: "/images/icons/outlook.svg" }
      ],
    },
    {
      category: "Infrastructure",
      items: [{ name: "Cloud-based scalable architecture", icon: "" },
      ],
    },
  ];
  return (
    <main>
      <HeroSection
        imageSrc="/images/commanderBanner.png"
        title={
         `AI-Powered Sales Intelligence Platform Development for <span class='text-primary'>Waste Management & Hauling</span>`}
        paragraph="Our team worked on an AI-powered sales intelligence and AI CRM platform built for waste management, hauling, and transportation businesses. Seasia engineered the platform to help sales teams discover qualified prospects, automate personalized outreach, and close opportunities faster."
        paragraph1=""
        buttonText="Build Your AI Sales System"
        buttonLink="/contact"
        paddingY="2xl:py-7 py-16"
        blurEffect=""
      />

      <section className="px-2 xl:px-10">
        <ProjectOverview
          bgImage="/images/portfolio-bg.webp"
          title="Overview"
          paragraphs={[
            "This powerful platform is designed for sales teams operating in complex, route-driven, and relationship-heavy service businesses where winning deals depends on timing, territory intelligence, and consistent follow-through. The platform modernizes the sales workflow by combining AI-based lead generation, automated outreach, and CRM execution into one unified system. ",
          ]}
          industryLabel="INDUSTRY"
          industryName="Waste Management & Hauling Services "
          durationLabel="PROJECT DURATION"
          durationValue={`10 weeks`}
          mainImage="/images/commanderOverview.png"
        />
      </section>

      <section className="bg-[url('/images/feature-bg.webp')]  ">
        <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
          <h2 className="text-center">Project Scope & Business Challenges</h2>
          <p className="text-center mt-2">
       Waste management sales teams often operate with fragmented tools and heavily manual routines. The aim was to address core issues such as:
          </p>
         
          <Feature
            title="Challenges Encountered"
            linkText=""
            linkHref=""
            caseStudies={caseStudiesData}
          />
        </div>
      </section>

    
       <section className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
        <div className="container mx-auto">
          <div className=" backdrop-blur-lg shadow-2xl bg-black/10 px-3 2xl:p-20">
            <h2 className="text-center text-white">Solution Offered by Seasia</h2>
            <p className="text-center text-white  sm:mx-auto sm:max-w-[90%]">
             Seasia built a scalable, AI-first platform focused on sales velocity, pipeline clarity, and repeatable outreach for waste management and hauling businesses.
            </p>
            <p className="text-center text-white  sm:mx-auto font-bold">
             The solution included:
            </p>
            <div
              className={`${style.grid.base} mt-1 xl:mt-20 legacy items-center justify-center`}
            >
              <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                <FlexiCard
                  title={""}
                  description={
                    <>
                     AI-driven CRM development with industry-specific entities, stages, and workflow
                    </>
                  }
                  icon={<AteliersIcons.Legal5 />}
                />
              </div>

              <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343] `}>
                <FlexiCard
                  title={""}
                  description={
                    <>
                   Predictive opportunity scoring to prioritize high-likelihood deals and next actions
                    </>
                  }
                  icon={<AteliersIcons.Legal6 />}
                />
              </div>

<div
                className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343] `}
              >
                <FlexiCard
                  title={""}
                  description={
                    <>
                 Automated sales outreach platform with CRM-linked email sequences and personalization
                    </>
                  }
                  icon={<AteliersIcons.Legal7 />}
                />
              </div>

              <div
                className={`${style.grid.span(4)} text-white legacy-item`}
              >
                <FlexiCard
                  title={""}
                  description={
                    <>
                   Market intelligence and geo visualization via heatmaps to guide territory strategy
                    </>
                  }
                  icon={<AteliersIcons.Legal8 />}
                />
              </div>
              <div className={`${style.grid.span(4)} text-white legacy-item`}>
                <FlexiCard
                  title={""}
                  description={
                    <>
                      Real-time reporting dashboards for leadership, reps, and operational insights
                    </>
                  }
                  icon={<AteliersIcons.Legal9 />}
                />
              </div>
              <div className={`${style.grid.span(4)} text-white legacy-item `}>
                <FlexiCard
                  title={""}
                  description={
                    <>
                   Seamless integrations with Gmail and Outlook for communication continuity
                    </>
                  }
                  icon={<AteliersIcons.Legal10 />}
                />
              </div>
             
            </div>
          </div>
        </div>
      </section>

      <AOSWrapper>
        <TechStackSection
          title="Our Tech Stack"
          techStackData={techStackNlpConputerVisionData}
        />
      </AOSWrapper>
        <section className="bg-[#1B1B1B] 2xl:bg-[url('/revamp/fanbucsFeatures.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
        <div className="container mx-auto">
          <div
            className={`${style.grid.base} ${
              chipsData.length > 3 ? "items-start" : "items-center"
            }`}
          >
            <div className={`${style.grid.span(5)} text-white   self-stretch`}>
              <div className="sticky top-[200px]">
 <h2 className="">Key Features Delivered </h2>
             
              </div>
             
            </div>
            <div className={`${style.grid.span(7)} text-white `}>
              <ProvedChips data={chipsData} />
            </div>
          </div>
        </div>
      </section>

      

      <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-3 2xl:px-0">
        <h2 className="sm:text-center sm:max-w-[70%]  sm:mx-auto">
       Let’s scope your workflow, data sources, integrations, <br/> and 
          <span className="text-primary"> rollout plan, then ship fast!</span>
        </h2>

        <p className="sm:mt-2 mb-5 w-full sm:text-center sm:max-w-[70%] mx-auto">
      Ready to build an AI-powered CRM for waste management companies or a sales <br/>intelligence platform for hauling and transportation businesses?
        </p>
        <div className="sm:text-center mt-7">
          <Link href="/contact" className="btn bg-white btn-outline">
          Build AI CRM
            <span className="text-primary">
              <Icons.BtnArrow />
            </span>
          </Link>
        </div>
      </section>
     <section className="cotainer mx-auto ">
                <WhatTheySay />
            </section>
            <section className="container mx-auto ">
                <InsightsResources />
            </section>
    </main>
  );
}
