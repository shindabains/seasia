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
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";

import {
  chipsData,
  caseStudiesData,
  stepsData,
  features,
  needsData,
  offerings,
  keyHighlight,
  whyModernize,
  faqs,
} from "../data/bmp-data"
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
// export const metadata = {
//   title: "BPM Automation Services | Business Process Automation",
//   description: "Seasia’s BPM Automation Services streamline complex workflows, boost efficiency, and enable agile, value-driven business process transformation.",
// };

export default function aiCognitiveTechnologies() {
  const techStackbpmAutomationData = [
    {
      category: "Backend",
      items: [
        { name: "", icon: "/images/icons/nodejs.svg" },
        { name: "Python", icon: "/images/icons/python.svg" },
        { name: "Java", icon: "/images/icons/java.svg" },
        { name: "", icon: "/images/icons/net.svg" },
      ],
    },
    {
      category: "Frontend",
      items: [
        { name: "React.js", icon: "/images/icons/react-native.svg" },
        { name: "Angular", icon: "/images/icons/angular17.svg" },
        { name: "Vue.js", icon: "/images/icons/vueJs.svg" },
      ],
    },
    {
      category: "Databases",
      items: [
        { name: "PostgreSQL", icon: "/images/icons/postgresql.svg" },
        { name: "MongoDB", icon: "/images/icons/azure.svg" },
        { name: "MySQL", icon: "/images/icons/mySql.svg" },
        { name: "", icon: "/images/icons/oracle.svg" },
      ],
    },
    {
      category: "Cloud Hosting",
      items: [
        { name: "AWS (EC2, RDS, Lambda)", icon: "/images/icons/aws-lambda.svg" },
        { name: "Azure", icon: "/images/icons/azure.svg" },
        { name: "GCP", icon: "/images/icons/googleCloud.svg" },
      ],
    },
    {
      category: "APIs & Integration",
      items: [
        { name: "RESTful APIs", icon: "/images/icons/restApi.svg" },
        { name: "GraphQL", icon: "/images/icons/graphQl.svg" },
        { name: "gRPC", icon: "/images/icons/grpc.svg" },
      ],
    },
    {
      category: "Authentication",
      items: [
        { name: "OAuth 2.0", icon: "/images/icons/oauth.svg" },
        { name: "JWT", icon: "/images/icons/jwt.svg" },
        { name: "SAML", icon: "/images/icons/saml.svg" },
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
                Empower Your Enterprise with
                <span className="text-primary mx-3"> Advanced BPM Automation  </span>
                Services
              </>
            }
            description="Streamline workflows, elevate operational efficiency, and unlock business agility with expert-led business process automation solutions.   "
            buttonText="Speak to an Expert"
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
              "20+ Years Delivering BPM Automation Services",
              "ISO 27001 & CMMI Level 5 Certified ",
              "Trusted by Fortune 500s & Leading Enterprises",
            ]}
          />
        </div>
      </section>

      <div className={style.spacer.base}></div>

      <section className="bg-[url('/images/modernization/bmp-automation-bg.svg')] bg-no-repeat bg-fixed py-20">
        <div className="container mx-auto">
          <div className={`${style.grid.base} items-center`}>
            <div className={`${style.grid.span(4)} p-3 2xl:p-0`}>
              <Icons.BPMAutomation />
              <h2 className="text-white">
                Why BPM Automation Matters
              </h2>
              <p className="text-white">Business process management automation streamlines manual workflows and turns fragmented operations into unified, intelligent processes. With BPM automation services, enterprises and SMEs gain: </p>
            </div>
            <div className={`${style.grid.span(1)} `} />
            <div className={`${style.grid.span(7)}`}>
              <div
                className={`${style.grid.base} bg-[#0F193382] items-start mt-6 offerings-odd text-white p-6 backdrop-blur-md !border-l-0`}
                style={{ gap: "0" }}
              >
                {whyModernize.map((modernize, index) => {
                  const IconComponent = Icons[modernize.iconName];
                  return (
                    <div
                      className={`${style.grid.span(6)} items`}
                      key={index}
                    >
                      <FlexiCard
                        title={modernize.title}
                        description={modernize.description}
                        icon={<IconComponent />}
                        iconPosition="left"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>


      <section
        className="container mx-auto backdrop-blur-lg   bg-white/10 -mt-10 py-16"
        style={{ backdropFilter: "blur(17.5px" }}
      >
        <h2 className="text-center mt-8 px-3 2xl:p-0">
          Our BPM Automation Services
        </h2>
        {/* <p className="text-center mt-4 px-3 2xl:p-0">Discover the breadth of our IAM solutions, engineered for the most demanding enterprise and cloud-first environments. </p> */}
        <div
          className={`${style.grid.base}  items-start mt-10 offerings-custom 2xl:px-16`}
          style={{ gap: "0" }}
        >
          {offerings.map((offering, index) => {
            const IconComponent = Icon[offering.iconName];
            return (
              <div
                className={`${style.grid.span(3)} items`}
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
        <div className="text-center mt-12">
          <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
            {" "}
            Build BPM Automation{" "}
            <Icons.BtnArrowBlue className={"ms-2"} />
          </Link>
        </div>

      </section>



      <div
        className="bg-[url('/images/modernization/bpm-intelligent-bg.webp')]  "
        style={{ backgroundSize: "100% 100%", paddingTop: '60px', paddingBottom: '60px' }}
      >

        <AOSWrapper>
          <TechStackSection title='Intelligent Tools & Technologies' techStackData={techStackbpmAutomationData} />
        </AOSWrapper>
      </div>

      <section className=" bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Looking for <span className="text-primary">Right Tech stack?</span>
          </h2>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white btn-outline" href="/contact">
              Connect with us
              <Icons.BtnArrowBlue className="ms-2" />
            </Link>
          </div>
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
                <h2>BPM Automation Across Industries</h2>
                <p className=" max-w-md">Delivering targeted BPM Automation Services for every vertical, our platform enables organizations to optimize mission-critical processes with speed and accuracy. </p>
                <Link
                  className="btn btn-lg mt-10 bg-white btn-outline text-[#2C2C2C]"
                  href="/industries"
                >
                  See all Industries
                  <Icons.BtnArrowBlue className="ms-2" />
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
          title="Real Results from BPM Automation "
          linkText="Browse Our Portfolio "
          linkHref="/case-studies"
          caseStudies={caseStudiesData}
        />
      </section>

      <HomePortfolioSection />

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
        <Process
          title="How We Deliver BPM Automation Projects"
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

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <EveryNeed
          title="Engagement Models & Consulting Options"
          subtitle=""

          items={needsData}
        />
        <div className="text-center mt-12">
          <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
            {" "}
            Discuss Your Needs<Icons.BtnArrowBlue className={"ms-2"} />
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
      <section className=" bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Let’s Automate Your
            <span className="text-primary">
              {" "}
              Business Future
            </span>

          </h2>
          <p className="mt-5 mb-5 w-full 2xl:w-[60%] mx-auto">
            Accelerate innovation and performance with industry-leading BPM automation solutions – Partner with Seasia Infotech.
          </p>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Chat with BPM Experts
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
