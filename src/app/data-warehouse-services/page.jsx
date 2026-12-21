import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import * as Icon from "../components/customicon";
import Link from "next/link";
import Image from "next/image";
import WhatTheySay from "../components/WhatTheySay";
import InnerBanner from "../components/InnerBanner";
import FeatureList from "../components/FeatureList";
import FlexiCard from "../components/FlexiCard";
import ProvedChips from "../components/ProvedChips";
import TrustedExcellence from "../components/TrustedExcellence";
import Process from '../components/Process';
import FAQAccordion from "../components/FAQAccordion";
import EveryNeed from "../components/EveryNeed";
import InsightsResources from "../components/InsightsResources";
import ProvenResults from "../components/ProvenResults";
import HomePortfolioSection from "../components/HomePortfolioSection";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
import {
    chipsData,
    stepsData,
    features,
    features2,
    offerings,
    faqs,
    caseStudiesData,
    needsData,
} from "../data/warehouse"

//57
// export const metadata = {
//     title: "Data Warehouse Services - Seasia Infotech",
//     description: "We help businesses with Data Warehousing Services to organize, optimize, and manage their data for better insights and smarter decisions.",
// };


export default function ArtificialIntelligenceConsulting() {
    const techStackDataWarehouseData = [
        {
            category: "Cloud Platforms",
            items: [
                { name: "Snowflake", icon: "/images/icons/snowFlake.svg" },
                { name: "AWS Redshift", icon: "/images/icons/awsRedshift.svg" },
                { name: "BigQuery", icon: "/images/icons/bigQuery.svg" },
                { name: "Azure Synapse", icon: "/images/icons/azureSynapse.svg" },
            ],
        },
        {
            category: "ETL Tools",
            items: [
                { name: "Talend", icon: "/images/icons/talend.svg" },
                { name: "Airflow", icon: "/images/icons/airFlow.svg" },
                { name: "Informatica", icon: "/images/icons/infomatica.svg" },
                { name: "Azure Data Factory", icon: "/images/icons/azureDataFactory.svg" },
                { name: "AWS Glue", icon: "/images/icons/awsGlue.svg" },
                { name: "Google Cloud", icon: "/images/icons/googleCloud.svg" },
                { name: "Dataflow", icon: "/images/icons/dataflow.svg" },
            ],
        },
        {
            category: "Databases",
            items: [
                { name: "PostgreSQL", icon: "/images/icons/postgresql.svg" },

                { name: "", icon: "/images/icons/oracle.svg" },
                { name: "MongoDB", icon: "/images/icons/mongodb.svg" },
                { name: 'MySQL', icon: "/images/icons/mySql.svg" }
            ],
        },
        {
            category: "BI Tools",
            items: [
                { name: "Power BI", icon: "/images/icons/powerBi.svg" },
                { name: "Tableau", icon: "/images/icons/tableau.svg" },
                { name: "Google Looker Studio", icon: "/images/icons/googleLockerStudio.svg" },
            ],
        },
        {
            category: "Big Data",
            items: [
                { name: "Hadoop", icon: "/images/icons/hadoop.svg" },
                { name: "Spark", icon: "/images/icons/spark.svg" },
                { name: "Kafka", icon: "/images/icons/kafka.svg" },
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
                                Unlock Growth with <br /> Scalable
                                <span className="text-primary"> Enterprise Data Warehousing</span>
                            </>
                        }
                        description="Transform your data into a strategic asset with our proven expertise in building high-performance, enterprise-grade data platforms. Our secure and scalable solutions enable real-time decision-making and enhance business agility at every level whether your infrastructure is cloud-based, on-premises, or hybrid."
                        buttonText="Book Your Free Consult"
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
                            "20+ years in large-scale data warehousing",
                            "Certified consultants delivering results",
                            "Smooth integration with BI, legacy, and cloud systems",

                        ]}
                    />
                </div>
            </section>


            <section className="container mx-auto backdrop-blur-lg bg-white/10 py-4 offering-sec mt-[80px] relative overflow-visible" >

                <div className="relative z-10">
                    <h2 className="sm:text-center mt-8 px-3 2xl:p-0">Data Warehouse Services We Offer</h2>
                    <p className="sm:text-center ">Explore a full spectrum of data warehouse services designed to support smarter decisions and scalable growth.</p>
                    <div
                        className={`${style.grid.base}  items-start mt-10 offerings-custom mb-15`}
                        style={{ gap: "0" }}
                    >
                        {offerings.map((offering, index) => {
                            const IconComponent = Icons[offering.iconName];
                            return (
                                <div className={`${style.grid.span(4)} items`} key={offering.id}>
                                    <FlexiCard
                                        title={offering.title}
                                        description={offering.description}
                                        icon={IconComponent ? <IconComponent /> : null}
                                        iconPosition="left"
                                    />
                                </div>
                            );
                        })}
                    </div>

                </div>

            </section>
            <div className="text-center mt-2 mb-[80px]">
                <Link href="/contact" className="btn bg-white  btn-outline">
                    Start Your journey
                    <span className="text-primary">
                        <Icons.BtnArrow />
                    </span>
                </Link>
            </div>


            <section className="bg-[url('/images/warehouse-bg.webp')] bg-no-repeat bg-cover bg-fixed py-16">
                <div className="container mx-auto p-3 2xl:p-0">
                    <div className={`${style.grid.base}  items-center `}>
                        <div className={`${style.grid.span(4)} `}>
                            <Icons.WareHouse className={"mb-4"} />
                            <h2 className="text-white">
                                The Seasia Infotech Advantage
                            </h2>
                        </div>
                        <div className={`${style.grid.span(1)} `} />
                        <div
                            className={`${style.grid.span(
                                7
                            )} backdrop-blur-[35px] bg-[#0F193382] shadow-2xl bg-blue/10 p-0 2xl:p-12`}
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



            <section className="bg-[url('/images/engagement-bg.webp')] bg-no-repeat py-20 px-3 2xl:px-0" style={{ backgroundSize: "100% 100%" }}>
                <EveryNeed
                    title="Flexible Engagement Models Tailored to Your Data Warehouse Needs"

                    items={needsData}
                />
                <div className="text-center  mt-16">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Talk Your Strategy
                        <span className="text-primary">
                            <Icons.BtnArrow />
                        </span>
                    </Link>
                </div>
            </section>



            <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
                <div className="container mx-auto">
                    <div
                        className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                            }`}
                    >
                        <div className={`${style.grid.span(5)} text-white   self-stretch`}>
                            <div className="sticky top-[200px] ">
                                <h2 >
                                    Industry-Specific Data Warehouse Solutions
                                </h2>
                                <p className="sm:max-w-[80%]">Seasia Infotech delivers industry-focused data warehouse solutions built on platforms like Snowflake, BigQuery, Redshift, and integrated with leading BI tools such as Power BI, Google Looker Studio, and Tableau </p>
                                <Link
                                    className="flex mt-5 max-w-fit btn btn-lg bg-white btn-outline text-[#2C2C2C]"
                                    href="/industries"
                                >
                                    See all Industries
                                    <Icons.BtnArrowBlue className="ms-2" />
                                </Link>
                            </div>
                        </div>
                        <div className={`${style.grid.span(7)} text-white sm:ml-40`}>
                            <ProvedChips data={chipsData} />
                        </div>
                    </div>
                </div>
            </section>
            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover bg-fixed py-20">
                <ProvenResults
                    title="Client Stories & Case Studies"
                    linkText="View Case Studies"
                    linkHref="/case-studies"
                    caseStudies={caseStudiesData}
                />
            </section>
            <HomePortfolioSection />
            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
                <Process
                    title="Our Data Warehouse Development Process"
                    subtitle=""
                    steps={stepsData}
                />
            </section>


            <AOSWrapper>
                <TechStackSection title='Technological Ecosystem' techStackData={techStackDataWarehouseData} />
            </AOSWrapper>

            <section className="bg-[url('/images/faqBack.webp')]  bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
                <div className="container mx-auto text-center">
                    <h2>
                        Need help choosing the
                        <span className="text-primary"> right data warehouse stack?</span>

                    </h2>

                    <div className="text-center mt-12">
                        <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                            {" "}
                            Request Tech Advisory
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

            <section className="bg-[url('/images/bg-white.webp')] bg-no-repeat bg-cover bg-fixed py-16 px-3 2xl:px-0">
                <h2 className="text-center text-dark">Ready to Transform Your Data into<span className="text-primary ms-2">  Strategic Growth?</span></h2>
                <p className="sm:text-center mx-auto max-w-5xl">Partner with our experts to build scalable, secure, and high-performance data warehouse solutions tailored for your business.</p>
                <div className="text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Talk to Our Experts
                        <span className="text-primary">
                            <Icons.BtnArrow />
                        </span>
                    </Link>
                </div>
            </section>

        </main>
    );
}