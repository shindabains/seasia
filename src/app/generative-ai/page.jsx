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
import * as dataIcons from "../data/icon-shav";
//7 Page
// export const metadata = {
//   title: "Generative AI Solutions & Services | GenAI Integration - Seasia",
//   description: "Revolutionize your business with Generative AI solutions and services from custom models to automation, driving growth and productivity.",
// };
import {
  chipsData,
  caseStudiesData,
  stepsData,
  features,
  offerings,
  needsData,
  faqs,
  features2,
  whyCloudSecurity,
} from "../data/generative-ai-data"
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
export default function aiCognitiveTechnologies() {

  const techStackGenerativeAiData = [
    {
      category: "Generative Models",
      items: [
        { name: "GPT-4", icon: "/images/icons/openAi.svg" },
        { name: "Claude 3", icon: "/images/icons/claude.svg" },
        { name: "Gemini 1.5", icon: "/images/icons/gemini.svg" },
        { name: "Veo 3", icon: "/images/icons/veo.svg" },
        { name: "Stable Diffusion XL", icon: "/images/icons/stableDiffu.svg" },
        { name: "Midjourney", icon: "/images/icons/midJourney.svg" },
        { name: "StyleGAN XL", icon: "/images/icons/styleGan.svg" },
      ],
    },
    {
      category: "NLP Frameworks",
      items: [
        { name: "Hugging Face", icon: "/images/icons/hugFace.svg" },
        { name: "Transformers", icon: "/images/icons/transformer.svg" },
        { name: "LangChain", icon: "/images/icons/langChain.svg" },
        { name: "LangGraph", icon: "/images/icons/langGraph.svg" },
        { name: "Langroid", icon: "/images/icons/langroid.svg" },
        { name: "Autogen", icon: "/images/icons/autogen.svg" },
        { name: "OpenAI APIs", icon: "/images/icons/openAiApi.svg" },
      ],
    },
    {
      category: "Vision & Multimodal",
      items: [
        { name: "PyTorch", icon: "/images/icons/pytorch.svg" },
        { name: "TensorFlow", icon: "/images/icons/tensorflow.svg" },
        { name: "OpenCV", icon: "/images/icons/openCv.svg" },
        { name: "CLIP", icon: "/images/icons/clip.svg" },
        { name: "", icon: "/images/icons/dreamBooth.svg" },
      ],
    },
    {
      category: "Deployment",
      items: [
        { name: "AWS SageMaker", icon: "/images/icons/awsSageMaker.svg" },
        { name: "Azure ML", icon: "/images/icons/azure.svg" },
        { name: "GCP Vertex AI", icon: "/images/icons/gcpVertexAi.svg" },
        { name: "Kubernetes", icon: "/images/icons/kubernetes.svg" },
        { name: "Kubeflow", icon: "/images/icons/Kubeflow.svg" },
      ],
    },
    {
      category: "Monitoring",
      items: [
        { name: "MLflow", icon: "/images/icons/ml-flow.svg" },
        { name: "", icon: "/images/icons/dvc.svg" },
        { name: "custom bias-detection pipelines", icon: "/images/icons/customBias.svg" },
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
                Enterprise-Grade<br></br>
                <span className="text-primary mr-2">
                  Generative AI Solutions
                </span>
                for Text, Image & Chatbots
              </>
            }
            description="Leverage custom AI-powered chatbots, AI image generation tools, and text-to-image AI models to automate engagement, accelerate content creation, and spark continuous business innovation."
            buttonText="Request GenAI Consult "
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
              "100+ generative AI project Delivered",
              "Trusted by Global Leaders",
              "ISO 27001 certified",
              "CMMI Level 5 Certified",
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
          <h2 className="2xl:text-center mt-8 px-3 2xl:p-0 sm:max-w-5xl sm:mx-auto">
            Our Comprehensive Suite of Generative AI Development Services
          </h2>
          <div
            className={`${style.grid.base} items-start mt-10 offerings-custom 2xl:px-16`}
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
              Start Your AI Development
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </section>
      </div>
      <section className="bg-[url('/images/nlp-vision.webp')] bg-no-repeat bg-cover bg-fixed py-20">
        <div className="container mx-auto">
          <div className={`${style.grid.base}  items-center`}>
            <div className={`${style.grid.span(4)} p-3 2xl:p-0`}>
              <dataIcons.CloudSecurityWhychoose />
              <h2 className="text-white">Why Choose Seasia Infotech for NLP & Vision AI? </h2>
            </div>
            <div className={`${style.grid.span(1)} `} />
            <div className={`${style.grid.span(7)}`}>
              <div
                className={`${style.grid.base}  items-start mt-6 offerings-odd text-white p-6 backdrop-blur-md !border-l-0 `}
                style={{ gap: "0" }}
              >
                {whyCloudSecurity.map((modernize, index) => {
                  const IconComponent = Icon[modernize.iconName];
                  return (
                    <div
                      className={`${style.grid.span(6)} items `}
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


      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <EveryNeed
          title="Flexible Engagement Models for Generative AI Projects"
          subtitle=""

          items={needsData}
        />
        <div className="text-center mt-24">
          <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
            {" "}
            Select Your Model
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
                <h2 >
                  Particular Use Cases <br /> of Generative AI for   <br /> Major Industries
                </h2>
                <Link className="btn btn-lg bg-white mt-2 btn-outline text-[#2C2C2C] " href={"/industries"}>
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
          title="Client Stories "
          linkText="Explore All Case Studies"
          linkHref="/case-studies"
          caseStudies={caseStudiesData}
        />
      </section>
      <HomePortfolioSection />

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
        <Process
          title="Our Generative AI Development Process "
          subtitle=""
          steps={stepsData}
        />
      </section>


      <AOSWrapper>
        <TechStackSection title='Tools & Technologies We Work With' techStackData={techStackGenerativeAiData} />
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
      <section className="Bg-no-repeat bg-cover py-10 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Let’s Build{" "}
            <span className="text-primary">
              {" "}
              Smart, Creative Generative AI{" "}
            </span>
            Solutions
          </h2>
          <p className="mt-5 mb-5 w-full 2xl:w-[60%] mx-auto">
            Revolutionize engagement, marketing, and operations with our
            enterprise generative AI solutions for text, image, and
            conversational intelligence.
          </p>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Meet a GenAI Expert
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}


