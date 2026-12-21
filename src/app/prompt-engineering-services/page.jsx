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
import ProvedChips from "../components/ProvedChips";
import ProvenResults from "../components/ProvenResults";
import HomePortfolioSection from "../components/HomePortfolioSection";
import Process from "../components/Process";
import EveryNeed from "../components/EveryNeed";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
// export const metadata = {
//   title: "Prompt Engineering Services | AI Prompt Engineering - Seasia",
//   description: "Seasia offers Prompt Engineering Services to unlock AI potential. Expert AI Prompt Engineering for accurate, high-quality, and goal-driven results.",
// };

//9page
import {
  chipsData,
  caseStudiesData,
  stepsData,
  features,
  offerings,
  faqs,
  needsData,
  features2,
} from "../data/prompt-eng-data"
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
export default function aiCognitiveTechnologies() {
  const techStackpromptEnginerData = [

    {
      category: "AI & LLMs",
      items: [
        { name: "OpenAI", icon: "/images/icons/openAi.svg" },
        { name: "", icon: "/images/icons/anthropic.svg" },
        { name: "Meta AI", icon: "/images/icons/metaAi.svg" },
        { name: "Google", icon: "/images/icons/google.svg" },
        { name: "Cohere", icon: "/images/icons/cohere.svg" },
        { name: "Deepseek", icon: "/images/icons/deepseek.svg" },
        { name: "Qwen", icon: "/images/icons/qwen.svg" },
        { name: "Gemini", icon: "/images/icons/gemini.svg" },
      ],
    },
    {
      category: "Frameworks",
      items: [

        { name: "Hugging Face", icon: "/images/icons/hugFace.svg" },
        { name: "LangChain", icon: "/images/icons/langChain.svg" },
        { name: "Haystack", icon: "/images/icons/haystack.svg" },
        { name: "OpenLLM", icon: "/images/icons/openLlm.svg" },
      ],
    },
    {
      category: "Serving",
      items: [
        { name: "Triton", icon: "/images/icons/trition.svg" },
        { name: "KServe", icon: "/images/icons/kserve.svg" },
        { name: "MLflow", icon: "/images/icons/ml-flow.svg" },
        { name: "Docker", icon: "/images/icons/docker.svg" },
        { name: "Helm", icon: "/images/icons/helm.svg" },
      ],
    },
    {
      category: "Clouds",
      items: [
        { name: "AWS Bedrock", icon: "/images/icons/awsBedrock.svg" },
        { name: "Azure OpenAI Service", icon: "/images/icons/azureAiStudio.svg" },
        { name: "Google Vertex AI", icon: "/images/icons/googleVertexAi.svg" },
        { name: "IBM watsonx", icon: "/images/icons/kubernetes.svg" },
      ],
    },
    {
      category: "Monitoring",
      items: [

        { name: "Prometheus", icon: "/images/icons/prometheus.svg" },
        { name: "Grafana", icon: "/images/icons/grafana.svg" },
        { name: "Weights & Biases", icon: "/images/icons/weightBiases.svg" },
        { name: "OpenTelemetry", icon: "/images/icons/openTelementry.svg" },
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
                Advanced
                <span className="text-primary mx-3">
                  Prompt <br /> Engineering Solutions
                </span>
                for Precision AI Performance
              </>
            }
            description="Unlock the full potential of Large Language Models (LLMs) with expertly crafted, enterprise-grade prompts that deliver relevant, accurate and context-aware AI outputs - every single time! "
            buttonText="Consult a Prompt Expert"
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
              "100+ AI projects optimized",
              "Advanced prompt engineering",
              "Solutions: chatbots, content, analytics",
              "ISO 27001 | GDPR | SOC 2 compliant",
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
          <h2 className="sm:text-center sm:mx-auto sm:max-w-[80%] mt-8 px-3 2xl:p-0">
            Our All-inclusive Range of Prompt Engineering Services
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
          <div className="text-center mt-24">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Connect with Expert Today
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </section>
      </div>
      <section className="bg-[url('/images/prompt.webp')] bg-no-repeat bg-cover bg-fixed py-16">
        <div className="container mx-auto p-3 2xl:p-0">
          <div className={`${style.grid.base}  items-center `}>
            <div className={`${style.grid.span(4)} `}>
              <Icons.Prompt className={"mb-4"} />
              <h2 className="text-white">
                Why Choose Seasia Infotech for Prompt Engineering?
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
                    const IconComponent = Icon[feature.iconName];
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
                  )} border-l border-[#CDCDCD] pl-0`}
                >
                  {features.map((feature, index) => {
                    const IconComponent = Icon[feature.iconName];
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
          title="Engagement Models for Businesses at Any Stage"
          subtitle=""

          items={needsData}
        />
        <div className="text-center mt-12">
          <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
            {" "}
            Select your Model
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
                <h2 className="sm:max-w-[80%]">
                  High-Impact Use Cases Across Major Industries
                </h2>
                <Link className="btn btn-lg bg-white mt-2 btn-outline text-[#2C2C2C] " href={"/industries"}>
                  Explore industries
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

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover bg-fixed pt-20">
        <ProvenResults
          title="Client Results & Case Studies "
          linkText="Browse All Case Studies "
          linkHref="/case-studies"
          caseStudies={caseStudiesData}
        />
      </section>
      <HomePortfolioSection />

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16 pt-8">
        <Process
          title="Our Prompt Engineering Process"
          subtitle={
            <>
              <span className="font-bold">We support: </span>GPT-4-o, Claude 3, LLaMA 3, Gemini 1.5, PaLM 2 and proprietary models, deployed on AWS, Azure, GCP or your private cloud.
            </>
          }
          steps={stepsData}
        />
      </section>


      <AOSWrapper>
        <TechStackSection title='Our Tech Stack to Deliver Top-notch Prompt Engineering Solutions' techStackData={techStackpromptEnginerData} />
      </AOSWrapper>


      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Need Custom
            <span className="text-primary "> Prompt </span>
            Solutions
          </h2>

          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Start a Discussion Now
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
          <h2 className="text-center">Frequently asked questions</h2>
          <FAQAccordion faqs={faqs} accordionName="my-accordion-3" />
        </div>
      </section>
      <section className="bg-no-repeat bg-cover py-10 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Elevate Your
            <span className="text-primary "> AI Prowess with Expert </span>
            Prompt Engineering
          </h2>
          <p className="mt-5 mb-5 sm:max-w-[90%] mx-auto">
            Empower your conversational AI, knowledge bots and content engines
            with precision-crafted prompts that drive measurable impact. The
            future of prompt engineering in AI development lies in autonomous
            prompt-generation agents, context-aware retrieval, and continuous
            learning loops. Stay ahead by choosing our prompt engineering
            specialists today.
          </p>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Get Started Now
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
