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
//   title: "Retrieval Augmented Generation | RAG as a Service - Seasia",
//   description: "Seasia offers Retrieval Augmented Generation, combining advanced data retrieval and AI to deliver accurate, context-rich customer service solutions.",
// };
//11page
import {
  chipsData,
  caseStudiesData,
  stepsData,
  engagementData,
  keyHighlight,
  features,
  features2,
  offerings,
  needsData,
  faqs,
} from "../data/rag-data"
export default function aiCognitiveTechnologies() {
  const techStackRetrievalData = [

    {
      category: "Retrieval",
      items: [
        { name: "ElasticSearch", icon: "/images/icons/elasticSearch.svg" },
        { name: "Pinecone", icon: "/images/icons/pinecone.svg" },
        { name: "Weaviate", icon: "/images/icons/weaviate.svg" },
        { name: "SQL Server 2025 semantic search", icon: "/images/icons/sqlServer.svg" },
        { name: "Chroma", icon: "/images/icons/chroma.svg" },
        { name: "", icon: "/images/icons/faiss.svg" },
        { name: "pgvector", icon: "/images/icons/postgresql.svg" },
      ],
    },
    {
      category: "NLP Frameworks",
      items: [

        { name: "Hugging Face", icon: "/images/icons/hugFace.svg" },
        { name: "OpenAI", icon: "/images/icons/openAi.svg" },
        { name: "LangChain", icon: "/images/icons/langChain.svg" },
        { name: "LangGraph", icon: "/images/icons/langGraph.svg" },
        { name: "Langroid", icon: "/images/icons/langroid.svg" },
        { name: "Autogen", icon: "/images/icons/autogen.svg" },
      ],
    },
    {
      category: "Hybrid RAG Frameworks",
      items: [
        { name: "Haystack", icon: "/images/icons/haystack.svg" },
        { name: "LlamaIndex", icon: "/images/icons/liamaIndex.svg" },
        { name: "FlashRAG", icon: "/images/icons/flashRag.svg" },
        { name: "GraphRAG", icon: "/images/icons/graphRag.svg" },
      ],
    },
    {
      category: "Deployment",
      items: [
        { name: "AWS Bedrock", icon: "/images/icons/awsBedrock.svg" },
        { name: "Azure AI Studio", icon: "/images/icons/azureAiStudio.svg" },
        { name: "Google Vertex AI", icon: "/images/icons/googleVertexAi.svg" },
        { name: "Kubernetes", icon: "/images/icons/kubernetes.svg" },
      ],
    },
    {
      category: "Monitoring",
      items: [
        { name: "MLflow", icon: "/images/icons/ml-flow.svg" },
        { name: "Triton Inference Server", icon: "/images/icons/tritonInference.svg" },
        { name: "Prometheus", icon: "/images/icons/prometheus.svg" },
        { name: "Grafana", icon: "/images/icons/grafana.svg" },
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
                Enterprise-Grade <br />
                <span className="text-primary">
                  Retrieval-Augmented Generation (RAG)
                </span>
                <br />Solutions for Advanced AI
              </>
            }
            description="Empower your AI with hybrid retrieval and generation capabilities for dynamic, up-to-date information synthesis to drive smarter enterprise applications, sharper decisions, and faster insights. "
            buttonText="Talk to Experts"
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
              "ISO 27001",
              "CMMI Level 5",
              "Recognized by GoodFirms",
              "100 +Advanced AI Projects Delivered",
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
            RAG AI Solutions We Offer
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
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Start with RAG AI
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </section>
      </div>

      <section className="bg-[url('/images/rag-bg.webp')] bg-no-repeat bg-cover bg-fixed py-16">
        <div className="container mx-auto p-3 2xl:p-0">
          <div className={`${style.grid.base}  items-center `}>
            <div className={`${style.grid.span(4)} `}>
              <Icons.Rag className={"mb-4"} />
              <h2 className="text-white">
                Why Choose Us for Retrieval-Augmented Generation AI?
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
                  )} border-l border-white pl-0`}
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
          title="Engagement Models for Every Need"
          subtitle=""

          items={needsData}
        />
        <div className="text-center mt-12">
          <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
            {" "}
            Choose Your RAG Model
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
              <div className="sticky top-[200px]">
                <h2 className="sm:max-w-[66%] sm:mb-4">
                  Use Cases of RAG AI Across Major Industries
                </h2>
                <Link className="btn btn-lg bg-white text-black btn-outline  " href={"/industries"}>
                  {" "}
                  View All industries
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
          title="Client Stories & Case Studies  "
          linkText="Browse All Success Stories"
          linkHref="/case-studies"
          caseStudies={caseStudiesData}
        />
      </section>
      <HomePortfolioSection />

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
        <Process
          title="Our RAG AI Development Process "
          subtitle=""
          steps={stepsData}
        />
      </section>
      <AOSWrapper>
        <TechStackSection title='Technologies & Frameworks We Trust' techStackData={techStackRetrievalData} />
      </AOSWrapper>


      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Interested in a Custom
            <span className="text-primary ">
              {" "}
              RAG AI Architecture?  {" "}
            </span>

          </h2>

          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Get in Touch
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
      <section className="bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Build Smarter
            <span className="text-primary "> AI with Retrieval-Augmented </span>
            Generation
          </h2>
          <p className="mt-5 mb-5 w-full sm:w-[95%] mx-auto">
            Combine the power of search & generation to deliver real-time, knowledge-driven experiences. Let’s turn RAG techniques for combining search and generation in NLP into your competitive edge. Looking for a step-by-step guide to deploying RAG models for business? Our consultants will walk you through pilots, scaling, and ongoing optimization. Let's get started!
          </p>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Talk to a RAG AI Expert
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
