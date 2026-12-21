import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import * as Icon from "../components/customicon";
import Link from "next/link";
import Image from "next/image";
import InnerBanner from "../components/InnerBanner";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import FeatureList from "../components/FeatureList";
import FlexiCard from "../components/FlexiCard";
import EngagementCard from "../components/EngagementCard";
import FAQAccordion from "../components/FAQAccordion";
import TrustedExcellence from "../components/TrustedExcellence";
import ProvedChips from "../components/ProvedChips";
import ProvenResults from "../components/ProvenResults";
import HomePortfolioSection from "../components/HomePortfolioSection";
import Process from "../components/Process";
import EveryNeed from "../components/EveryNeed";
import Proprietary from "../components/index/Proprietary";
import GlobalTrust from "../components/index/GlobaTrust";
import Provenbullets from "../components/Provenbullets";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
// export const metadata = {
//   title: "AI and Cognitive Technologies Solutions - Seasia",
//   description: "Seasia provides AI and Cognitive Technologies Solutions from consulting to deployment to automate business processes using generative and cognitive science.",
// };

const features = [
  {
    id: "1",
    iconName: "BussinessFirst",
    title: "Business-First, Tech-Agnostic",
    description:
      "We begin with impact mapping and ROI modelling, then choose the best-fit tech, whether that’s a hyperscaler stack, open-source framework, or a custom combination.",
  },
  {
    id: "2",
    iconName: "SecureDesign",
    title: "Secure & Compliant by Design",
    description:
      "Security is baked into every layer of our solutions, ensuring your data and infrastructure remain protected at all times",
  },
  {
    id: "3",
    iconName: "DevServices",
    title: "End-to-End AI Development Services",
    description:
      " From data engineering to MLOps, we own the full lifecycle: so, you avoid hand-offs, re-work, and hidden costs!",
  },
];

const offerings = [
  {
    id: "134334",
    iconName: "Cognitive",
    title: "Artificial Intelligent Consulting",
    href: "/artificial-intelligence-consulting",
    description:
      "Road-mapping, feasibility studies, total-cost analysis, and change-management blueprints ensure the business is ready for AI-powered digital transformation long before the first model is trained.",
  },
  {
    id: "13634",
    iconName: "Nlp",
    title: "NLP & Computer Vision Solutions",
    href: "/nlp-and-computer-vision-development",
    description:
      "Conversational AI, voice transcription, document understanding, image/video analytics, and OCR pipelines to boost knowledge-worker productivity and unlock unstructured data assets.",
  },
  {
    id: "13s634",
    iconName: "CognitiveAutomati",
    title: "AI & Cognitive Automation Services (Intelligent RPA)",
    href: "/rpa-solutions",
    description:
      "Combine bots with machine learning to automate judgement-heavy processes such as KYC, claims adjudication, or supply-chain reconciliations using AI & cognitive technology.",
  },
  {
    id: "13sws634",
    iconName: "GenAI",
    title: "Generative AI",
    href: "/generative-ai",
    description:
      "Enterprise-safe LLMs fine-tuned on proprietary data produce hyper-personalized content, product descriptions, and knowledge-based answers 24 × 7.",
  },
  {
    id: "13swsss634",
    iconName: "Rag0",
    title: "Retrieval-Augmented Generation",
    href: "/retrieval-augmented-generation",
    description:
      "Blend LLM creativity with real-time, domain-secure retrieval for context-aware answers that never hallucinate business-critical facts.",
  },
  {
    id: "13swssssw634",
    iconName: "LLM",
    title: "Large Language Model Services",
    href: "/large-language-model-development",
    description:
      "From prompt-engineering workshops to multi-node distributed training, we operationalize GPT-4-class, Claude, Llama 3, or fully custom models.",
  },
  {
    id: "13sdws634",
    iconName: "Prompt0",
    title: "Prompt Engineering & Evaluation",
    href: "/prompt-engineering-services",
    description:
      "A/B testing, guard-railing, toxicity checks, and automatic prompt-refinement loops deliver consistent, safe outputs.",
  },
  {
    id: "13swdesss634",
    iconName: "Auto",
    title: "Agentic AI",
    href: "/agentic-ai",
    description:
      "Autonomous agents orchestrate multistep workflows like financial reconciliation or marketing campaign launches while escalating exceptions to humans.",
  },
  {
    id: "13swssseesw634",
    iconName: "ML0",
    title: "Enterprise Machine-Learning Solutions",
    href: "/machine-learning-model-development",
    description:
      "Custom models for prediction, segmentation, optimization, demand-sensing, and anomaly detection – all delivered with explainability layers and bias-mitigation tooling.",
  },
];

const faqs = [
  {
    question: "How is an LLM different from Agentic AI?",
    answer:
      "While an LLM generates content, agentic AI surrounds an LLM with planning, memory, and tool-use layers, enabling autonomous task completion.",
  },
  {
    question: "How fast can Seasia spin up a PoC?",
    answer:
      "With pre-built data connectors and ML templates, most PoCs go live in 6–8 weeks.",
  },
  {
    question: "Which industries gain the quickest ROI from RAG?",
    answer:
      "Highly regulated, knowledge-dense domains like healthcare, BFSI, legal, and tech support see immediate value.",
  },
  {
    question: "Is my data secure in the cloud?",
    answer:
      "Yes. We design for zero-trust, encrypt data in transit and at rest, and integrate IAM, KMS, and SIEM tooling from day one to make our AI & cognitive technology solutions completely secure.",
  },
  {
    question: "Can you integrate cognitive services into legacy systems without downtime?",
    answer:
      "Absolutely. We wrap existing endpoints with APIs and event streams, enabling phased migration and zero business disruption.",
  },
];

const chipsData = [
  {
    title: "BFSI",
    description: "We equip banks, insurers, and fintechs to spot risk in milliseconds, curb fraud proactively, and deliver hyper‑personalized digital experiences – all while staying fully compliant with global regulations. ",
    chips: ["risk scoring", "fraud analytics", "robo-advisory"],
  },
  {
    title: "Healthcare & Life Sciences",
    description: "From hospital floor to home care, we build HIPAA‑secure systems that predict outcomes, streamline clinician workflows, and engage patients across their care journey. ",
    chips: ["diagnostics", "remote care", "population health"],
  },
  {
    title: "Retail & eCommerce",
    description: "We provide data platforms that quantify carbon, water, and waste in real time to help enterprises meet ESG targets and uncover new green revenue opportunities.",
    chips: ["demand forecasting", "hyper personalized CX"],
  },
  {
    title: "Manufacturing & Industry 4.0",
    description: "",
    chips: ["vision-based QA", "predictive maintenance"],
  },
  {
    title: "Government & Smart Cities",
    description: "",
    chips: ["citizen portals", "traffic optimization"],
  },
  {
    title: "EdTech",
    description: "",
    chips: ["adaptive learning", "plagiarism detection"],
  },
  {
    title: "Logistics & Supply Chain",
    description: "",
    chips: ["digital twins", "dynamic routing"],
  },
  {
    title: "Real Estate",
    description: "",
    chips: [
      "property valuation",
      "tenant-churn prediction",
      "smart-building optimization",
    ],
  },
];

const caseStudiesData = [
  {
    title: "Retail & eCommerce",
    points: [
      {
        liHeading: "",
        point: "GenAI shopping assistant ",
      },
      {
        liHeading: "",
        point: "30 % lower cart abandonment ",
      },
    ],
  },
  {
    title: "Healthcare",
    points: [
      {
        liHeading: "",
        point: "HIPAA-compliant RAG tool ",
      },
      {
        liHeading: "",
        point: "Real-time, evidence-based care guidance ",
      },
    ],
  },
  {
    title: "Government ",
    points: [
      {
        liHeading: "",
        point: "NLP automation for citizen queries ",
      },
      {
        liHeading: "",
        point: "60 % faster data processing",
      },
    ],
  },
];

const needsData = [
  {
    heading: "Dedicated AI Team",
    sections: [
      {
        badge: "Ideal When",
        text: "You need sustained roadmap execution.",
      },
      {
        badge: "Includes",
        text: "Full-time cross-functional squad, shared OKRs.",
      },
    ],
  },
  {
    heading: "AI Center of Excellence",
    sections: [
      {
        badge: "Ideal When",
        text: "You want to build in-house capability.",
      },
      {
        badge: "Includes",
        text: "Hiring support, process playbooks, training.",
      },
    ],
  },
  {
    heading: "PoC/MVP Build",
    sections: [
      {
        badge: "Ideal When",
        text: "You must validate business value fast.",
      },
      {
        badge: "Includes",
        text: "8-week sprint, success metrics, executive demo.",
      },
    ],
  },
  {
    heading: "AI Audit & Re-Engineering",
    sections: [
      {
        badge: "Ideal When",
        text: "Legacy models underperform or breach compliance.",
      },
      {
        badge: "Includes",
        text: "Code review, data-quality audit, refactor plan.",
      },
    ],
  },
];

const techStackaiCognitiveData = [

  {
    category: "Cloud & Hosting",
    items: [
      { name: "", icon: "/images/icons/aws.svg" },
      { name: "Azure", icon: "/images/icons/azure.svg" },
      { name: "GCP advanced partnerships", icon: "/images/icons/google-cloud.svg" },
    ],
  },
  {
    category: "Frameworks",
    items: [
      { name: "PyTorch", icon: "/images/icons/pytorch.svg" },
      { name: "TensorFlow", icon: "/images/icons/tensorflow.svg" },
      { name: "LangChain", icon: "/images/icons/langChain.svg" },
      { name: "Ray", icon: "/images/icons/ray.svg" },
      { name: "", icon: "/images/icons/mlFlow.svg" },
    ],
  },
  {
    category: "Data",
    items: [
      { name: "Snowflake", icon: "/images/icons/snowFlake.svg" },
      { name: "Databricks", icon: "/images/icons/dataBrick.svg" },
      { name: "Kafka", icon: "/images/icons/kafka.svg" },
      { name: "Airflow", icon: "/images/icons/airFlow.svg" },
    ],
  },
  {
    category: "DevOps",
    items: [
      { name: "Kubernetes", icon: "/images/icons/kubernetes.svg" },
      { name: "Argo CD", icon: "/images/icons/argo.svg" },
      { name: "Terraform", icon: "/images/icons/terraform.svg" },
      { name: "GitHub Actions", icon: "/images/icons/gitHub-action.svg" },
    ],
  },
  {
    category: "Security Stack",
    items: [
      { name: "Vault", icon: "/images/icons/vault.svg" },
      { name: "Prisma Cloud", icon: "/images/icons/prismaCloud.svg" },
      { name: "Aqua", icon: "/images/icons/aqua.svg" },
    ],
  },
];
export default function aiCognitiveTechnologies() {
  return (
    <main>
      <section className={style.bannerBack.base}>
        <div className="container mx-auto h-full flex items-center">
          <InnerBanner
            highlight="Enterprise-Grade "
            title={
              <>
                <br /> AI & Cognitive <br /> Technology Solutions
              </>
            }
            description="We architect AI-powered digital transformation, from strategy through scale, so enterprises like yours move faster, operate smarter, and delight customers at every touchpoint."
            buttonText="Speak to an AI Consultant"
            buttonIcon={<Icons.BtnArrowBlue className={"[&_path]:fill-[#337BFF]"} />}
            redirectTo="/contact"
          />
        </div>
      </section>

      <section data-scroll-section className="bg-white py-16 pb-4">
        <div className="container mx-auto">
          <GlobalTrust />
        </div>
      </section>

      {/* <section className=" bg-[url('/images/glimpse.webp')] bg-no-repeat bg-position">
        <div className="container mx-auto">
          <TrustedExcellence
            title={"Trusted Excellence"}
            items={[
              "200+ AI Projects Delivered",
              "Trusted by Global Leaders",
              "ISO 27001",
              "CMMI Level 5",
            ]}
          />
        </div>
      </section> */}

      <section className="bg-[url('/images/backsroll.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
        <div className="container mx-auto p-3 2xl:p-0">
          <div className={`${style.grid.base}  items-center `}>
            <div className={`${style.grid.span(4)} `}>
              <Icons.AiSeasia className={"mb-4"} />
              <h2 className="text-white">
                Why Enterprises Choose Seasia for AI & Data Services
              </h2>
            </div>
            <div className={`${style.grid.span(1)} `} />
            <div
              className={`${style.grid.span(
                7
              )} backdrop-blur-lg shadow-2xl bg-[rgba(15,25,51,0.51)] p-0 2xl:p-12`}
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
      </section>

      <div
        className="bg-[url('/images/offeringbg.webp')]  bg-cover "
        style={{ backgroundPosition: "center" }}
      >
        <section
          className="container mx-auto backdrop-blur-lg   bg-white/10 -mt-10 py-16"
          style={{ backdropFilter: "blur(17.5px" }}
        >
          <h2 className="2xl:text-center mt-8 px-3 2xl:p-0">
            Our Core Offerings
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
                    <Link href={offering.href} className="text-primary font-[600] flex">
                      Read More <Icons.BtnArrow className={"ms-4"} />
                    </Link>
                  </FlexiCard>
                </div>
              );
            })}
          </div>
        </section>
        <div className={style.spacer.base}></div>
      </div>

      <section className="bg-[url('/images/scrollback.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 2xl:px-0">
        <h2 className="text-center text-white">Let’s Design Your AI  </h2>
        <div className="text-center  mt-5">
          <Link href="/contact" className="btn btn-lg btn-soft">
            Talk with Experts{" "}
            <span className="text-primary ms-6">
              <Icons.BtnArrow />
            </span>
          </Link>
        </div>
      </section>

      <section data-scroll-section className="bg-[url('/images/screen.webp')] bg-no-repeat bg-cover sm:py-20">
        <div className="container mx-auto h-full">
          <Proprietary icon={<Icons.Pentool />} title={'Proprietary AI Toolchain '} discription={'A unified, enterprise-grade suite of proprietary AI tools that accelerates software delivery, enhances system reliability, and significantly reduces time-to-value across the development lifecycle.'} />
        </div>
      </section>

      <section className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
        <div className="container mx-auto">
          <div className="bg-[#00000066] backdrop-blur-lg shadow-2xl bg-black/10 px-3 2xl:p-20">
            <h2 className="text-center text-white">
              Modernize Legacy, Unify Data, Deploy at Scale
            </h2>

            <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
              <div className={`${style.grid.span(4)} text-white legacy-item`}>
                <FlexiCard
                  title={""}
                  description={
                    <>
                      {" "}
                      <span className="font-[600]">
                        Integrating cognitive services
                      </span>{" "}
                      into legacy systems without downtime via API gateways,
                      event streaming, and domain-strangling patterns.
                    </>
                  }
                  icon={<Icons.Legacy />}
                />
              </div>

              <div className={`${style.grid.span(4)} text-white legacy-item`}>
                <FlexiCard
                  title={""}
                  description={
                    <>
                      <span className="font-[600]">
                        AI & Data Engineering Services for lake-
                      </span>
                      house architecture, real-time feature stores, and
                      high-performance pipelines Spark, Snowflake, Databricks.
                    </>
                  }
                  icon={<Icons.Legacy2 />}
                />
              </div>

              <div className={`${style.grid.span(4)} text-white legacy-item`}>
                <FlexiCard
                  title={""}
                  description={
                    "AI and Data Integration Services that merge CRM/ERP data silos into a single source of truth, fueling data-driven AI applications for business insights."
                  }
                  icon={<Icons.Legacy3 />}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover bg-fixed pt-20">
        <Provenbullets
          title="Proven Outcomes "
          linkText="View Case Studies"
          linkHref="/case-studies"
          caseStudies={caseStudiesData}
        />
      </section>

      <HomePortfolioSection />

      <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
        <div className="container mx-auto">
          <div
            className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
              }`}
          >
            <div className={`${style.grid.span(5)} text-white self-stretch`}>
              <div className="sticky top-[200px] px-4">
                <h2>
                  Industries We
                </h2>
                <h2>Transform with AI</h2>
                <Link className="btn btn-lg bg-white  btn-outline text-[#2C2C2C] mt-6 " href={"/industries"}>
                  {" "}
                  Explore Our Industries
                  <Icons.BtnArrowBlue className={"ms-2 [&_path]:fill-[#337BFF]"} />
                </Link>
              </div>
            </div>

            <div className={`${style.grid.span(7)} text-white `}>
              <ProvedChips data={chipsData} />
            </div>
          </div>
        </div>
      </section>

      <div className={style.spacer.base}></div>

      <AOSWrapper>
        <TechStackSection title="Tech Ecosystem & Partnerships" techStackData={techStackaiCognitiveData} />
      </AOSWrapper>

      <div className={style.spacer.base}></div>

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <EveryNeed
          title="Choose an Engagement Model that Works for You"
          subtitle=""
          items={needsData}
        />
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



      <section className="py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Let’s Build the  <span className="text-primary"> Future with AI </span>

          </h2>
          <p className="mt-5 mb-5 w-full 2xl:w-[60%] mx-auto">
            From concept to production-grade deployment, Seasia delivers custom AI models for enterprise use cases that create measurable business impact!
          </p>
          <div className="text-center mt-[30px]">
            <Link className="btn btn-lg bg-white  btn-outline text-[#2C2C2C] " href={"/contact"}>
              {" "}
              Explore AI with Seasia
              <Icons.BtnArrowBlue className={"ms-2 [&_path]:fill-[#337BFF]"} />
            </Link>
          </div>
        </div>
      </section>



    </main>
  );
}

