import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import Link from "next/link";
import DecarbonizationSolution from "./DecarbonizationSolution";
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

export default function AiPoweredDecarbonizationPlatformCaseStudy() {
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
              .aipd-overview img,
              .aipd-overview img[class*="object-contain"] {
                object-fit: cover !important;
                object-position: center top !important;
                padding-left: 0 !important;
                padding-right: 0 !important;
              }
              .aipd-overview img.Ai-learn-overviewimg {
                top: 0 !important;
                bottom: 0 !important;
                left: 0 !important;
                right: 0 !important;
                height: 100% !important;
                width: 100% !important;
                object-fit: cover !important;
                object-position: center top !important;
              }
              .aipd-overview .p-5 {
                padding-top: 0;
              }
              .aipd-overview .absolute.bottom-0 .bg-\\[\\#FFFFFFCC\\] {
                background-color: #ffffff !important;
              }
              .aipd-overview .min-h-\\[136px\\] {
                min-height: 118px !important;
                padding-top: 1.15rem !important;
                padding-bottom: 1.15rem !important;
              }
              .aipd-overview .absolute.bottom-0 > div:last-child .uppercase {
                text-transform: none !important;
                flex: 0 0 100%;
              }
              .aipd-overview .absolute.bottom-0 > div:last-child .flex.flex-col.justify-start,
              .aipd-overview .md\\:flex-row > div:last-child {
                flex-direction: row;
                flex-wrap: wrap;
                align-items: baseline;
                column-gap: 0.35rem;
              }
              .aipd-overview .absolute.bottom-0 > div:last-child .font-semibold,
              .aipd-overview .md\\:flex-row > div:last-child .text-lg {
                margin-top: 0 !important;
                font-size: 22px !important;
                font-weight: 800 !important;
                line-height: 1.25 !important;
              }
              .aipd-overview .absolute.bottom-0 .text-\\[24px\\],
              .aipd-overview .md\\:flex-row .text-xl.text-primary {
                font-size: 22px !important;
                line-height: 1.25 !important;
                white-space: nowrap;
              }
              .aipd-overview .absolute.bottom-0 .bg-\\[\\#FFFFFFCC\\] {
                padding-left: 1.15rem !important;
                padding-right: 1.15rem !important;
              }
              .aipd-overview .md\\:flex-row > div:last-child .text-\\[16px\\] {
                flex: 0 0 100%;
              }
              .aipd-challenges .provenresultcard.card {
                min-width: 280px;
                width: 85%;
              }
              @media (min-width: 1024px) {
                .aipd-challenges .overflow-x-auto {
                  container-type: inline-size;
                }
                .aipd-challenges .provenresultcard.card {
                  width: calc((100cqi - 4rem) / 3);
                  min-width: calc((100cqi - 4rem) / 3);
                  max-width: calc((100cqi - 4rem) / 3);
                }
              }
            `}</style>
            <section className="aipd-overview px-2 xl:px-10">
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

            <section className="aipd-challenges bg-[url('/images/feature-bg.webp')]  ">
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

            <DecarbonizationSolution />

            <AOSWrapper>
                <TechStackSection
                    title="Our Tech Stack"
                    techStackData={techStackData}
                    fiveColumnExpanded
                    remainingInOneRow
                    expandLabel="View More"
                    collapseLabel="View Less"
                />
            </AOSWrapper>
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

            <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-3 2xl:px-0">
                <h2 className="sm:text-center sm:mx-auto">
                  {ctaContent.titleLead}{" "}
                  <span className="text-primary">
                    {ctaContent.titleHighlight}
                    <br />
                    {ctaContent.titleHighlightLine2}
                  </span>?
                </h2>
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
