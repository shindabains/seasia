import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import * as Icon from "../data/icons";
import Link from "next/link";
import Image from "next/image";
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
import InsightsResources from "../components/InsightsResources";
import WhatTheySay from "../components/WhatTheySay";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
// export const metadata = {
//   title: "Penetration Testing Services | Zero Trust Security - Seasia",
//   description: "Seasia offers penetration testing services and zero trust security to detect vulnerabilities, verify access, and protect businesses from cyber threats.",
// };
//21page
import {
  chipsData,
  caseStudiesData,
  stepsData,
  keyHighlight,
  features,
  offerings,
  faqs,
  needsData,
  features2,
} from "../data/penetartion-testing"
export default function aiCognitiveTechnologies() {
  const techStackPenetrationTestingData = [
    {
      category: "Penetration Testing",
      items: [
        { name: "Burp Suite", icon: "/images/icons/burpSuite.svg" },
        { name: "Metasploit", icon: "/images/icons/metasploit.svg" },
        { name: "Nessus", icon: "/images/icons/nessus.svg" },
        { name: "Nmap", icon: "/images/icons/nmap.svg" },
      ],
    },
    {
      category: "Cloud Security",
      items: [

        { name: "AWS Inspector", icon: "/images/icons/awsInspector.svg" },
        { name: "Microsoft Defender", icon: "/images/icons/microsoftDefender.svg" },
        { name: "Prisma Cloud", icon: "/images/icons/primsaCloud.svg" },
      ],
    },
    {
      category: "Zero Trust Platforms",
      items: [
        { name: "Okta", icon: "/images/icons/okta.svg" },
        { name: "Zscaler", icon: "/images/icons/zscaler.svg" },
        { name: "Palo Alto", icon: "/images/icons/paloAlto.svg" },
        { name: "Illumio", icon: "/images/icons/illumio.svg" },
      ],
    },
    {
      category: "Analytics & Reporting",
      items: [
        { name: "", icon: "/images/icons/splunk.svg" },
        { name: "ELK", icon: "/images/icons/elk.svg" },
        { name: "Qualys", icon: "/images/icons/qualys.svg" },
        { name: "Tenable", icon: "/images/icons/tenable.svg" },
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
                Penetration Testing & <br />Zero
                <span className="text-primary mx-3">Trust Security</span>
                for Uncompromised Protection
              </>
            }
            description="Proactively secure every layer of your infrastructure: on-prem, cloud, mobile, and remote with Seasia’s penetration testing services and Zero Trust Architecture. "
            buttonText="Get Free Consultation"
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
              "Trusted by Global Enterprises",
              "ISO 27001 | SOC 2 | GDPR Compliant",
              "99.99% Platform Uptime & Security Assurance",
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
            What We Offer: <br />
            Pen Testing & Zero Trust Services
          </h2>
          <div
            className={`${style.grid.base}  items-start mt-10 offerings-custom 2xl:px-16`}
            style={{ gap: "0" }}
          >
            {offerings.map((offering, index) => {
              const IconComponent = Icon[offering.iconName];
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
          <div className="text-center mt-24">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Choose Right Pen Testing
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </section>
      </div>

      <section className="bg-[url('/images/pen1.webp')] bg-no-repeat bg-cover bg-fixed py-16">
        <div className="container mx-auto p-3 2xl:p-0">
          <div className={`${style.grid.base}  items-center `}>
            <div className={`${style.grid.span(4)} `}>
              <Icons.CloudSecure className={"mb-4"} />
              <h2 className="text-white">
                Why Choose Seasia Infotech for Pen Testing & Zero Trust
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
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <EveryNeed
          title="Flexible Engagement Models for Every Need "
          subtitle=""

          items={needsData}
        />
        <div className="text-center mt-24">

        </div>
      </section>
      <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
        <div className="container mx-auto">
          <div
            className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
              }`}
          >
            <div className={`${style.grid.span(5)} text-white   self-stretch`}>
              <div className="sticky top-[200px]">
                <h2 >
                  High-Impact Use <br /> Cases Across Industries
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

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
        <div className="container mx-auto">
          <h2>Client Success Stories</h2>

          <div className=" grid grid-cols-2 mt-4">
            <p>
              “Seasia’s pen-testing team helped us eliminate over 80 high-risk vulnerabilities before launch, exactly why we needed the best penetration testing services for enterprises.”    — CTO, FinTech Startup
            </p>
            <div className=" text-end">
              <Link className="btn btn-lg bg-white  btn-outline  " href={"/case-study"}>
                {" "}
                View More
                <Icons.BtnArrowBlue className={"ms-2"} />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <HomePortfolioSection />
      <div className={style.spacer.base}></div>
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
        <Process
          title="Our Security Testing Process  "
          subtitle=""
          steps={stepsData}
        />
      </section>
      <section className="py-16 px-3  2xl:px-0">
        <div className="container mx-auto flex flex-col md:flex-row md:items-center">
          <h2 className="font-bold md:w-1/4 mb-8 md:mb-0">
            Key Highlights
          </h2>
          <div className="md:w-3/4">
            <div className={`${style.flexGridKey.base}`}>
              {keyHighlight.map((item, index) => (
                <Keyhighlight isTwoCards={true} key={index} {...item} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <AOSWrapper>
        <TechStackSection title='Tools & Technology Stack We Leverage' techStackData={techStackPenetrationTestingData} />
      </AOSWrapper>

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

      <section className=" bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Secure Your Future with{" "}
            <span className="text-primary"> Pen Testing & Zero Trust </span>

          </h2>
          <p className="mt-5 mb-5 w-full sm:w-[80%] mx-auto">
            Still wondering whether your business needs penetration testing or how Zero Trust can secure your mobile applications?  Let’s connect and turn those questions into measurable security wins today.
          </p>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Talk to Our Experts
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
