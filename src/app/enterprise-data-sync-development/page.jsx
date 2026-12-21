import InnerBanner from "../components/InnerBanner";
import * as style from "../components/primitives/common";
import HeroSection from "../components/HeroSection";
import Feature from "../components/Feature";
import ProjectOverview from "../components/ui/ProjectOverview";
import ProvedChips from "../components/ProvedChips";
import * as AteliersIcons from "./ateliersIcons";
import Bulletsection from "../components/Bulletsection";
import * as Icons from "../components/icons";
import { caseStudiesData, healthcareData, chipsData } from "../data/Canbrowser";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
import Link from "next/link";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
export default function Canbrowser() {
  const techStackNlpConputerVisionData = [
    {
      category: "Backend",
      items: [{ name: "Java", icon: "/images/icons/java.svg" },
        { name: "Spring Boot", icon: "/images/icons/springboot.svg" },
        { name: "Rest APIs", icon: "/images/icons/restApi.svg" },

      ],
    },
    {
      category: "Integrations",
      items: [{ name: "Jeeves Product Price APIs", icon: "/images/icons/jeevesApi.svg" },
        { name: "Kvaser Resource APIs", icon: "/images/icons/kvaser.svg" },
      ],
    },
    {
      category: "Database",
      items: [{ name: "MySQL", icon: "/images/icons/mySql.svg" }],
    },
    {
      category: "Data Processing",
      items: [
        { name: "JSON/XML parsin", icon: "/images/icons/jsonXml.svg" },
      ],
    },
     {
      category: "Additional",
      items: [
        { name: "Logging frameworks", icon: "/images/icons/loggingFrames.svg" },
        { name: "batching & retry mechanisms", icon: "" },
      ],
    },
  ];
  return (
    <main>
      <HeroSection
        imageSrc="/images/canbrowserBanner.png"
        title={`Transforming Large-Scale Product Data Synchronization for a <span class='text-primary'>Leading Automotive Electronics Provider</span>`}
        paragraph="Canbrowser (CB System) is a mission-critical web application used to synchronize and update extensive product data, pricing, resource files, and version details across multiple enterprise systems. Seasia partnered with the client to redesign, stabilize, and accelerate their multi-system data sync operations, ensuring accuracy, performance, and reliability across millions of records."
        paragraph1=""
        buttonText="Discover Integration Solutions"
        buttonLink="/contact"
        paddingY="2xl:py-7 py-16"
        blurEffect=""
      />

      <section className="px-2 xl:px-10">
        <ProjectOverview
          bgImage="/images/portfolio-bg.webp"
          title="Overview"
          paragraphs={[
            "Canbrowser is a specialized enterprise web application responsible for synchronizing and maintaining product information originating from two external systems—Jeeves (ERP) and Kvaser (resource management). The platform processes massive datasets, ensuring that product prices, web/list price variations, resource files, versions, release notes, descriptions, and inter-product relations are consistently updated.",

            "Because the sync workflows were large, interdependent, and time-intensive, the system required technical enhancements to ensure uninterrupted execution, accurate mapping, and superior error handling. Seasia modernized and optimized these backend modules to achieve stable, precise, and high-performing data synchronization.",
          ]}
          industryLabel="INDUSTRY"
          industryName="Automotive"
          durationLabel="PROJECT DURATION"
          durationValue={`2 Years and Ongoing Support`}
          mainImage="/images/canbrowserOverview.png"
        />
      </section>

      <section className="bg-[url('/images/feature-bg.webp')]  ">
        <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
          <h2 className="text-center">Project Scope & Challenges</h2>
          <p className="text-center mt-2">
            The client faced several technical and operational constraints: 
          </p>
          <Feature
            title="Challenges Encountered"
            linkText=""
            linkHref=""
            caseStudies={caseStudiesData}
          />
        </div>
      </section>

      <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
        <div className="container mx-auto">
          <div
            className={`${style.grid.base} ${
              chipsData.length > 3 ? "items-start" : "items-center"
            }`}
          >
            <div className={`${style.grid.span(5)} text-white   self-stretch`}>
              <div className="sticky top-[200px]">
 <h2 className="">Seasia’s Solution</h2>
              <p className="text-white">
                Seasia re-engineered the backend synchronization framework to deliver stability, performance, and accuracy across both major modules: 
              </p>
              </div>
             
            </div>
            <div className={`${style.grid.span(7)} text-white `}>
              <ProvedChips data={chipsData} />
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

      <section>
        <Bulletsection {...healthcareData} />
      </section>

      <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-3 2xl:px-0">
        <h2 className="sm:text-center sm:max-w-[70%]  sm:mx-auto">
        Unlock High-Performance Enterprise Integrations That <br/>
          <span className="text-primary">Scale with Your Business</span>
        </h2>

        <p className="sm:mt-2 mb-5 w-full sm:text-center sm:max-w-[70%] mx-auto">
        Seasia helps enterprises modernize and optimize their backend ecosystem with scalable, API-driven data sync solutions. Whether you’re integrating ERPs, resource systems, or multi-platform data pipelines, our engineering teams ensure reliability, accuracy, and long-term performance.
        </p>
        <div className="sm:text-center mt-7">
          <Link href="/contact" className="btn bg-white btn-outline">
           Discuss Your Integration Needs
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
