import * as style from "../components/primitives/common";
import HeroSection from "../components/HeroSection";
import Feature from "../components/Feature";
import ProjectOverview from "../components/ui/ProjectOverview";
import ProvedChips from "../components/ProvedChips";
import * as AteliersIcons from "./ateliersIcons";
import Bulletsection from "../components/Bulletsection";
import FlexiCard from "../components/FlexiCard";
import * as Icons from "../components/icons";
import { caseStudiesData, healthcareData, chipsData } from "../data/Fanbucs";
import AOSWrapper from "../components/AOSWrapper";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import TechStackSection from "../components/TechStackSection";
import Link from "next/link";
export default function Fanbucs() {
  const techStackNlpConputerVisionData = [
    {
      category: "Front-end",
      items: [{ name: "React.js", icon: "/images/icons/react-native.svg" },
        { name: "TypeScript", icon: "/images/icons/typescript.svg" }
      ],
    },
    {
      category: "Back-end",
      items: [{ name: "Node.js", icon: "/images/icons/nodejs.svg" },
        { name: "Express", icon: "/images/icons/express.svg" }
      ],
    },
    {
      category: "Styling",
      items: [{ name: "Tailwind Css", icon: "/images/icons/tailwindcss.svg" }],
    },
  ];
  return (
    <main>
      <HeroSection
        imageSrc="/images/fanbucsBanner.png"
        title={
         `Creator Monetization Platform Development with a Compliance <span class='text-primary'>-Ready Payment Architecture </span>`}
        paragraph="Seasia Infotech designed and developed a scalable creator economy web platform for a client with a flexible, compliance-ready payment flow that supports multi-currency transactions and uninterrupted creator earnings."
        paragraph1=""
        buttonText="Talk to Our FinTech Engineers"
        buttonLink="/contact"
        paddingY="2xl:py-7 py-16"
        blurEffect=""
      />

      <section className="px-2 xl:px-10">
        <ProjectOverview
          bgImage="/images/portfolio-bg.webp"
          title="Overview"
          paragraphs={[
            "This confidential project is a creator monetization and fan engagement platform built to help creators monetize content and personal brands through subscriptions, tips, and a secure digital wallet while giving fans a direct, rewarding way to support and interact with creators.",
          ]}
          industryLabel="INDUSTRY"
          industryName="FinTech"
          durationLabel="PROJECT DURATION"
          durationValue={`3-4 months`}
          mainImage="/images/fanbucsOverview.png"
        />
      </section>

      <section className="bg-[url('/images/feature-bg.webp')]  ">
        <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
          <h2 className="text-center">Project Scope & Challenges</h2>
          <p className="text-center mt-2">
          During the final phase of creator monetization platform development, the project faced a high-risk blocker: payment gateway rejection due to adult-oriented creator content and strict compliance policies. This required a fast, compliant path forward without disrupting monetization.
          </p>
          <p className="text-center font-bold mt-2">Key challenges included: </p>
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
            <h2 className="text-center text-white">Seasia’s Solution</h2>
            <p className="text-center text-white  sm:mx-auto sm:max-w-[90%]">
              Seasia Infotech engineered a tailored digital platform using
              WordPress as the core CMS, enhanced with custom modules and a
              bespoke theme to support the dynamic nature of Ateliers London’s
              offerings.
            </p>
            <p className="text-center text-white  sm:mx-auto font-bold">
              Key Deliverables Offered:
            </p>
            <div
              className={`${style.grid.base} mt-1 xl:mt-20 legacy items-center justify-center`}
            >
              <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                <FlexiCard
                  title={""}
                  description={
                    <>
                      A modular back-end and flexible payment flow designed to support multiple gateways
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
                     A compliance-ready payment architecture to adapt to evolving policy constraints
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
                    Secure creator onboarding and profile management for streamlined activation 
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
                    Wallet-based monetization with clear transaction logs and user trust controls
                    </>
                  }
                  icon={<AteliersIcons.Legal7 />}
                />
              </div>
              <div className={`${style.grid.span(4)} text-white legacy-item`}>
                <FlexiCard
                  title={""}
                  description={
                    <>
                      A creator-first experience for earnings tracking and withdrawal management
                    </>
                  }
                  icon={<AteliersIcons.Legal8 />}
                />
              </div>
              <div className={`${style.grid.span(4)} text-white legacy-item `}>
                <FlexiCard
                  title={""}
                  description={
                    <>
                     Platform-wide scalability to handle growth in users, content, and transactions 
                    </>
                  }
                  icon={<AteliersIcons.Legal9 />}
                />
              </div>
             
            </div>
          </div>
        </div>
      </section>

      <AOSWrapper>
        <TechStackSection
          title="Tools & Technologies We Leverage"
          techStackData={techStackNlpConputerVisionData}
        />
      </AOSWrapper>
        <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/fanbucsFeatures.png')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
        <div className="container mx-auto">
          <div
            className={`${style.grid.base} ${
              chipsData.length > 3 ? "items-start" : "items-center"
            }`}
          >
            <div className={`${style.grid.span(5)} text-white   self-stretch`}>
              <div className="sticky top-[200px]">
 <h2 className="">Core Features Delivered</h2>
             
              </div>
             
            </div>
            <div className={`${style.grid.span(7)} text-white `}>
              <ProvedChips data={chipsData} />
            </div>
          </div>
        </div>
      </section>

      <section>
        <Bulletsection {...healthcareData} />
      </section>

      <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-3 2xl:px-0">
        <h2 className="sm:text-center sm:max-w-[70%]  sm:mx-auto">
        Launching a Creator  <br/>
          <span className="text-primary">Monetization or Fan Engagement Platform?</span>
        </h2>

        <p className="sm:mt-2 mb-5 w-full sm:text-center sm:max-w-[70%] mx-auto">
       Seasia Infotech helps you build secure, scalable, and compliance-ready platforms, from UI/UX to wallet systems, <br/>subscriptions, and payment gateway integration.
        </p>
        <div className="sm:text-center mt-7">
          <Link href="/contact" className="btn bg-white btn-outline">
         Start Building Today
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
