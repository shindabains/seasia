import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import Link from "next/link";
import Image from "next/image";
import HomePortfolioSection from "../components/HomePortfolioSection";
import InnerBanner from "../components/InnerBanner";
import FeatureList from "../components/FeatureList";
import FlexiCard from "../components/FlexiCard";
import ProvedChips from "../components/ProvedChips";
import ProvenResults from "../components/ProvenResults";
import TrustedExcellence from "../components/TrustedExcellence";
import Process from '../components/Process';
import FAQAccordion from "../components/FAQAccordion";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import {
    chipsData,
    caseStudiesData,
    stepsData,
    features,
    features2,
    offerings,
    faqs,
} from "../data/infrastructure-services"
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
// Update metadata for infrastructure services
//  const metadata = {
//     title: "Infrastructure Services | Seasia",
//     description: "Seasia delivers robust infrastructure solutions for enterprises, enabling secure, scalable, and efficient IT operations.",
// };

export default function InfrastructureServices() {
    const techStackInfrastructureData = [
        {
            category: "Cloud Platforms",
            items: [
                { name: "", icon: "/images/icons/aws.svg" },
                { name: "Azure", icon: "/images/icons/azure.svg" },
                { name: "Google Cloud Platform", icon: "/images/icons/googleCloud.svg" },
                { name: "IBM Cloud", icon: "/images/icons/ibmCloud.svg" },
            ],
        },
        {
            category: "Networking & Security",
            items: [
                { name: "", icon: "/images/icons/cisco.svg" },
                { name: "Fortinet", icon: "/images/icons/fortinet.svg" },
                { name: "", icon: "/images/icons/juniper.svg" },
                { name: "Palo Alto Networks", icon: "/images/icons/palo.svg" },
            ],
        },
        {
            category: "Virtualization",
            items: [
                { name: "VMware", icon: "/images/icons/vmWare.svg" },
                { name: "Hyper-V", icon: "/images/icons/windows.svg" },
                { name: "Proxmox", icon: "/images/icons/proxmox.svg" },
                { name: "", icon: "/images/icons/citrix.svg" },
            ],
        },
        {
            category: "Automation & DevOps",
            items: [
                { name: "Ansible", icon: "/images/icons/ansible.svg" },
                { name: "Terraform", icon: "/images/icons/terraform.svg" },
                { name: "Kubernetes", icon: "/images/icons/kubernetes.svg" },
                { name: "Jenkins", icon: "/images/icons/jenkins.svg" },
                { name: "Docker", icon: "/images/icons/docker.svg" },
            ],
        },
        {
            category: "Data Center Solutions",
            items: [
                { name: "", icon: "/images/icons/dellEmc.svg" },
                { name: "", icon: "/images/icons/hpe.svg" },
                { name: "NetApp", icon: "/images/icons/netApp.svg" },
                { name: "", icon: "/images/icons/hitachi.svg" },
            ],
        },
        {
            category: "Monitoring Tools",
            items: [
                { name: "", icon: "/images/icons/nagios.svg" },
                { name: "", icon: "/images/icons/zabbix.svg" },
                { name: "SolarWinds", icon: "/images/icons/solarWinds.svg" },
                { name: "Prometheus", icon: "/images/icons/prometheus.svg" },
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
                                <span>Trusted Infrastructure Services for the</span>
                                <span className="text-primary ms-3">Digital Enterprise</span>
                            </>
                        }
                        description="Power your growth with reliable, secure, and performance-driven infrastructure services built for startups and scaled for global enterprises."
                        buttonText="Request Infrastructure Services"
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
                            "20+ Years Of Digital Engineering Expertise",
                            "Trusted By Enterprises In 36+ Countries",
                            "ISO 27001 & CMMI Level 5 Certified",
                        ]}
                    />
                </div>
            </section>

            <section className="container mx-auto backdrop-blur-lg bg-white/10 py-4 offering-sec my-[80px] relative overflow-visible" style={{ boxShadow: '0px 4px 14px 0px #0000000A' }}>
                <div className="relative z-10">
                    <h2 className="2xl:text-center mt-8 px-3 2xl:p-0">Infrastructure Services We Offers</h2>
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
                                        icon={<IconComponent />}
                                        iconPosition="left"
                                    />
                                </div>
                            );
                        })}
                    </div>
                    <div className="text-center mt-12 mb-12">
                        <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                            {" "}
                            Discuss Your Infrastructure
                            <Icons.BtnArrowBlue className={"ms-2"} />
                        </Link>
                    </div>
                </div>
            </section>

            <section className="bg-[url('/images/backsroll.webp')] bg-no-repeat bg-cover bg-fixed py-16">
                <div className="container mx-auto p-3 2xl:p-0">
                    <div className={`${style.grid.base}  items-center `}>
                        <div className={`${style.grid.span(4)} `}>
                            <Icons.AiSeasia className={"mb-4"} />
                            <h2 className="text-white">
                                Why Seasia Infotech is Your Trusted Infrastructure Partner?
                            </h2>
                        </div>
                        <div className={`${style.grid.span(1)} `} />
                        <div
                            className={`${style.grid.span(
                                7
                            )} backdrop-blur-lg shadow-2xl bg-blue/10 p-0 2xl:p-12`}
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
                                    )} border-l border-white pl-0`}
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

            {/* <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
                <Process
                    title="Our Proven Infrastructure Development Framework"
                    steps={stepsData}
                />
            </section> */}

            {/* Engagement Models Section */}
            <section className="relative w-full py-20 bg-[url('/images/bgimage.webp')] bg-no-repeat bg-cover">
                <div className="container mx-auto">
                    <h2 className="text-center text-3xl md:text-4xl font-bold mb-16">Scalable Infrastructure Engagement Options for Your Growth</h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

                        {/* Infrastructure Consulting */}
                        <div className="rounded-xl shadow-lg px-8 py-[60px] flex flex-col items-center text-center bg-white/40 backdrop-blur-[17.5px] border border-[#CDCDCD]">
                            <h6 className="font-semibold text-[22px] leading-[34px] mb-4 min-h-[68px]">Infrastructure Consulting</h6>
                            <img src="/images/longarrow.webp" alt="Arrow Down" className="mx-auto my-2 h-20" />
                            <div className="bg-[#2563eb] text-white rounded-md px-4 py-1 mb-3 text-sm font-medium">Ideal For</div>
                            <p className="mb-3 text-gray-700">Businesses seeking strategic guidance</p>
                            <img src="/images/longarrow.webp" alt="Arrow Down" className="mx-auto my-2 h-20" />
                            <div className="bg-[#2563eb] text-white rounded-md px-4 py-1 mb-3 text-sm font-medium">What's Includes</div>
                            <p className="text-gray-700">Assessment, architecture design, and migration roadmap</p>
                        </div>

                        {/* Full-Cycle Infrastructure Management */}
                        <div className="rounded-xl shadow-lg px-8 py-[60px] flex flex-col items-center text-center bg-white/40 backdrop-blur-[17.5px] border border-[#CDCDCD]">
                            <h6 className="font-semibold text-[22px] leading-[34px] mb-4 min-h-[68px]">Full-Cycle Infrastructure Management</h6>
                            <img src="/images/longarrow.webp" alt="Arrow Down" className="mx-auto my-2 h-20" />
                            <div className="bg-[#2563eb] text-white rounded-md px-4 py-1 mb-3 text-sm font-medium">Ideal For</div>
                            <p className="mb-3 text-gray-700">Enterprises needing ongoing performance & security</p>
                            <img src="/images/longarrow.webp" alt="Arrow Down" className="mx-auto my-2 h-20" />
                            <div className="bg-[#2563eb] text-white rounded-md px-4 py-1 mb-3 text-sm font-medium">What's Includes</div>
                            <p className="text-gray-700">Deployment, monitoring, optimization, and upgrades</p>
                        </div>

                        {/* Dedicated Infrastructure Teams */}
                        <div className="rounded-xl shadow-lg px-8 py-[60px] flex flex-col items-center text-center bg-white/40 backdrop-blur-[17.5px] border border-[#CDCDCD]">
                            <h6 className="font-semibold text-[22px] leading-[34px] mb-4 min-h-[68px]">Dedicated Infrastructure Teams</h6>
                            <img src="/images/longarrow.webp" alt="Arrow Down" className="mx-auto my-2 h-20" />
                            <div className="bg-[#2563eb] text-white rounded-md px-4 py-1 mb-3 text-sm font-medium">Ideal For</div>
                            <p className="mb-3 text-gray-700">Large organizations scaling operations</p>
                            <img src="/images/longarrow.webp" alt="Arrow Down" className="mx-auto my-2 h-20" />
                            <div className="bg-[#2563eb] text-white rounded-md px-4 py-1 mb-3 text-sm font-medium">What's Includes</div>
                            <p className="text-gray-700">Extended team of skilled engineers, network architects, and cloud specialists</p>
                        </div>

                        {/* Maintenance & Support */}
                        <div className="rounded-xl shadow-lg px-8 py-[60px] flex flex-col items-center text-center bg-white/40 backdrop-blur-[17.5px] border border-[#CDCDCD]">
                            <h6 className="font-semibold text-[22px] leading-[34px] mb-4 min-h-[68px]">Maintenance & Support</h6>
                            <img src="/images/longarrow.webp" alt="Arrow Down" className="mx-auto my-2 h-20" />
                            <div className="bg-[#2563eb] text-white rounded-md px-4 py-1 mb-3 text-sm font-medium">Ideal For</div>
                            <p className="mb-3 text-gray-700">Businesses with existing infrastructure</p>
                            <img src="/images/longarrow.webp" alt="Arrow Down" className="mx-auto my-2 h-20" />
                            <div className="bg-[#2563eb] text-white rounded-md px-4 py-1 mb-3 text-sm font-medium">What's Includes</div>
                            <p className="text-gray-700">24/7 monitoring, updates, incident response, and performance tuning</p>
                        </div>

                    </div>

                    <div className="flex justify-center mx-auto align-items-center">
                        <Link href="/contact" className="btn bg-white  btn-outline mt-[80px] d-flex justify-center mx-auto align-items-center">
                            Choose Right Model{" "}
                            <span className="text-primary ms-4">
                                <Icons.BtnArrow />
                            </span>
                        </Link>
                    </div>
                </div>
            </section>


            <div className={style.spacer.base}></div>
            <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
                <div className="container mx-auto">
                    <div
                        className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                            }`}
                    >
                        <div className={`${style.grid.span(5)} text-white   self-stretch`}>
                            <div className="sticky top-[200px]">
                                <h2 >
                                    Industry Applications of Infrastructure Services


                                </h2>
                                <Link className="btn btn-lg bg-white  btn-outline text-black sm:mt-4" href={"/industries"}>
                                    {" "}
                                    View All Industries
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
                    title="Client Stories"
                    linkText="View Our Stories"
                    linkHref="/case-studies"
                    caseStudies={caseStudiesData}
                />
            </section>
            <HomePortfolioSection />
            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
                <Process
                    title="Our Infrastructure Services Process"
                    subtitle=""
                    steps={stepsData}
                />
            </section>

            <AOSWrapper>
                <TechStackSection title='Tools & Platforms We Use' techStackData={techStackInfrastructureData} />
            </AOSWrapper>

            <section className="bg-[url('/images/bg-white.webp')] bg-no-repeat bg-cover bg-fixed py-16 px-3 2xl:px-0">
                <div className="text-center  ">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Let’s Discuss the Right Stack for You  {" "}
                        <span className="text-primary">
                            <Icons.BtnArrow />
                        </span>
                    </Link>
                </div>
            </section>
            <div className={style.spacer.base}></div>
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
                <h2 className="text-center text-dark">Transform Your<span className="text-primary ms-2"> IT Infrastructure Today</span></h2>
                <div className="text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Talk to Experts{" "}
                        <span className="text-primary">
                            <Icons.BtnArrow />
                        </span>
                    </Link>
                </div>
            </section>

        </main>
    );
}