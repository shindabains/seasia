import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import Link from "next/link";
import Image from "next/image";
import * as dataIcons from "../data/icon-shav.jsx";
import { Toolchain, caseStudiesData, } from "../data/cloud-infrastructure";
import { cicdService, chipsData, whyModernize, stepsData, whyModernize2, SuccessStories } from "../data/web3development";
import data from "../data/cloud-infrastructure";
import InnerBanner from "../components/InnerBanner";
import FeatureList from "../components/FeatureList";
import FlexiCard from "../components/FlexiCard";
import EngagementCard from "../components/EngagementCard";
import FAQAccordion from "../components/FAQAccordion";
import TrustedExcellence from "../components/TrustedExcellence";
import ProvedChips from "../components/ProvedChips";
import ProvenResults from "../components/ProvenResults";
import HomePortfolioSection from "../components/HomePortfolioSection";
import * as React from "react";
import Process from '../components/Process';
import BulletListedFlex from "../components/BulletListed-Flex";
import EveryNeed from "../components/EveryNeed";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";


const needsData = [
  {
    heading: "Full-Cycle Development",
    sections: [
      {
        badge: "Best Suited For",
        text: "Startups & Enterprises ",
      },
      {
        badge: "What You Get",
        text: "Complete delivery of applications from design to launch ",
      },
    ],
  },
  {
    heading: "Smart Contract Expertise ",
    sections: [
      {
        badge: "Best Suited For",
        text: "Projects needing blockchain logic ",
      },
      {
        badge: "What You Get",
        text: "Design, coding, testing, and auditing of smart contracts ",
      },

    ],
  },
  {
    heading: "Blockchain Consulting  ",
    sections: [
      {
        badge: "Best Suited For",
        text: "Companies new to the ecosystem  ",
      },
      {
        badge: "What You Get",
        text: "Strategy, feasibility study, and roadmap planning ",
      }
    ],
  },
  {
    heading: "Dedicated Developer Support ",
    sections: [
      {
        badge: "Best Suited For",
        text: "Businesses needing on-demand talent ",
      },
      {
        badge: "What You Get",
        text: "Flexible hiring with skilled developers ",
      },
    ],
  },
];

const faqs = [
  {
    question: "What is the cost of developing a Web3 app?",
    answer:
      "Costs vary based on complexity; contact us for a tailored quote.",
  },
  {
    question: "How do I hire a Web3 development team? ",
    answer:
      'Choose your engagement model and access vetted blockchain developers for end-to-end Web3 product development services.',
  },
  {
    question: "Is Seasia Infotech a reliable Web3 company?",
    answer:
      "Yes, with 100+ projects and proven expertise, we’re trusted by global clients.",
  },
  {
    question: "What platforms do Web3 developers work on?  ",
    answer:
      'Ethereum, Binance Smart Chain, Polygon, Solana, and others.',
  },
  {
    question: "How long does it take to build a dApp?",
    answer:
      "Typically, 3–6 months depending on features and integrations.",
  },

  {
    question: "Why should I choose Web3 over traditional apps?",
    answer:
      "Unlike legacy systems, Web3 ensures decentralization, transparency, user control, and security making it ideal for Web3 app development for startups.",
  },

];

export default function aiCognitiveTechnologies() {
  const webDevelopmentData = [
    {
      "category": "Blockchain Platforms",
      "items": [
        { "name": "Ethereum", "icon": "/images/icons/etherem.svg" },
        { "name": "Binance Smart Chain", "icon": "/images/icons/bsc.svg" },
        { "name": "Polygon", "icon": "/images/icons/polygon.svg" },
        { "name": "Solana", "icon": "/images/icons/solana.svg" }
      ]
    },
    {
      "category": "Programming Languages",
      "items": [
        { "name": "Solidity", "icon": "/images/icons/solidity.svg" },
        { "name": "Rust", "icon": "/images/icons/rust.svg" },
        { "name": "JavaScript", "icon": "/images/icons/javaScript.svg" },
        { "name": "TypeScript", "icon": "/images/icons/typescript.svg" }
      ]
    },
    {
      "category": "Frameworks & Tools",
      "items": [
        { "name": "Web3.js", "icon": "/images/icons/web3js.svg" },
        { "name": "Ethers.js", "icon": "/images/icons/ethersjs.svg" },
        { "name": "Hardhat", "icon": "/images/icons/hardhat.svg" },
        { "name": "Truffle", "icon": "/images/icons/truffle.svg" },
        { "name": "OpenZeppelin", "icon": "/images/icons/openZeppelin.svg" }
      ]
    },
    {
      "category": "Storage & Oracles",
      "items": [
        { "name": "IPFS", "icon": "/images/icons/ipfs.svg" },
        { "name": "Filecoin", "icon": "/images/icons/filecoin.svg" },
        { "name": "Chainlink", "icon": "/images/icons/chainlink.svg" }
      ]
    },
    {
      "category": "Wallets & APIs",
      "items": [
        { "name": "MetaMask", "icon": "/images/icons/metamask.svg" },
        { "name": "Infura", "icon": "/images/icons/infura.svg" },
        { "name": "Alchemy", "icon": "/images/icons/alchemy.svg" },
        { "name": "The Graph", "icon": "/images/icons/theGraph.svg" }
      ]
    }
  ]

  return (
    <main>
      {/* Section 1 starts */}
      <section className={style.bannerBack.base}>
        <div className="container mx-auto h-full flex items-center">
          <InnerBanner
            highlight=""
            title={
              <>
                Empowering Businesses <span className="text-[#337BFF] block"><span className="text-[#3B3B3B]">with</span> Next-Gen Web3 Innovation </span>
              </>
            }
            description="We are a leading Web3 development company helping businesses adopt decentralization with confidence. Our experts build secure and scalable dApps, smart contracts, NFT marketplaces, and blockchain integrations. We deliver tailored solutions backed by expertise in Solidity, Rust, and Ethereum ensuring performance, security, and growth from startups to enterprises.  "
            buttonText="Request Web3 Consultation "
            buttonIcon={<Icons.BtnArrowBlue />}
            redirectTo="/contact"
          />
        </div>
      </section>

      <section>
        <div className="container mx-auto p-10">
          <TrustedExcellence
            title={"Trusted Excellence"}
            items={[
              "100+ Successful Decentralized Projects Delivered",
              "Trusted Partner for Blockchain & Web3 Innovation",
              "Skilled in Solidity, Rust, Ethereum & More",
            ]}
          />
        </div>
      </section>

      <div
        className="bg-[url('/images/offeringbg.webp')]  bg-cover "
        style={{ backgroundPosition: "center" }}
      >
        <section
          className="container mx-auto backdrop-blur-lg   bg-white/10 -mt-10 py-16"
          style={{ backdropFilter: "blur(17.5px" }}
        >
          <h2 className="text-center mt-8 px-3 2xl:px-12">
            Comprehensive Web3 Development Services
          </h2>
          <div
            className={`${style.grid.base}  items-start mt-10 offerings-custom 2xl:px-16`}
            style={{ gap: "0" }}
          >
            {cicdService.map((cicdService, index) => {
              const IconComponent = dataIcons[cicdService.iconName];

              return (
                <div
                  className={`${style.grid.span(4)} items splendor`}
                  key={cicdService.id}
                >
                  <FlexiCard
                    title={cicdService.title}
                    description={cicdService.description}
                    icon={<IconComponent />}
                    iconPosition="left"
                  >
                  </FlexiCard>
                </div>
              );
            })}
          </div>

        </section>
        <section className="bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
          <div className="container mx-auto text-center">
            <div className="text-center ">
              <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                Launch Web3 with Us
                <Icons.BtnArrowBlue className={"ms-2"} />
              </Link>
            </div>
          </div>
        </section>
      </div>
      {/* Section 3 Ends */}

      {/* Section 4 Starts */}
      <section className="bg-[url('/images/modernization/web3-choose-bg.svg')] bg-no-repeat bg-cover bg-fixed py-20">
        <div className="container mx-auto">
          <div className={`${style.grid.base}  items-center`}>
            <div className={`${style.grid.span(4)} p-3 2xl:p-0`}>
              <dataIcons.whyChooseWeb2 />
              <h2 className="text-white">Why Choose Our Web3 Development Company?</h2>
              {/* <p className="text-white">Partner with us today to turn your Web3 vision into reality!</p> */}
            </div>
            <div className={`${style.grid.span(1)} `} />
            <div className={`${style.grid.span(7)}`}>
              <div className=" bg-[#0F193382] flex flex-col md:flex-row  items-center p-6 backdrop-blur-md ">
                <div
                  className={`flex flex-col w-full md:w-1/2 text-white !border-l-0`}
                  style={{ gap: "" }}
                >
                  {whyModernize.map((modernize, index) => {
                    const IconComponent = dataIcons[modernize.iconName];
                    return (
                      <div
                        className={`py-10 border border-white border-r-0 last:border-b-0 border-t-0 !px-0 md:border-l-0
  `}
                        key={index}
                      >
                        <BulletListedFlex
                          key={modernize.id}
                          title={modernize.title}
                          description={""}
                          icon={<IconComponent />}
                        >
                          {Array.isArray(modernize.description) ? (
                            <p className="list-disc pl-0">
                              {modernize.description.map((line, i) => (
                                <span key={i} className="text-white">{line}</span>
                              ))}
                            </p>
                          ) : (
                            <>    {item.description}</>
                          )}
                        </BulletListedFlex>
                      </div>
                    );
                  })}
                </div>

                <div
                  className={`flex  flex-col w-full md:w-1/2 text-white !border-l-0`}
                  style={{ gap: "0" }}
                >
                  {whyModernize2.map((modernize, index) => {
                    const IconComponent = dataIcons[modernize.iconName];
                    return (
                      <div
                        className={`border border-white border-t-0 border-r-0 last:border-b-0 py-10 !px-0 `}
                        key={index}
                      >
                        <BulletListedFlex
                          key={modernize.id}
                          title={modernize.title}
                          description={""}
                          icon={<IconComponent />}
                        >
                          {Array.isArray(modernize.description) ? (
                            <p className="list-disc pl-0">
                              {modernize.description.map((line, i) => (
                                <span key={i} className="text-white">{line}</span>
                              ))}
                            </p>
                          ) : (
                            <>    {item.description}</>
                          )}
                        </BulletListedFlex>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Section 4 Ends */}

      {/* Section 5 Starts */}
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <EveryNeed
          title="Engagement Models Tailored for Every Business"
          items={needsData}
        />
        <div className="text-center mt-12">
          <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>

            Let's Discuss Your Project
            <Icons.BtnArrowBlue className={"ms-2"} />
          </Link>
        </div>
      </section>
      {/* Section 5 Ends */}

      {/* Section 6 Starts */}
      <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
        <div className="container mx-auto">
          <div
            className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
              }`}
          >
            <div className={`${style.grid.span(5)} text-white   self-stretch`}>
              <div className="sticky top-[200px] px-10">
                <h2 >
                  Web3 Solutions Designed for Your Industry
                </h2>
                <p className="mb-4">Ready to explore Web3 for your industry?</p>
                <Link className="btn btn-lg bg-white  btn-outline text-[#2C2C2C] " href={"/industries"}>
                  {" "}
                  Let’s build it together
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
      {/* Section 6 Ends */}


      {/* Section 7 Starts */}
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover bg-fixed py-20">
        <ProvenResults
          title="Success Stories & Case Studies"
          linkText="VIew More"
          linkHref="/case-studies"
          caseStudies={SuccessStories}
        />
      </section>

      <HomePortfolioSection />

      {/* Section 8 Starts */}
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
        <Process
          title="How We Build Web3 Solutions"
          // subtitle="We follow a structured approach to deliver the best results for our clients."
          steps={stepsData}
        />
      </section>





      {/* Section 9 Starts */}
      <section className="bg-[url('/images/cta-bg.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Let’s take your Web3 project from <span className="text-primary"> Concept to Launch </span>
          </h2>

          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Request Consultation Today{" "}
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section>
      {/* Section 9 Ends */}

      <section>
        <AOSWrapper>
          <TechStackSection title='Technologies We Work With ' titleDescription="We utilize the best blockchain platforms, programming languages, and developer tools to deliver secure and scalable solutions." techStackData={webDevelopmentData} />
        </AOSWrapper>
      </section>
      {/* Section 8 Ends */}

      {/* Section 10 Starts */}
      <section className="cotainer mx-auto ">
        <WhatTheySay />
      </section>
      {/* Section 10 Ends */}

      {/* Section 11 Starts */}
      <section className="container mx-auto ">
        <InsightsResources />
      </section>
      {/* Section 11 Ends */}

      <div className={style.spacer.base}></div>
      {/* Section 12 Starts */}
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover   py-20 px-3 2xl:px-0">
        <div className="container mx-auto">
          <h2 className="text-center">Frequently asked questions</h2>
          <FAQAccordion faqs={faqs} accordionName="my-accordion-3" />
        </div>
      </section>
      {/* Section 12 Ends */}

      {/* Section 13 Starts */}
      <section className=" bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Hire Expert Web3 <span className="text-primary"> Developers and Accelerate Innovation </span>
          </h2>
          <p className="mt-5 mb-5 w-full 2xl:w-[60%] mx-auto">
            Partner with our expert team to build secure and scalable decentralized solutions, including dApps, smart contracts, and NFT marketplaces. We offer affordable services tailored to your needs.
          </p>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Contact Our Web3 Experts{" "}
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section>
      {/* Section 13 Starts */}

    </main>
  );
}


