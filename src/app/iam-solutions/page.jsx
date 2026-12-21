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
import CaseStudies from "../components/CaseStudies";
import Process from "../components/Process";
import EveryNeed from "../components/EveryNeed";
import InsightsResources from "../components/InsightsResources";
import WhatTheySay from "../components/WhatTheySay";
import Corevalue from "../components/Corevalue";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
import {
  chipsData,
  caseStudiesData,
  stepsData,
  features,
  needsData,
  offerings,
  keyHighlight,
  faqs,
  corevalue,
} from "../data/access-management-data"
// export const metadata = {
//   title: "Identity and Access Management (IAM) Solutions - Seasia",
//   description: "Identity and Access Management (IAM) solutions offer secure, centralized control of user access to cloud resources with MFA, policies, and visibility.",
// };

export default function aiCognitiveTechnologies() {
  const techStackiamSolutionData = [
    {
      category: "Cloud Providers",
      items: [
        { name: "AWS IAM", icon: "/images/icons/awsIam.svg" },
        { name: "Azure AD", icon: "/images/icons/azureAd.svg" },
        { name: "Google Cloud IAM", icon: "/images/icons/googleCloudIam.svg" },
      ],
    },
    {
      category: "IAM Platforms",
      items: [

        { name: "Okta", icon: "/images/icons/okta.svg" },
        { name: "ForgeRock", icon: "/images/icons/forgeRock.svg" },
        { name: "Ping Identity", icon: "/images/icons/pingIdentity.svg" },
        { name: "OneLogin", icon: "/images/icons/oneLogin.svg" },
        { name: "Auth0", icon: "/images/icons/auth0.svg" },
      ],
    },
    {
      category: "Directory Services",
      items: [
        { name: "Active Directory", icon: "/images/icons/activeDirectory.svg" },
        { name: "LDAP", icon: "/images/icons/ldap.svg" },
        { name: "Azure AD DS", icon: "/images/icons/activeDirectory.svg" },
      ],
    },
    {
      category: "Secure User Auth",
      items: [
        { name: "Duo", icon: "/images/icons/duo.svg" },
        { name: "Google Authenticator", icon: "/images/icons/googleAuth.svg" },
        { name: "YubiKey", icon: "/images/icons/yubiKey.svg" },
        { name: "FIDO2 passkeys", icon: "/images/icons/fido.svg" },
      ],
    },
    {
      category: "Analytics & Auditing",
      items: [

        { name: "", icon: "/images/icons/splunk.svg" },
        { name: "Elastic Stack", icon: "/images/icons/elasticStack.svg" },
        { name: "", icon: "/images/icons/sunoLogic.svg" },
        { name: "AWS CloudTrail", icon: "/images/icons/awsCloudTrail.svg" },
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
                Enterprise-Grade
                <span className="text-primary"> Identity <br /> and Access Management <br />(IAM) </span>
                Solutions for Secure, Scalable Access
              </>
            }
            description="Enterprise-grade Identity and Access Management (IAM) solutions to protect your users, data, and cloud environments across hybrid and multi-cloud infrastructures.  "
            buttonText=" Discuss Your Project"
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
              "ISO 27001, SOC 2 & GDPR",
              "99.99% Uptime",
              "Hybrid & Multi-Cloud IAM",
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
            What We Offer: Comprehensive IAM Services
          </h2>
          <p className="sm:text-center mt-4 px-3 2xl:p-0">Discover the breadth of our IAM solutions, engineered for the most demanding enterprise and cloud-first environments. </p>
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
              Explore Our Services
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>

        </section>
      </div>
      <section className="py-16 px-3  2xl:px-0">
        <div className="container mx-auto items-center">
          <h2 className="font-bold mb-2 sm:mb-8  text-center">
            Why Choose Seasia Infotech for IAM Security
          </h2>

          <div className="">
            <div className={`${style.corevalue.base}`}>
              {corevalue.map((item, index) => (
                <Corevalue isTwoCards={true} key={index} {...item} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[url('/images/engagement-bg.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <EveryNeed
          title="Flexible IAM Engagement Models for Every Need"
          subtitle=""

          items={needsData}
        />
        <div className="text-center mt-12">
          <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
            {" "}
            Book a Discovery Call<Icons.BtnArrowBlue className={"ms-2"} />
          </Link>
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
                  Industry-Specific IAM Use Cases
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
        <Process
          title="Our IAM Process: Secure by Design"
          subtitle=""
          steps={stepsData}
        />
      </section>
      {/* Key Highlights Section */}
      <section className="py-16 px-3  2xl:px-0">
        <div className="container mx-auto flex flex-col md:flex-row md:items-center">
          <h2 className="font-bold md:w-1/4 mb-8 md:mb-0">
            Key Highlights
          </h2>
          <div className="md:w-3/4">
            <div className={`${style.flexGridKey.base}`}>
              {keyHighlight.map((item, index) => (
                <Keyhighlight key={index} {...item} />
              ))}
            </div>
          </div>
        </div>
      </section>
      <div className={style.spacer.base}></div>

      <AOSWrapper>
        <TechStackSection title='IAM Tools & Technology Stack We Leverage' techStackData={techStackiamSolutionData} />
      </AOSWrapper>

      <section className=" bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Need help choosing the
            <span className="text-primary"> right IAM </span>
            platform?
          </h2>

          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Request Expert Guidance <Icons.BtnArrowBlue className={"ms-2"} />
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
        <div className="container mx-auto text-center">
          <h2>
            Secure Your Enterprise with
            <span className="text-primary">
              {" "}
              Smart IAM
            </span>

          </h2>
          <p className="mt-5 mb-5 w-full 2xl:w-[60%] mx-auto">
            Modern threats demand modern identity solutions. Let Seasia Infotech future-proof your access systems.
          </p>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Talk to Us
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
