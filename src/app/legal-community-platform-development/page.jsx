import * as style from "../components/primitives/common";
import HeroSection from "../components/HeroSection";
import Feature from "../components/Feature";
import ProjectOverview from "../components/ui/ProjectOverview";
import ProvedChips from "../components/ProvedChips";
import * as Icons from "../components/icons";
import { caseStudiesData, chipsData } from "../data/servist";
import AOSWrapper from "../components/AOSWrapper";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import TechStackSection from "../components/TechStackSection";
import Link from "next/link";
export default function Servist() {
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
        imageSrc="/images/servistBanner.png"
        title={
         `A Secure Lawyer Collaboration & Legal Community <span class='text-primary'>Platform Development</span>`}
        paragraph="Designed for structured discussions, discovery, and privacy-first networking, this platform enables legal professionals to engage through public/private groups, multi-level threaded replies, real-time chat, and powerful search without compromising confidentiality."
        paragraph1=""
        buttonText="Discuss Your LegalTech Project"
        buttonLink="/contact"
        paddingY="2xl:py-7 py-16"
        blurEffect=""
      />

      <section className="px-2 xl:px-10">
        <ProjectOverview
          bgImage="/images/portfolio-bg.webp"
          title="Overview"
          paragraphs={[
            "Our client’s platform was created to modernize how legal professionals connect and collaborate. Instead of relying on fragmented messaging and generic social tools, the client envisioned centralized legal community platform development where conversations remain structured, searchable, and secure while enabling peer discovery by location, specialization, and experience.",
          ]}
          industryLabel="INDUSTRY"
          industryName="LegalTech"
          durationLabel="PROJECT DURATION"
          durationValue={`4-5 months`}
          mainImage="/images/servistOverview.png"
          
        />
      </section>

      <section className="bg-[url('/images/feature-bg.webp')]  ">
        <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
          <h2 className="text-center">Project Scope & Challenges</h2>
          <p className="text-center mt-2">
         Legal professionals often operate across disconnected communication channels that fail to meet legal-domain requirements. The client needed a platform that could:
          </p>
          
          <Feature
            title="Challenges Encountered"
            linkText=""
            linkHref=""
            caseStudies={caseStudiesData}
          />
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
            <div className={`${style.grid.span(5)} text-white self-stretch pe-5`}>
              <div className="sticky top-[200px]">
 <h2 className="">Features Delivered</h2>
 <p >A complete web-based collaboration and networking system purpose-built for legal professionals, including:</p>
             
              </div>
             
            </div>
            <div className={`${style.grid.span(7)} text-white `}>
              <ProvedChips data={chipsData} />
            </div>
          </div>
        </div>
      </section>

      {/* <section>
        <Bulletsection {...healthcareData} />
      </section> */}

      <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-3 2xl:px-0">
        <h2 className="sm:text-center sm:max-w-[70%]  sm:mx-auto">
        Build A Secure, Scalable Legaltech Platform <br/>
          <span className="text-primary">with Seasia Infotech</span>
        </h2>

        <p className="sm:mt-2 mb-5 w-full sm:text-center sm:max-w-[70%] mx-auto">
      Whether you need LegalTech platform development, a lawyer collaboration platform, or custom legal software development, our team delivers modern web applications built for performance, privacy, and growth.
        </p>
        <div className="sm:text-center mt-7">
          <Link href="/contact" className="btn bg-white btn-outline">
        Talk to a LegalTech Expert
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
