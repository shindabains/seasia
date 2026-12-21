import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import Link from "next/link";
import MdstPlatforms from "./MdstPlatforms";
import MdstSolution from "./MdstSolution";
import MdstCompliance from "./MdstCompliance";
import MdstResults from "./MdstResults";
import ProvedChips from "../components/ProvedChips";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import HeroSection from "../components/HeroSection";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";

import {
    chipsData,
    caseStudiesData,
} from "./caseStudyData";
import ProjectOverview from "../components/ui/ProjectOverview";

export default function MedicalDeviceSoftwareTestingCaseStudy() {
    const techStackData = [
    {
        category: "Development",
        items: [
        { name: "C# (XrayTransfer pipeline)", icon: "/images/casestudies/c%23-icon.svg" },
        { name: "TCP socket communication" },
        ],
    },
    {
        category: "Testing",
        items: [
        { name: "functional" },
        { name: "non-functional" },
        { name: "integration" },
        { name: "UI" },
        { name: "API and database testing" },
        { name: "mobile device compatibility testing" },
        ],
    },
    {
        category: "Test tooling",
        items: [
        { name: "[CONFIRM with delivery]" },
        ],
    },
    {
        category: "Standards & Integrations",
        items: [
        { name: "Controlled substance dispensing workflow" },
        { name: "hardware-integrated software validation" },
        { name: "TCP transport integration with an internal adapter" },
        { name: "risk-based verification aligned to medical device software lifecycle practice" },
        { name: "requirement-to-defect traceability" },
        ],
    },
    ];
    return (
        <main>
            <HeroSection
                imageSrc="/images/casestudies/medical-device-banner.webp"
                title={`Software Assurance Across Four BD Medical Device Platforms`}
                paragraph="Seasia worked as BD's independent software assurance partner across all four and built the XrayTransfer imaging pipeline. Bedside medication alerting, controlled-substance dispensing, X-ray data transfer and vascular access inventory, each with a different way of failing, held to one standard: software that fails in a clinical setting fails a patient."
                buttonText="Talk to a QA Engineer"
                buttonLink="/contact"
                paddingY="2xl:py-7 py-16"
                blurEffect=""
            /> 
            <style>{`
              .mdst-overview img,
              .mdst-overview img[class*="object-contain"] {
                object-fit: cover !important;
                object-position: center center !important;
                padding-left: 0 !important;
                padding-right: 0 !important;
              }
              .mdst-overview img.Ai-learn-overviewimg {
                top: 0 !important;
                bottom: 0 !important;
                left: 0 !important;
                right: 0 !important;
                height: 100% !important;
                width: 100% !important;
                object-fit: cover !important;
                object-position: center center !important;
              }
              .mdst-overview .p-5 {
                padding-top: 0;
              }
              .mdst-overview .absolute.bottom-0 .bg-\[\#FFFFFFCC\] {
                background-color: #ffffff !important;
              }
              .mdst-overview .min-h-\[136px\] {
                min-height: 118px !important;
                padding-top: 1.15rem !important;
                padding-bottom: 1.15rem !important;
              }
              .mdst-overview .absolute.bottom-0 > div:last-child .uppercase {
                text-transform: none !important;
              }
              .mdst-challenges .provenresultcard.card {
                min-width: 340px;
                width: 340px;
              }
              @media (min-width: 768px) {
                .mdst-challenges .provenresultcard.card {
                  min-width: 400px;
                  width: 400px;
                }
              }
              @media (min-width: 1024px) {
                .mdst-challenges .provenresultcard.card {
                  min-width: 420px;
                  width: 420px;
                }
              }
              @media (min-width: 1280px) {
                .mdst-challenges .provenresultcard.card {
                  min-width: 440px;
                  width: 440px;
                }
              }
              @media (min-width: 1536px) {
                .mdst-challenges .provenresultcard.card {
                  min-width: 480px;
                  width: 480px;
                }
              }
              .mdst-challenge-frame {
                position: relative;
              }
              .mdst-challenge-scroller {
                display: flex;
                flex-direction: column;
                gap: 2rem;
              }
              .mdst-challenge-card {
                display: flex;
                flex-direction: column;
                align-items: center;
                text-align: center;
                padding: 30px 24px;
              }
              .mdst-challenge-card h5,
              .mdst-challenge-card p {
                text-align: center;
              }
              @media (min-width: 1024px) {
                .mdst-challenge-frame {
                  border-top: 1px solid #A1A1AA;
                  border-bottom: 1px solid #A1A1AA;
                }
                .mdst-challenge-scroller {
                  flex-direction: row;
                  flex-wrap: nowrap;
                  overflow-x: auto;
                  overflow-y: hidden;
                  scroll-snap-type: x mandatory;
                  scrollbar-width: thin;
                  scrollbar-color: #A1A1AA transparent;
                  padding-top: 0.5rem;
                  padding-bottom: 0.5rem;
                }
                .mdst-challenge-card {
                  flex: 0 0 calc((100% - 4rem) / 3);
                  width: calc((100% - 4rem) / 3);
                  max-width: calc((100% - 4rem) / 3);
                  scroll-snap-align: start;
                  padding: 50px 28px;
                }
              }
            `}</style>
            <section className="mdst-overview px-2 xl:px-10 pb-10">
                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Overview"
                    paragraphs={[
                      "BD (Becton, Dickinson and Company) is one of the world's largest medical technology companies. Its software supports nurses, pharmacists, and clinicians at the point of care, often in combination with physical devices. Seasia was engaged to provide independent quality assurance across four of these platforms, and to design and build one of them.",
                      "Bedside medication alerting, controlled-substance dispensing, X-ray data transfer and vascular access inventory. That's four platforms, each with a different way of failing, held to one standard: software that fails in a clinical setting fails a patient.",
                    ]}
                    industryLabel="INDUSTRY"
                    industryName="Medical Technology / Medical Device Software"
                    durationLabel="PROJECT DURATION"
                    durationValue="17 years"
                    mainImage="/images/casestudies/medical-device-img1.webp"
                    imgClass="bg-[#1a1a1a] object-cover object-center"
                />
            </section>

            <section className="mdst-challenges bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Project Scope & Business Challenges</h2>
                    <p className="text-center mt-2 max-w-6xl mx-auto">The work covered safety-critical medication workflows, regulated controlled-substance dispensing, clinical data exchange between systems and point-of-care mobile use. Each workflow needed high accuracy, hardware-aware testing, and safeguards against missed alerts, data loss, or operational failure.</p>
                    <p className="text-center mt-2 font-semibold">Key challenges included:</p>

                    <div className="container mx-auto">
                        <div className="mdst-challenge-frame 2xl:mt-10 lg:mt-8 mt-4">
                            <span className="absolute left-0 top-[-5px] hidden lg:block w-[8px] h-[8px] bg-[#A1A1AA] rounded-full" />
                            <span className="absolute right-0 top-[-5px] hidden lg:block w-[8px] h-[8px] bg-[#A1A1AA] rounded-full" />
                            <span className="absolute left-0 bottom-[-5px] hidden lg:block w-[8px] h-[8px] bg-[#A1A1AA] rounded-full" />
                            <span className="absolute right-0 bottom-[-5px] hidden lg:block w-[8px] h-[8px] bg-[#A1A1AA] rounded-full" />
                            <div className="mdst-challenge-scroller">
                                {caseStudiesData.map((study) => {
                                    const Icon = study.icon;
                                    return (
                                        <article key={study.title} className="mdst-challenge-card provenresultcard">
                                            {Icon && (
                                                <div className="relative z-50 mb-3 flex justify-center">
                                                    <Icon />
                                                </div>
                                            )}
                                            <h5 className="!font-[700] relative z-50">{study.title}</h5>
                                            <p className="mt-3 relative z-50">{study.points[0]}</p>
                                        </article>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <MdstPlatforms />
            <MdstSolution />

            <AOSWrapper>
                <TechStackSection
                    title="Our Tech Stack"
                    techStackData={techStackData}
                    fiveColumnExpanded
                />
            </AOSWrapper>
            <MdstCompliance />
            <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/section-bg.png')] bg-no-repeat bg-cover bg-fixed py-20 px-3">
                <div className="container mx-auto">
                    <div
                        className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                            }`}
                    >
                        <div className={`${style.grid.span(5)} text-white   self-stretch`}>
                            <div className="sticky top-[200px] max-w-[80%]">
                            <h2 className="">
                                Features & Outcomes Delivered
                            </h2>
                            <p>
                            End-to-end quality assurance across four connected BD platforms, covering safety-critical workflows, hardware integration, imaging data transfer, mobile functionality and backend services.
                            </p>
                            </div>
                        </div>
                        <div className={`${style.grid.span(7)} text-white `}>
                            <ProvedChips data={chipsData} />
                        </div>
                    </div>
                </div>
            </section>

            <MdstResults />

            <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-3 2xl:px-0">
                <h2 className="sm:text-center sm:mx-auto">Need an independent <span className="text-primary">assurance</span> partner for regulated software?</h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[55%] mx-auto">
                Seasia helps healthcare and medical technology organizations validate safety-critical applications, connected hardware, clinical workflows, and backend systems through structured, risk-based quality engineering.
                </p>

                <div className="sm:text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                    Let's Get Started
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
