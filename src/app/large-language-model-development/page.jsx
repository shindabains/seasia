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
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
// export const metadata = {
//   title: "Large Language Model | LLM- Seasia",
//   description: "Seasia specializes in Large Language Model (LLM) Development Services, delivering AI solutions with NLP & ML to boost business innovation and performance.",
// };
//8page
import {
  chipsData,
  caseStudiesData,
  stepsData,
  engagementData,
  keyHighlight,
  features,
  offerings,
  needsData,
  features2,
  faqs,
} from "../data/llm-data"
export default function aiCognitiveTechnologies() {
  const techStackLargeLanguageData = [

    {
      category: "Models",
      items: [
        { name: "GPT-4", icon: "/images/icons/openAi.svg" },
        { name: "Claude 3", icon: "/images/icons/claude.svg" },
        { name: "LLaMA 3", icon: "/images/icons/metaAi.svg" },
        { name: "Mistral-Large", icon: "/images/icons/mistralLarge.svg" },
        { name: "Falcon 180B", icon: "/images/icons/falcon.svg" },
        { name: "Qwen 2.5", icon: "/images/icons/qwen.svg" },
        { name: "Deepseek", icon: "/images/icons/deepseek.svg" },
        { name: "Grok-2", icon: "/images/icons/grok.svg" },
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
            highlight=" "
            title={
              <>
                Enterprise-Grade
                <span className="text-primary"> Large Language Model (LLM)
                </span> <br />
                Solutions for Scalable, Intelligent Automation
              </>
            }
            description="Harness the power of advanced large language models and AI to drive LLM-powered chatbots, accurate language processing, and data-driven decision-making across every corner of your enterprise stack. "
            buttonText="Talk to an LLM Expert"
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
              "Trusted by Global Leaders",
              "Seamless Cloud & On-Premise Scaling",
              "Enterprise-Grade Security",
              "ISO 27001 | GDPR | HIPAA",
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
            Range of Enterprise LLM Solutions We Offer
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
          <div className="text-center mt-10">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Connect with Experts
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </section>
      </div>

      <section className="bg-[url('/images/llm-1.webp')] bg-no-repeat bg-cover bg-fixed py-16">
        <div className="container mx-auto p-3 2xl:p-0">
          <div className={`${style.grid.base}  items-center `}>
            <div className={`${style.grid.span(4)} `}>
              <Icons.llm className={"mb-4"} />
              <h2 className="text-white">
                Why Choose Us for Large Language Model Development?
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


      <section className="bg-[url('/images/engagement-bg.webp')] bg-no-repeat bg-fixed bg-cover py-20 pb-10 px-3 sm:px-0">
        <EveryNeed
          title="Engagement Models for LLM Projects"
          subtitle=""

          items={needsData}
        />
        <div className="text-center mt-10">
          <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
            {" "}
            Select Your LLM Model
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
            <div className={`${style.grid.span(5)} text-white   self-stretch`}>
              <div className="sticky top-[200px] sm:max-w-[75%]">
                <h2 >
                  LLMs Use Cases for Major Industries
                </h2>
                <Link className="btn btn-lg bg-white  btn-outline text-black  mt-2 " href={"/industries"}>
                  {" "}
                  Explore All industries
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

      <HomePortfolioSection />

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
        <Process
          title="Our LLM Implementation Process "
          subtitle=""
          steps={stepsData}
        />
      </section>
      <section className="py-16 px-3 bg-[#F9F9F9] 2xl:px-0">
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


      <AOSWrapper>
        <TechStackSection title='Technologies & Frameworks We Trust' techStackData={techStackLargeLanguageData} />
      </AOSWrapper>

      <section className="bg-[url('/images/faqBack.webp')]  bg-no-repeat bg-cover py-12 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Need Help Choosing the
            <span className="text-primary"> Right LLM?</span>

          </h2>

          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Talk to LLM Experts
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
      <section className=" bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>Transform <span className="text-primary"> Language Understanding </span> at Enterprise Scale</h2>
          <p className="my-5 w-full sm:w-[60%] mx-auto">
            From smarter chatbots to cross-language analytics, our Enterprise LLM Solutions turn unstructured text into a strategic advantage. Let’s unlock the next wave of AI-driven growth together.
          </p>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Book Tech Advisory
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}

