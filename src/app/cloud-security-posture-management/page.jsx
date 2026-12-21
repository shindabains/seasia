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
//   title: "Cloud Security Posture Management - CSPM Solutions ",
//   description: "Explore how Cloud Security Posture Management (CSPM) solutions ensure visibility, risk detection, and compliance across cloud environments.",
// };
//20page
import {
  chipsData,
  caseStudiesData,
  stepsData,
  features,
  offerings,
  needsData,
  faqs,
  features2,
} from "../data/cspm-data";
export default function aiCognitiveTechnologies() {
  const techStackCloudSecurityData = [
    {
      category: "Cloud Security",
      items: [
        { name: "AWS Security Hub", icon: "/images/icons/awsSecurity.svg" },
        { name: "Azure Defender", icon: "/images/icons/azureDefender.svg" },
        { name: "GCP Security", icon: "/images/icons/gcpSecurity.svg" },
        { name: "Command Center", icon: "/images/icons/commandCenter.svg" },
      ],
    },
    {
      category: "Infrastructure as Code",
      items: [
        { name: "Terraform", icon: "/images/icons/terraform.svg" },
        { name: "CloudFormation", icon: "/images/icons/cloudFoundation.svg" },
        { name: "Pulumi", icon: "/images/icons/pulumi.svg" },
      ],
    },
    {
      category: "CI/CD",
      items: [
        { name: "GitHub", icon: "/images/icons/github.svg" },
        { name: "GitLab", icon: "/images/icons/gitlab.svg" },
        { name: "Jenkins", icon: "/images/icons/jenkins.svg" },
      ],
    },
    {
      category: "SIEM/SOAR",
      items: [
        { name: "", icon: "/images/icons/splunk.svg" },
        { name: "QRadar", icon: "/images/icons/qradar.svg" },
        { name: "Microsoft Sentinel", icon: "/images/icons/microsoftSentinel.svg" },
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
                Secure Your
                <span className="text-primary"> Cloud Infrastructure </span>
                with <br /> Intelligent CSPM Solutions
              </>
            }
            description="Proactively identify misconfigurations, enforce compliance, and gain full-spectrum visibility into your cloud security posture across single or multi-cloud environments."
            buttonText="Request Free Audit"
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
              "ISO 27001 Certified",
              "CMMI Level 5",
              "Trusted by Global Leaders",
              "200+ CSPM Projects Delivered",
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
            Our Comprehensive CSPM Solutions Tailored to Your Cloud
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
              Start Free Audit
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>

        </section>
      </div>

      <section className="bg-[url('/images/backsroll1.webp')] bg-no-repeat bg-cover bg-fixed py-16">
        <div className="container mx-auto p-3 2xl:p-0">
          <div className={`${style.grid.base}  items-center `}>
            <div className={`${style.grid.span(4)} `}>
              <Icons.CloudSecure className={"mb-4"} />
              <h2 className="text-white">
                Why Choose Seasia Infotech for Cloud Security Posture Management
              </h2>
              <p className="font-bold mt-3 sm:mt-8 text-white">Enterprise-Grade, Cloud-Native</p>
              <p className="text-white"><span className="font-bold">Market Momentum:</span> The global CSPM market is projected to top USD 10 billion by 2030, more than doubling since 2024, as organizations race to tame multi-cloud risk.  </p>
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

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
        <Process
          title="How Our CSPM Solutions Work "
          subtitle=""
          steps={stepsData}
        />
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
                  Cloud Security Posture Management Across Industries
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
          title="Noteworthy Client Success Stories   "
          linkText="Explore All Case Studies"
          linkHref="/case-studies"
          caseStudies={caseStudiesData}
        />
      </section>
      <HomePortfolioSection />
      <div className={style.spacer.base}></div>

      <AOSWrapper>
        <TechStackSection title='Tools & Technologies' techStackData={techStackCloudSecurityData} />
      </AOSWrapper>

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
            Ready to Take Control of Your{" "}
            <span className="text-primary"> Cloud Security </span>
            Posture?
          </h2>

          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Reach Out Today
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section>
      <div className={style.spacer.base}></div>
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
