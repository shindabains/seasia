import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import * as IconsName from "./database-icons";
import Link from "next/link";
import Image from "next/image";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import InnerBanner from "../components/InnerBanner";
import FeatureList from "../components/FeatureList";
import FlexiCard from "../components/FlexiCard";
import ProvedChips from "../components/ProvedChips";
import TrustedExcellence from "../components/TrustedExcellence";
import Process from '../components/Process';
import FAQAccordion from "../components/FAQAccordion";
import HomePortfolioSection from "../components/HomePortfolioSection";
import EveryNeed from "../components/EveryNeed";
import ProvenResults from "../components/ProvenResults";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";

// export const metadata = {
//     title: "Custom Database Development Service - Seasia Infotech",
//     description: "Boost your data efficiency with our custom database development service. We design solutions that suit your unique needs and helping in your data.",
// };

import {
    chipsData,
    stepsData,
    features,
    features2,
    offerings,
    faqs,
    needsData,
    caseStudiesData,
} from "../data/database-development-services"

const technologiesPlatformsData = [
    {
        category: "Relational Databases",
        items: [
            { name: "MySQL", icon: "/images/icons/mySql.svg" },
            { name: "PostgreSQL", icon: "/images/icons/postgresql.svg" },
            { name: "MariaDB", icon: "/images/icons/mariadb.svg" },
            { name: "SQL Server", icon: "/images/icons/sqlServer.svg" },
        ],
    },
    {
        category: "NoSQL Databases",
        items: [
            { name: "MongoDB", icon: "/images/icons/mongodb.svg" },
            { name: "Cassandra", icon: "/images/icons/cassandra.svg" },
            { name: "Redis", icon: "/images/icons/redis.svg" },
            { name: "Elasticsearch", icon: "/images/icons/elasticSearch.svg" },
        ],
    },
    {
        category: "Cloud Providers",
        items: [
            { name: "", icon: "/images/icons/aws.svg" },
            { name: "Azure SQL", icon: "/images/icons/azure.svg" },
            { name: "Google Cloud Spanner", icon: "/images/icons/google-cloud-spanner.svg" },
        ],
    },
    {
        category: "Backup & Recovery Tools",
        items: [
            { name: "", icon: "/images/icons/bacula.svg" },
            { name: "AWS Backup", icon: "/images/icons/aws-backup.svg" },
            { name: "ZFS Snapshots", icon: "/images/icons/zfs.svg" },
            { name: "Point-in-Time Recovery", icon: "/images/icons/pitr.svg" },
        ],
    },
    {
        category: "DevOps & Monitoring",
        items: [
            { name: "", icon: "/images/icons/nagios.svg" },
            { name: "Prometheus", icon: "/images/icons/prometheus.svg" },
            { name: "ELK Stack", icon: "/images/icons/elk.svg" },
            { name: "pgBadger", icon: "/images/icons/pgbadger.svg" },
            { name: "AWS CloudWatch", icon: "/images/icons/cloudwatch.svg" },
        ],
    },
    {
        category: "Security & Compliance",
        items: [
            { name: "Encryption at Rest", icon: "/images/icons/encryption-rest.svg" },
            { name: "Encryption in Transit", icon: "/images/icons/encryption-transit.svg" },
            { name: "Role-Based Access", icon: "/images/icons/rbac.svg" },
            { name: "Auditing", icon: "/images/icons/auditing.svg" },
        ],
    },
];

export default function ArtificialIntelligenceConsulting() {
    return (
        <main>

            <section className={style.bannerBack.base}>
                <div className="container mx-auto h-full flex items-center">
                    <InnerBanner
                        highlight=""
                        title={
                            <>Expert
                                <span className="text-primary"> Database<br></br> Services </span>
                                for Modern Businesses
                            </>
                        }
                        description="Seasia Infotech provides tailored Database Services that help startups and enterprises build secure, high-performance systems. We ensure scalability, efficiency, and actionable insights from custom development to enterprise solutions."
                        buttonText=" Book a Consult"
                        buttonIcon={<Icons.BtnArrowBlue />}
                        redirectTo="/contact"
                    />
                </div>
            </section>


            <section className=" bg-[url('/images/glimpse.webp')] bg-no-repeat bg-position">
                <div className="container mx-auto">
                    <TrustedExcellence
                        title={"Trusted Excellence"}
                        items={[
                            "200+ Database Projects Delivered",
                            "Trusted by Global Enterprises & SMEs",
                            "ISO 27001",
                            "GDPR-Compliant",
                        ]}
                    />
                </div>
            </section>


            <section className="container mx-auto backdrop-blur-lg bg-white/10 py-4 offering-sec my-[80px] relative overflow-visible" style={{ boxShadow: '0px 4px 14px 0px #0000000A' }}>

                <div className="relative z-10 mb-5">
                    <h2 className="text-center mt-8 px-3 2xl:p-0">Database Services We Offer</h2>
                    <div
                        className={`${style.grid.base}  items-start mt-10 offerings-custom 2xl:px-16`}
                        style={{ gap: "0" }}
                    >
                        {offerings.map((offering, index) => {
                            const IconComponent = IconsName[offering.iconNameData];
                            return (
                                <div
                                    className={`${style.grid.span(4)} items`}
                                    key={offering.id}
                                >
                                    <FlexiCard
                                        title={offering.title}
                                        description={offering.description}
                                        icon={IconComponent ? <IconComponent /> : null}
                                        iconPosition="left"
                                    >

                                    </FlexiCard>
                                </div>

                            );
                        })}
                    </div>
                    <div className=" text-center mt-2 sm:mt-20">
                        <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                            Let’s Discuss
                            <Icons.BtnArrowBlue className={"ms-2"} />
                        </Link>
                    </div>
                </div>
            </section>


            <section className="bg-[url('/images/microservices.webp')] bg-no-repeat bg-cover bg-fixed py-16">
                <div className="container mx-auto p-3 2xl:p-0">
                    <div className={`${style.grid.base}  items-center `}>
                        <div className={`${style.grid.span(4)} `}>
                            <Icons.DatabaseServices className={"mb-4"} />
                            <h2 className="text-white">
                                Why Choose Seasia Infotech for Database Services?
                            </h2>
                        </div>
                        <div className={`${style.grid.span(1)} `} />
                        <div
                            className={`${style.grid.span(
                                7
                            )} backdrop-blur-[35px] shadow-2xl bg-blue/10 p-0 sm:p-12`}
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
                                                icon={IconComponent ? <IconComponent /> : null}
                                            />
                                        );
                                    })}
                                </div>
                                <div
                                    className={`${style.grid.span(
                                        6
                                    )} border-l border-white pl-0`}
                                >
                                    {features.map((feature, index) => {
                                        const IconComponent = Icons[feature.iconName];
                                        return (
                                            <FeatureList
                                                key={feature.id}
                                                title={feature.title}
                                                description={feature.description}
                                                icon={IconComponent ? <IconComponent /> : null}
                                            />
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
                <EveryNeed
                    title="Choose the Right Database Engagement Model"

                    items={needsData}
                />
                <div className=" text-center mt-2 sm:mt-20">
                    <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                        Book a Call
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
                        <div className={`${style.grid.span(5)} text-white  self-stretch`}>
                            <div className="sticky top-[200px]">
                                <h2>
                                    Tailored Database Solutions for Every Industry
                                </h2>
                                <Link className="btn btn-lg bg-white  btn-outline text-[#2C2C2C] mt-6 " href={"/industries"}>
                                    {" "}
                                    Explore more
                                    <Icons.BtnArrowBlue className={"ms-2 [&_path]:fill-[#337BFF]"} />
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
                    title="Client Stories & Success Cases"
                    linkText="Explore All Database Case Studies"
                    linkHref="/case-studies"
                    caseStudies={caseStudiesData}
                />
            </section>

            <HomePortfolioSection />

            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
                <Process
                    title="Our Database Services Workflow"
                    steps={stepsData}
                />
            </section>

            <AOSWrapper>
                <TechStackSection title='Technologies & Platforms We Work With' techStackData={technologiesPlatformsData} />
            </AOSWrapper>

            <section className="bg-[url('/images/bg-white.webp')] bg-no-repeat bg-cover bg-fixed py-16 px-3 2xl:px-0">
                <h2 className="text-center text-dark">Need help picking the <span className="text-primary"> right database stack?</span></h2>

                <div className="text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Request Technical Advisory
                        {" "}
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

            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover   py-20 px-3 2xl:px-0">
                <div className="container mx-auto">
                    <h2 className="text-center">Frequently asked questions</h2>
                    <FAQAccordion faqs={faqs} accordionName="my-accordion-3" />
                </div>
            </section>

            <section className="bg-[url('/images/bg-white.webp')] bg-no-repeat bg-cover bg-fixed py-16 px-3 2xl:px-0">
                <h2 className="text-center text-dark">Build Smarter <span className="text-primary"> Databases</span></h2>
                <p className="mt-5 mb-5 w-full 2xl:w-[60%] mx-auto text-center">Seasia Infotech delivers secure, agile, and future-ready Database Services from architecture design to managed support.</p>
                <div className="text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Talk to Our Experts
                        {" "}
                        <span className="text-primary">
                            <Icons.BtnArrow />
                        </span>
                    </Link>
                </div>
            </section>

        </main>
    );
}