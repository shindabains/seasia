import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import * as SwraIcons from "../ai-powered-journaling-platform-development/simba";
import Link from "next/link";
import FlexiCard from "../components/FlexiCard";
import ProvedChips from "../components/ProvedChips";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import Feature from "../components/Feature";
import HeroSection from "../components/HeroSection";
import ProjectOverview from "../components/ui/ProjectOverview";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";


import {
    chipsData,
    caseStudiesData,
} from "../data/driftLens";


export default function DriftLens() {
  const techStackNlpConputerVisionData = [
  {
    category: "Frontend & Backend",
    items: [
      { name: "Node.js", icon: "/images/icons/nodejs.svg" },
      { name: "Express.js", icon: "/images/icons/expressjs.svg" },
      { name: "React JS", icon: "/images/icons/react-native.svg" },
    ],
  },
  {
    category: "Database & Storage",
    items: [
      { name: "Mongo DB", icon: "/images/icons/mongodb.svg" },
      { name: "Cosmos DB", icon: "/images/icons/cosmosDb.svg" },
      { name: "Azure Blob Storage", icon: "/images/icons/azureBlob.svg" },
    ],
  },
  {
    category: "Styling",
    items: [
      { name: "Tailwind", icon: "/images/icons/tailwindcss.svg" },
    ],
  },
  {
    category: "Payment Integration",
    items: [
      { name: "Stripe Subscription API", icon: "/images/icons/stripe.svg" },
    ],
  },
];
    return (
        <main>
            <HeroSection
                imageSrc="/images/driftBanner.png"
                title={`AI-Powered Journaling Platform Development for <span class='text-primary'> Cognitive Reflection </span>`}
                paragraph="Seasia Infotech partnered with the client to design and build a powerful AI-powered journaling platform that transforms unstructured personal reflections into meaningful cognitive insights using advanced pattern recognition and behavioral analysis models."
                buttonText="Explore Our AI/ML Development Capabilities"
                buttonLink="/contact"
                paddingY="2xl:py-7 py-16"
            />

            {/* <div className={style.spacer.base}></div> */}
            <section className="px-2 xl:px-10">
                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Overview"
                    paragraphs={[
                        "DriftLens is an AI cognitive reflection SaaS that converts unstructured personal thoughts into meaningful behavioral insights - helping founders, executives, and knowledge workers understand how they make decisions, where their mental patterns repeat, and what cognitive blind spots hold them back.",
                        "Powered by eight proprietary AI insight frameworks rooted in neuroscience and contemplative psychology, DriftLens goes far beyond mood tracking. It gives professionals a structured mirror for their own mind - with real-time pattern recognition, visual insight dashboards, and a secure personal data environment." ,"Seasia Infotech designed and built the complete platform - from AI insight engine to Stripe subscription billing -delivering a fully functional, scalable SaaS product ready for market"
                    ]}
                    industryLabel="INDUSTRY"
                    industryName="AI Introspection Technology"
                    durationLabel="PROJECT DURATION"
                    durationValue={`2 months`}
                    mainImage="/images/driftOverview.png"
                />
            </section>

            <section className="bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Project Scope & Business Challenges</h2>
                      <p className="text-center mt-5 sm:mx-auto ">The client aimed to create an AI introspection platform for professionals capable of converting raw user reflections into structured cognitive insights – <br/> a complex challenge given the subjective and unstructured nature of personal thoughts.</p>
                      <p className="text-center sm:mx-auto font-bold mt-4">Several key challenges needed to be addressed during development:</p>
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
                        <h2 className="text-center text-white">
                           Solution Offered by Seasia
                        </h2>
                        <p className="text-center text-white  sm:mx-auto sm:max-w-[90%]" >Seasia Infotech designed and delivered a complete AI-powered reflection ecosystem capable of transforming personal reflections into structured cognitive insights through AI consulting.</p>
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(3)} text-white legacy-item `}>
                                <FlexiCard
                                    title={"AI-Powered Insight Engine"}
                                    description={
                                        <>
                                             Our engineering team implemented a sophisticated AI architecture that analyzes reflection entries and generates insights using specialized behavioral pattern recognition models.
                                        </>
                                    }
                                    icon={<SwraIcons.Legal5 />}
                                />
                            </div>

                            <div className={`${style.grid.span(3)} text-white legacy-item `}>
                                <FlexiCard
                                    title={"Multi-Perspective Insight Models"}
                                    description={
                                        <>
                                           The platform includes Samsara, Vipassana, Plasticity Trace, DriftLens Insight, etc. each offering a unique perspective on user reflections. These models enable users to analyze their thoughts from multiple cognitive and philosophical perspectives.
                                        </>
                                    }
                                    icon={<SwraIcons.Legal6 />}
                                />
                            </div>

                            <div className={`${style.grid.span(3)} text-white legacy-item legacy-item-right`}>
                                <FlexiCard
                                    title={"Intelligent Onboarding & Subscription Lifecycle"}
                                    description={
                                        <>
                                            Seasia developed a seamless onboarding experience supported by automated 14-day premium trials, freemium feature limitations, and recurring Stripe subscription billing. This flexible monetization model supports scalable SaaS growth.

                                        </>
                                    }
                                    icon={<SwraIcons.Legal7 />}
                                />
                            </div>

                            <div className={`${style.grid.span(3)} text-white legacy-item`}>
                                <FlexiCard
                                    title={"Data-Driven Platform Management"}
                                    description={
                                        <>
                                            To support continuous optimization, Seasia implemented an admin analytics dashboard enabling platform administrators to track user engagement metrics, content popularity, platform dwell time, and traffic analytics via GA4.
                                        </>
                                    }
                                    icon={<SwraIcons.Legal8 />}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        

            <AOSWrapper>
                <TechStackSection title='Our Tech Stack' techStackData={techStackNlpConputerVisionData} />
            </AOSWrapper>
           <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
        <div className="container mx-auto">
          <div
            className={`${style.grid.base} ${
              chipsData.length > 3 ? "items-start" : "items-center"
            }`}
          >
            <div className={`${style.grid.span(5)} text-white self-stretch`}>
              <div className="sticky top-[200px] px-4">
                <h2>Key Features Delivered</h2>
                <p>Seasia successfully delivered a fully functional AI-powered journaling and cognitive reflection platform within the planned timeline.</p>
                
               
              </div>
            </div>

            <div className={`${style.grid.span(7)} text-white `}>
              <ProvedChips data={chipsData} />
            </div>
          </div>
        </div>
      </section>

            <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-3 2xl:px-0">

                <h2 className="sm:text-center sm:max-w-[80%]  sm:mx-auto">Build AI-Powered Wellness & Productivity <br /><span className="text-primary">Platforms with Seasia</span></h2>
               
                <p className="sm:mt-2 mb-5 w-full sm:text-center sm:max-w-[70%] mx-auto">
             Looking to develop an AI-powered mental wellness platform? <br/>
Seasia Infotech helps startups and enterprises build secure, scalable AI SaaS products powered by intelligent insights and modern architectures.
                </p>
                <div className="sm:text-center mt-7">
                    <Link href="/contact" className="btn bg-white btn-outline">
                Let's Talk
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
