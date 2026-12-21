import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import Link from "next/link";
import FlexiCard from "../components/FlexiCard";
import ProvedChips from "../components/ProvedChips";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import Feature from "../components/Feature";
import HeroSection from "../components/HeroSection";
import Bulletsection from "../components/Bulletsection";
import ProjectOverview from "../components/ui/ProjectOverview";
import {
    chipsData,
    caseStudiesData,
    healthcareData,
    corevalue,
} from "../data/child-data"
import Corevalue from "../components/Corevalue";

export default function ArtificialIntelligenceConsulting() {
    return (
        <main>
            <HeroSection
                imageSrc="/images/child.png"
                title={`Modernizing Child Care Governance with<span class='text-primary'> Intelligent Automation</span> `}
                paragraph="Seasia Infotech partnered with public agencies to redefine early childhood program administration through a unified Child Care Management Software (CCMS). Designed for scalability, security, and compliance, this cloud-based solution streamlined provider licensing, family enrollment, and reimbursement management helping governments modernize operations and deliver better citizen experiences.
"
                buttonLink="/contact"
                buttonText={"Start Your Transformation"}
                 paddingY="2xl:py-7 py-16"
            />
            {/* <div className={style.spacer.base}></div> */}

            <section className="px-2 xl:px-10">


                <ProjectOverview
                    bgImage="/images/portfolio-bg.webp"
                    title="Project Overview"
                    paragraphs={[
                        "Public agencies managing childcare programs struggled with outdated systems, manual workflows, and growing service demand. Delays in subsidy processing, compliance risks, and inconsistent data transparency created operational bottlenecks.",
                        "Seasia developed an intelligent Child Care Management System that digitized the entire ecosystem from licensing to funding. This cloud-based childcare management software empowers agencies to simplify administration, enhance accountability, and ensure real-time access to reliable data."
                    ]}
                    industryLabel="INDUSTRY"
                    industryName="GovTech / Public Sector"
                    durationLabel="PROJECT DURATION"
                    durationValue={`4–6 months`}
                    mainImage="/images/childCare.png"
                />

            </section>



            <section className="bg-[url('/images/feature-bg.webp')]  ">
                <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
                    <h2 className="text-center">Key Challenges</h2>
                    {/* <p className="text-center mt-2 sm:mx-auto sm:max-w-[60%]">Before partnering with Seasia, Chase Center faced challenges such as:</p> */}
                    <Feature
                        title="Business Challenge"
                        linkText=""
                        linkHref=""
                        caseStudies={caseStudiesData}
                    />
                    {/* <p className="text-center mt-2 sm:mx-auto ">These challenges demanded more than a typical real estate app development approach. They required a robust data intelligence framework capable of managing scale and complexity.</p> */}
                </div>
            </section>
            <section className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
                <div className="container mx-auto">
                    <div className=" backdrop-blur-lg shadow-2xl bg-black/10 px-3 2xl:p-20">
                        <h2 className="text-center text-white">
                            Seasia’s Digital Solution
                        </h2>
                        <p className="text-center text-white  sm:mx-auto" >Our experts built an end-to-end Child Care Automation Software tailored for government workflows. The solution unified provider, family, and funding data into one secure child care data platform, offering agencies the control and insight they needed to operate efficiently.  </p>
                        <p className="font-bold text-center sm:mx-auto text-white"> Core Modules  </p>
                        <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Provider Management"}
                                    description={
                                        <>
                                            {" "}
                                            Automates onboarding, licensing, and compliance tracking.                                       </>
                                    }
                                    icon={<Icons.Child5 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Family Enrollment System"}
                                    description={
                                        <>
                                            Streamlines eligibility checks and enrollment approvals.              </>
                                    }
                                    icon={<Icons.Child6 />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={"Subsidy Management"}
                                    description={
                                        <>
                                            Enables government funding automation with accurate reimbursement tracking.                    </>
                                    }
                                    icon={<Icons.Child7 />}
                                />
                            </div>

                            <div className={`${style.grid.span(6)} text-white legacy-item  border-[#434343]`}>
                                <FlexiCard
                                    title={"Reporting Dashboard"}
                                    description={
                                        <>
                                            Real-time analytics for policy insights and performance monitoring.                           </>
                                    }
                                    icon={<Icons.Child8 />}
                                />
                            </div>
                            <div className={`${style.grid.span(6)} text-white legacy-item  `}>
                                <FlexiCard
                                    title={"Security Framework"}
                                    description={
                                        <>
                                            Role-based access, encryption, and audit trails aligned with federal data standards.                           </>
                                    }
                                    icon={<Icons.Child10 />}
                                />
                            </div>
                        </div>
                        <p className="text-white text-center sm:mx-auto mt-4 sm:mt-10">
                            Partnering with the right cloud experts helped align migration goals with measurable business outcomes, ensuring agencies realize the full potential of their investment.
                        </p>
                    </div>
                </div>
            </section>

            <section>
                <Bulletsection {...healthcareData} />
            </section>
            <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
                <div className="container mx-auto">
                    <div
                        className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                            }`}
                    >
                        <div className={`${style.grid.span(5)} text-white self-stretch`}>
                            <div className="sticky top-[200px]">
                                <h2>Features Delivered
                                </h2>
                            </div>

                        </div>
                        <div className={`${style.grid.span(7)} text-white`}>
                            <ProvedChips data={chipsData} />
                        </div>
                    </div>
                </div>
            </section>
            {/* Key Highlights Section */}
            <section className="py-16 sm:py-25 px-3  2xl:px-0">
                <div className="container mx-auto items-center">
                    <h2 className="font-bold  text-center">
                        Stakeholder Benefits
                    </h2>
                    {/* <p className="text-center mb-8">The healthcare industry is at a tipping point, driven by patient expectations, digital-first care models, and rising security demands. </p> */}
                    <div className="mt-4">
                        <div className={`${style.corevalue.base}`}>
                            {corevalue.map((item, index) => (
                                <Corevalue isTwoCards={true} key={index} {...item} />
                            ))}
                        </div>
                    </div>
                </div>
            </section>
            <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-3 2xl:px-0">
                <h2 className="sm:text-center sm:max-w-[90%]  sm:mx-auto">Ready to Modernize Your Child Care Operations?</h2>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[80%] mx-auto">
                    Seasia Infotech continues to empower public agencies with scalable software for early childhood programs and modernized childcare subsidy management solutions.
                </p>
                <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[70%] mx-auto">
                    Let’s collaborate to simplify administration, ensure compliance, and elevate your citizen experience through the best childcare management software built for tomorrow’s public sector.
                </p>

                {/* <p className="sm:mt-4 mb-5 w-full sm:text-center font-bold mx-auto">
                    Looking to build your own event booking platform?
                </p> */}

                <div className="sm:text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Talk to Our Team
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
