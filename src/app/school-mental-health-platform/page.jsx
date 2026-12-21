import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import Link from "next/link";
import SchoolMentalHealthSolution from "./SchoolMentalHealthSolution";
import SchoolMentalHealthCompliance from "./SchoolMentalHealthCompliance";
import SchoolMentalHealthResults from "./SchoolMentalHealthResults";
import ProvedChips from "../components/ProvedChips";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import Feature from "../components/Feature";
import HeroSection from "../components/HeroSection";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
import ProjectOverview from "../components/ui/ProjectOverview";

import {
    chipsData,
    chipsIntro,
    caseStudiesData,
    challengesIntro,
    ctaContent,
    heroContent,
    overviewContent,
    techStackData,
} from "./caseStudyData";

export default function SchoolMentalHealthPlatformCaseStudy() {
    return (
        <main>
            <HeroSection
                imageSrc={heroContent.imageSrc}
                title={heroContent.title}
                paragraph={heroContent.paragraph}
                buttonText={heroContent.buttonText}
                buttonLink={heroContent.buttonLink}
                paddingY="2xl:py-7 py-16"
                blurEffect=""
            />
            <style>{`
              .smhp-overview img,
              .smhp-overview img[class*="object-contain"] {
                object-fit: cover !important;
                object-position: center top !important;
                padding-left: 0 !important;
                padding-right: 0 !important;
              }
              .smhp-overview img.Ai-learn-overviewimg {
                top: 0 !important;
                bottom: 0 !important;
                left: 0 !important;
                right: 0 !important;
                height: 100% !important;
                width: 100% !important;
                object-fit: cover !important;
                object-position: center top !important;
              }
              .smhp-overview .p-5 {
                padding-top: 0;
              }
              .smhp-overview .absolute.bottom-0 .bg-\\[\\#FFFFFFCC\\] {
                background-color: #ffffff !important;
              }
              .smhp-overview .min-h-\\[136px\\] {
                min-height: 118px !important;
                padding-top: 1.15rem !important;
                padding-bottom: 1.15rem !important;
              }
              .smhp-overview .absolute.bottom-0 > div:last-child .uppercase {
                text-transform: none !important;
              }
              .smhp-challenges .provenresultcard.card {
                min-width: 340px;
                width: 340px;
              }
              @media (min-width: 768px) {
                .smhp-challenges .provenresultcard.card {
                  min-width: 400px;
                  width: 400px;
                }
              }
              @media (min-width: 1024px) {
                .smhp-challenges .provenresultcard.card {
                  min-width: 420px;
                  width: 420px;
                }
              }
              @media (min-width: 1280px) {
                .smhp-challenges .provenresultcard.card {
                  min-width: 440px;
                  width: 440px;
                }
              }
              @media (min-width: 1536px) {
                .smhp-challenges .provenresultcard.card {
                  min-width: 480px;
                  width: 480px;
                }
              }
            `}</style>
            <section className="smhp-overview px-2 xl:px-10">
                <ProjectOverview
                    title={overviewContent.title}
                    paragraphs={overviewContent.paragraphs}
                    industryLabel={overviewContent.industryLabel}
                    industryName={overviewContent.industryName}
                    durationLabel={overviewContent.durationLabel}
                    durationValue={overviewContent.durationValue}
                    mainImage={overviewContent.mainImage}
                    imgClass="bg-[#1a1a1a] object-cover object-center"
                />
            </section>

            <section className="smhp-challenges bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">{challengesIntro.title}</h2>
                    <p className="text-center mt-2 max-w-6xl mx-auto">{challengesIntro.summary}</p>
                    <p className="text-center mt-2 font-semibold">{challengesIntro.lead}</p>

                    <Feature
                        title="Business Challenge"
                        linkText=""
                        linkHref=""
                        caseStudies={caseStudiesData}
                        horizontalScroll
                    />
                </div>
            </section>

            <SchoolMentalHealthSolution />

            <AOSWrapper>
                <TechStackSection
                    title="Our Tech Stack"
                    techStackData={techStackData}
                    fiveColumnExpanded
                    expandLabel="View More"
                    collapseLabel="View Less"
                />
            </AOSWrapper>
            <SchoolMentalHealthCompliance />
            <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/section-bg.png')] bg-no-repeat bg-cover bg-fixed py-20 px-3">
                <div className="container mx-auto">
                    <div
                        className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                            }`}
                    >
                        <div className={`${style.grid.span(5)} text-white   self-stretch`}>
                            <div className="sticky top-[200px] max-w-[80%]">
                            <h2 className="">
                                {chipsIntro.title}
                            </h2>
                            <p>
                            {chipsIntro.paragraph}
                            </p>
                            </div>
                        </div>
                        <div className={`${style.grid.span(7)} text-white `}>
                            <ProvedChips data={chipsData} />
                        </div>
                    </div>
                </div>
            </section>

            <SchoolMentalHealthResults />

            <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-3 2xl:px-0">
                <h2 className="sm:text-center sm:mx-auto">{ctaContent.titleLead} <span className="text-primary">{ctaContent.titleHighlight}</span> {ctaContent.titleTail}</h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[55%] mx-auto">
                  {ctaContent.paragraph}
                </p>

                <div className="sm:text-center  mt-5">
                    <Link href={ctaContent.buttonLink} className="btn bg-white  btn-outline">
                      {ctaContent.buttonText}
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
