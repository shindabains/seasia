import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import * as Icon from "../data/icons";
import Link from "next/link";
import Image from "next/image";
import InsightsResources from "../components/InsightsResources";
import WhatTheySay from "../components/WhatTheySay";
import TrustedExcellence from "../components/TrustedExcellence";
import InnerBanner from "../components/InnerBanner";
import FeatureList from "../components/FeatureList";
import FlexiCard from "../components/FlexiCard";
import EngagementCard from "../components/EngagementCard";
import FAQAccordion from "../components/FAQAccordion";
import Keyhighlight from "../components/Keyhighlight"
import ProvedChips from "../components/ProvedChips";
import ProvenResults from "../components/ProvenResults";
import HomePortfolioSection from "../components/HomePortfolioSection";
import Process from "../components/Process";
import EveryNeed from "../components/EveryNeed";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
// export const metadata = {
//     title: "IT Outsourcing Services | IT Outsourcing Company - Seasia Infotech",
//     description: "Seasia is an IT outsourcing services provider company delivering outsourced IT services designed to enhance productivity and meet business needs."
// }
//67
import {
    chipsData,
    caseStudiesData,
    stepsData,
    features,
    offerings,
    needsData,
    faqs,
    features2,
} from "../data/it-data";
export default function aiCognitiveTechnologies() {
    const techStackItSupportData = [
        {
            category: "Programming Languages",
            items: [
                { name: "Java", icon: "/images/icons/java.svg" },
                { name: "", icon: "/images/icons/net.svg" },
                { name: "Python", icon: "/images/icons/python.svg" },
                { name: "", icon: "/images/icons/php.svg" },
                { name: "JavaScript", icon: "/images/icons/javaScript.svg" },
                { name: "", icon: "/images/icons/go.svg" },
            ],
        },
        {
            category: "Frameworks & Platforms",
            items: [
                { name: "React", icon: "/images/icons/react-native.svg" },
                { name: "Angular", icon: "/images/icons/angular17.svg" },
                { name: "", icon: "/images/icons/nodejs.svg" },
                { name: "Spring", icon: "/images/icons/spring.svg" },
                { name: "Laravel", icon: "/images/icons/laravel.svg" },

            ],
        },
        {
            category: "Databases",
            items: [
                { name: "MySQL", icon: "/images/icons/mySql.svg" },
                { name: "PostgreSQL", icon: "/images/icons/postgresql.svg" },
                { name: "MongoDB", icon: "/images/icons/mongodb.svg" },
                { name: "Redis", icon: "/images/icons/redis.svg" },
            ],
        },
        {
            category: "DevOps & Cloud",
            items: [
                { name: "", icon: "/images/icons/aws.svg" },
                { name: "Azure", icon: "/images/icons/azure.svg" },
                { name: "Docker", icon: "/images/icons/docker.svg" },
                { name: "Kubernetes", icon: "/images/icons/kubernetes.svg" },
                { name: "Jenkins", icon: "/images/icons/jenkins.svg" },
            ],
        },
        {
            category: "Testing & QA Tools",
            items: [
                { name: "Selenium", icon: "/images/icons/selenium.svg" },
                { name: "JUnit", icon: "/images/icons/jUnit.svg" },
                { name: "Cypress", icon: "/images/icons/cypress.svg" },
                { name: "Postman", icon: "/images/icons/postman.svg" },
            ],
        },
    ];
    return (
        <main>
            <section className={style.bannerBack.base}>
                <div className="container mx-auto h-full flex items-center">
                    <InnerBanner
                        highlight=""
                        title={
                            <>
                                IT Outsourcing Services That Accelerate
                                <span className="text-primary">  Development and Drive Business Growth  </span>

                            </>
                        }
                        description="Startups, SMEs, and Fortune 500s trust Seasia Infotech for scalable, cost-efficient IT outsourcing offshore, nearshore, or on-site to accelerate development, maximize resources, and reduce time-to-market."
                        buttonText="Talk Our IT Experts"
                        buttonIcon={<Icons.BtnArrowBlue />}
                        redirectTo="/contact"
                    />
                </div>
            </section>

            <section>
                <div className="container mx-auto">
                    <TrustedExcellence
                        title={"Trusted Excellence"}
                        items={[
                            "20+ Years in IT Outsourcing",
                            "500+ Projects Delivered",
                            "ISO 27001 | CMMI Level 5 Certified",

                        ]}
                    />
                </div>
            </section>
            <div className={style.spacer.base}></div>
            <div
                className="bg-[url('/images/offeringbg.webp')]  bg-cover "
                style={{ backgroundPosition: "center" }}
            >
                <section
                    className="container mx-auto backdrop-blur-lg   bg-white/10 -mt-10 py-16"
                    style={{ backdropFilter: "blur(17.5px" }}
                >
                    <h2 className="sm:text-center mt-8 px-3 2xl:p-0">
                        Our IT Outsourcing Solutions
                    </h2>
                    <div
                        className={`${style.grid.base}  items-start mt-10 offerings-custom 2xl:px-16`}
                        style={{ gap: "0" }}
                    >
                        {offerings.map((offering, index) => {
                            const IconComponent = Icons[offering.iconName];
                            return (
                                <div
                                    className={`${style.grid.span(4)} items`}
                                    key={offering.id}
                                >
                                    <FlexiCard
                                        title={offering.title}
                                        description={offering.description}
                                        icon={<IconComponent />}
                                        iconPosition="left"
                                    >

                                    </FlexiCard>

                                </div>

                            );
                        })}
                    </div>


                </section>
            </div>

            <section className="bg-[url('/images/out1.webp')] bg-no-repeat bg-cover bg-fixed py-16">
                <div className="container mx-auto p-3 2xl:p-0">
                    <div className={`${style.grid.base}  items-center `}>
                        <div className={`${style.grid.span(4)} `}>
                            <Icons.Out className={"mb-4"} />
                            <h2 className="text-white">
                                Why Partner With Seasia Infotech For IT Outsourcing Services?
                            </h2>

                        </div>
                        <div className={`${style.grid.span(1)} `} />
                        <div
                            className={`${style.grid.span(
                                7
                            )} backdrop-blur-[35px] shadow-2xl bg-[#0F193382] p-0 sm:p-12`}
                        >

                            <div
                                className={`${style.grid.base} items-center`}
                            >
                                <div
                                    className={`${style.grid.span(
                                        6
                                    )} `}
                                >
                                    {features2.map((feature, index) => {
                                        const IconComponent = Icons[feature.iconName];
                                        return (
                                            <FeatureList
                                                key={feature.id}
                                                title={feature.title}
                                                description={feature.description}
                                                icon={<IconComponent />}
                                            />
                                        );
                                    })}
                                </div>
                                <div
                                    className={`${style.grid.span(
                                        6
                                    )} border-t xl:border-t-0 xl:border-l border-white pl-0`}
                                >
                                    {features.map((feature, index) => {
                                        const IconComponent = Icons[feature.iconName];
                                        return (
                                            <FeatureList
                                                key={feature.id}
                                                title={feature.title}
                                                description={feature.description}
                                                icon={<IconComponent />}
                                            />
                                        );
                                    })}
                                </div>

                            </div>


                        </div>
                    </div>
                </div>
            </section>
            <section className="bg-[url('/images/engagement-bg.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
                <EveryNeed
                    title="Choose the Right IT Outsourcing Engagement Model"
                    subtitle=""

                    items={needsData}
                />
                <div className="text-center mt-12">
                    <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                        Free IT Strategy Call
                        <Icons.BtnArrowBlue className={"ms-2"} />
                    </Link>
                </div>
            </section>

            <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
                <div className="container mx-auto">
                    <div
                        className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                            }`}
                    >
                        <div className={`${style.grid.span(5)} text-white self-stretch`}>
                            <div className="sticky top-[200px]">
                                <h2 >
                                    Industry-Specific IT Outsourcing <br />Solutions
                                </h2>
                                <Link className="btn btn-lg bg-white   btn-outline text-[#2C2C2C] mt-4 " href={"/industries"}>
                                    {" "}
                                View Industries
                                    <Icons.BtnArrowBlue className={"ms-2"} />
                                </Link>
                            </div>
                        </div>

                        <div className={`${style.grid.span(7)} text-white `}>
                            <ProvedChips data={chipsData} />
                        </div>
                    </div>
                </div>
            </section>
            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover bg-fixed py-20">
                <ProvenResults
                    title="Client Stories & Case Studies"
                    linkText="Discover all case studies"
                    linkHref="/case-studies"
                    caseStudies={caseStudiesData}
                />
            </section>
            <HomePortfolioSection />

            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
                <Process
                    title="Our IT Outsourcing Process "
                    subtitle="From idea to execution, we ensure a smooth, scalable outsourcing experience."
                    steps={stepsData}
                />
            </section>

            <AOSWrapper>
                <TechStackSection title='Technologies & Expertise ' titleDescription="We utilize the latest technologies to deliver scalable, secure, and future-ready IT outsourcing solutions." techStackData={techStackItSupportData} />
            </AOSWrapper>
            <section>
                <div className="container mx-auto text-center sm:pb-20">
                    <div className="text-center">
                        <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                            Get Tech Stack Advisory
                            <Icons.BtnArrowBlue className={"ms-2"} />
                        </Link>
                    </div>
                </div>
            </section>

            <section className="cotainer mx-auto ">
                <WhatTheySay />
            </section>
            <section className="container mx-auto ">
                <InsightsResources />
            </section>

            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover   py-20 px-3 2xl:px-0">
                <div className="container mx-auto">
                    <h2 className="text-center mb-6">Frequently asked questions</h2>

                    <FAQAccordion faqs={faqs} accordionName="my-accordion-3" />
                </div>
            </section>

            <section className=" bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
                <div className="container mx-auto sm:text-center">
                    <h2>
                        Let’s Build Your
                        <span className="text-primary"> Next Big Win </span>
                        — Together
                    </h2>
                    <p className="sm:max-w-[60%] sm:mx-auto">Looking to cut costs, boost delivery speed, or access top tech talent? Seasia Infotech’s IT outsourcing services are built to help you scale confidently with the right team, tools, and expertise behind you.</p>
                    <div className="text-center mt-12">
                        <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                            {" "}
                            Speak with IT consult
                            <Icons.BtnArrowBlue className={"ms-2"} />
                        </Link>
                    </div>
                </div>
            </section>

        </main>
    );
}

{
    /* <div className="engagemodel">
   <div className={`${style.flexGrid.base} mt-10`}>
              <div className={`${style.flexGrid.item} text-white`}>
                <Icons.Legacy />
                <h5 className="my-4">AI Center of Excellence</h5>
                <ul>
                  <li className="mb-4 p-3 bg-primary">
                    <p>You want to build in-house capability.</p>
                  </li>
                  <li className="mb-4">
                    <p>
                      Includes: Full-time cross-functional squad, shared OKRs.
                    </p>
                  </li>
                </ul>
              </div>
  
              <div className={`${style.flexGrid.item} text-white legacy-item`}>
                <Icons.Legacy />
                <h5 className="my-4">Dedicated AI Team</h5>
                <ul>
                  <li className="mb-4 p-3 bg-white/10">
                    <p>Ideal When: You need sustained roadmap execution.</p>
                  </li>
                  <li className="mb-4">
                    <p>Includes: Hiring support, process playbooks, training.</p>
                  </li>
                </ul>
              </div>
              <div className={`${style.flexGrid.item} text-white `}>
                <Icons.Legacy />
                <h5 className="my-4">PoC/MVP Build</h5>
                <ul>
                  <li className="mb-4 p-3 bg-primary">
                    <p>Ideal When: You must validate business value fast.</p>
                  </li>
                  <li className="mb-4">
                    <p>
                      Includes: 8-week sprint, success metrics, executive demo.
                    </p>
                  </li>
                </ul>
              </div>
  
              <div className={`${style.flexGrid.item} text-white  `}>
                <div>
                  <Icons.Legacy />
                  <h5 className="my-4">PoC/MVP Build</h5>
                  <ul>
                    <li className="mb-4 p-3 bg-primary">
                      <p>Ideal When: You must validate business value fast.</p>
                    </li>
                    <li className="mb-4">
                      <p>
                        Includes: 8-week sprint, success metrics, executive demo.
                      </p>
                    </li>
                  </ul>
                </div>
              </div>
  
              <div className={`${style.flexGrid.item} text-white `}>
                <Icons.Legacy />
                <h5 className="my-4">On-Demand Prompt Engineering</h5>
                <ul>
                  <li className="mb-4 p-3 bg-primary">
                    <p>Ideal When: Your team needs expert LLM tuning.</p>
                  </li>
                  <li className="mb-4">
                    <p>Includes: Hourly or sprint-based micro-engagements.</p>
                  </li>
                </ul>
              </div>
            </div>
  </div> */
}
