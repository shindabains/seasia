import * as style from "../components/primitives/common";
import Link from "next/link";
import * as Icons from "../components/icons";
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
import Keyhighlight from "../components/Keyhighlight";
import ProvenResults from "../components/ProvenResults";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
// export const metadata = {
//     title: "Blockchain Consulting Company - Seasia Infotech",
//     description: "Seasia blockchain development services support organizations to move to real-world blockchain experiences which bring clear value to the businesses.",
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
} from "../data/blockchain-application-experts"

// 27
export default function ArtificialIntelligenceConsulting() {
    const blockchainTechStackData = [
        {
            category: "Blockchain Platforms",
            items: [
                { name: "Ethereum", icon: "/images/icons/etherem.svg" },
                { name: "Hyperledger", icon: "/images/icons/hyperledger.svg" },
                { name: "Polygon", icon: "/images/icons/polygon.svg" },
                { name: "BNB Chain", icon: "/images/icons/bnbChain.svg" },
                { name: "Solana", icon: "/images/icons/solana.svg" },
                { name: "Avalanche", icon: "/images/icons/avalanche.svg" },
                { name: "Corda", icon: "/images/icons/corda.svg" },
            ],
        },
        {
            category: "Smart Contract Languages",
            items: [
                { name: "Solidity", icon: "/images/icons/solidity.svg" },
                { name: "Vyper", icon: "/images/icons/vyper.svg" },
                { name: "Rust", icon: "/images/icons/rust.svg" },
                { name: "Go", icon: "/images/icons/go.svg" },
                { name: "Chaincode", icon: "/images/icons/chaincode.svg" },
            ],
        },
        {
            category: "Wallets & Protocols",
            items: [
                { name: "MetaMask", icon: "/images/icons/metamask.svg" },
                { name: "WalletConnect", icon: "/images/icons/walletConnect.svg" },
                { name: "Trust Wallet", icon: "/images/icons/trustWallet.svg" },
                { name: "Ledger", icon: "/images/icons/ledger.svg" },
                { name: "IPFS", icon: "/images/icons/ipfs.svg" },
            ],
        },
        {
            category: "DevOps & Cloud",
            items: [
                { name: "", icon: "/images/icons/aws.svg" },
                { name: "GCP", icon: "/images/icons/googleCloud.svg" },
                { name: "Docker", icon: "/images/icons/docker.svg" },
                { name: "Kubernetes", icon: "/images/icons/kubernetes.svg" },
                { name: "Terraform", icon: "/images/icons/terraform.svg" },
                { name: "Jenkins", icon: "/images/icons/jenkins.svg" },
            ],
        },
        {
            category: "Security & Audits",
            items: [
                { name: "CertiK", icon: "/images/icons/certik.svg" },
                { name: "OpenZeppelin", icon: "/images/icons/openZeppelin.svg" },
                { name: "MythX", icon: "/images/icons/mythx.svg" },
                { name: "Slither", icon: "/images/icons/slither.svg" },
            ],
        },
        {
            category: "Integration Tools",
            items: [
                { name: "The Graph", icon: "/images/icons/theGraph.svg" },
                { name: "Chainlink", icon: "/images/icons/chainlink.svg" },
                { name: "Moralis", icon: "/images/icons/moralis.svg" },
                { name: "Firebase", icon: "/images/icons/firebase.svg" },
                { name: "", icon: "/images/icons/rest.svg" },
                { name: "GraphQL APIs", icon: "/images/icons/graphQl.svg" },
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
                            <>Transform Your<br></br> Business with
                                <span className="text-primary"> Blockchain Development Services</span>
                            </>
                        }
                        description="Seasia Infotech delivers secure and versatile Blockchain Development Services that help startups and enterprises build transparent, decentralized, and future-ready solutions.  We create custom blockchain platforms that streamline processes from strategy to deployment and ensures data integrity, and drive innovation across industries."
                        buttonText="Discuss Blockchain Idea"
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
                            "100+ Blockchain Projects Delivered",
                            "Trusted by Startups & Enterprises",
                            "Blockchain Verified",
                        ]}
                    />
                </div>
            </section>


            <section className="container mx-auto backdrop-blur-lg bg-white/10 py-4 offering-sec my-[80px] relative overflow-visible" style={{ boxShadow: '0px 4px 14px 0px #0000000A' }}>

                <div className="relative z-10 mb-5">
                    <h2 className="text-center mt-8 px-3 2xl:p-0">Blockchain Development Services We Offer</h2>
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
                            Discuss Blockchain Project
                            <Icons.BtnArrowBlue className={"ms-2"} />
                        </Link>
                    </div>
                </div>
            </section>


            <section className="bg-[url('/images/block.webp')] bg-no-repeat bg-cover bg-fixed py-16">
                <div className="container mx-auto p-3 2xl:p-0">
                    <div className={`${style.grid.base}  items-center `}>
                        <div className={`${style.grid.span(4)} `}>
                            <Icons.BlockchainMicro className={"mb-4"} />
                            <h2 className="text-white">
                                What Makes Seasia a Trusted Blockchain Development Company?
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
                                    )} xl:border-l border-white border-t xl:border-t-0 pl-0`}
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
                    title="Flexible Engagement Models for Blockchain Projects"

                    items={needsData}
                />
                <div className=" text-center mt-2 sm:mt-20">
                    <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                        Discuss Blockchain Project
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
                            <div className="sticky top-[200px] px-4">
                                <h2 className="mb-5 lg:pe-18 lg:me-10">
                                    Industry-Specific Blockchain Development Services
                                </h2>
                                <Link className="btn btn-lg bg-white  btn-outline text-[#2C2C2C] mt-6 " href={"/industries"}>
                                    {" "}
                                    Explore more
                                    <Icons.BtnArrowBlue className={"ms-2 [&_path]:fill-[#337BFF]"} />
                                </Link>
                            </div>
                        </div>

                        <div className={`${style.grid.span(7)} text-white`}>
                            <ProvedChips data={chipsData} />
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover bg-fixed py-20">
                <ProvenResults
                    title="Client Stories & Blockchain Case Studies"
                    linkText="View More"
                    linkHref="/case-studies"
                    caseStudies={caseStudiesData}
                />
            </section>

            <HomePortfolioSection />

            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
                <Process
                    title="Our Blockchain Development Process"
                    steps={stepsData}
                />
                <div className=" text-center mt-2 sm:mt-20">
                    <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                        Explore Solutions
                        <Icons.BtnArrowBlue className={"ms-2"} />
                    </Link>
                </div>
            </section>


            <AOSWrapper>
                <TechStackSection title='Technologies & Platforms We Work With' techStackData={blockchainTechStackData} />
            </AOSWrapper>

            <section className="bg-[url('/images/bg-white.webp')] bg-no-repeat bg-cover bg-fixed py-16 px-3 2xl:px-0">
                <h2 className="text-center text-dark">Need Help Choosing The <span className="text-primary"> Right Stack?</span></h2>

                <div className="text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Book a Consult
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
                <h2 className="text-center text-dark">Ready to Build A <span className="text-primary"> Future with Blockchain?</span></h2>
                <p className="mt-5 mb-5 w-full 2xl:w-[60%] mx-auto text-center">DeFi, NFTs, and enterprise automation powered by Seasia’s expertise in creating secure, future-ready digital ecosystems.</p>
                <div className="text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Talk to Our experts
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