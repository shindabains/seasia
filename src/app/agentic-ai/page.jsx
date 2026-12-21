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
//   title: "Agentic AI Services and Solutions | AI Agents - Seasia",
//   description: "Build powerful AI agents with expert Agentic AI Services and Solutions. Seasia delivers custom, scalable AI agents that revolutionize enterprise operations.",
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
  faqs,
  features2,
} from "../data/agentic-ai-data"
export default function aiCognitiveTechnologies() {
  const techStackAgenticAiData = [

    {
      category: "Frameworks & Platforms",
      items: [
        { name: "TensorFlow", icon: "/images/icons/tensorflow.svg" },
        { name: "PyTorch", icon: "/images/icons/pytorch.svg" },
        { name: "ROS", icon: "/images/icons/ros.svg" },
        { name: "LangChain", icon: "/images/icons/langChain.svg" },
        { name: "LangGraph", icon: "/images/icons/langGraph.svg" },
        { name: "Autogen", icon: "/images/icons/autogen.svg" },
        { name: "A2A", icon: "/images/icons/a2a.svg" },
        { name: "MCP", icon: "/images/icons/mcp.svg" },
      ],
    },
    {
      category: "Agentic AI Development Platforms",
      items: [

        { name: "Kubernetes", icon: "/images/icons/kubernetes.svg" },
        { name: "Kubeflow", icon: "/images/icons/Kubeflow.svg" },
        { name: "", icon: "/images/icons/crewAi.svg" },
        { name: "OpenAI Swarm", icon: "/images/icons/apenAiSwarm.svg" },
      ],
    },
    {
      category: "Integration Layer",
      items: [
        { name: "MQTT", icon: "/images/icons/mqtt.svg" },
        { name: "", icon: "/images/icons/rest.svg" },
        { name: "", icon: "/images/icons/grpc.svg" },
        { name: "WebSockets", icon: "/images/icons/websocket.svg" },
      ],
    },
    {
      category: "Deployment Targets",
      items: [
        { name: "Cloud", icon: "/images/icons/cloud.svg" },
        { name: "Edge", icon: "/images/icons/edge.svg" },
        { name: "Gateways", icon: "/images/icons/gateway.svg" },
        { name: "Micro-controllers", icon: "/images/icons/microController.svg" },
      ],
    },
    {
      category: "Monitoring & Governance",
      items: [

        { name: "Prometheus", icon: "/images/icons/prometheus.svg" },
        { name: "Grafana", icon: "/images/icons/grafana.svg" },
        { name: "Secure AI gateways", icon: "/images/icons/secureAiGateway.svg" },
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
                Building the Future with
                <span className="text-primary "> Intelligent Autonomous </span> <br />
                Agents
              </>
            }
            description="Leverage advanced agentic artificial intelligence to design, deploy, and manage intelligent agents that act independently, adapt dynamically, and drive enterprise-wide transformation. "
            buttonText="Get Agentic AI Advice"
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
              "Expertise in autonomous & agentic AI",
              "Custom Solutions Provider",
              "ISO 27001 certified",
            ]}
          />
        </div>
      </section>

      <div
        className="bg-[url('/images/offeringbg.webp')]  bg-cover "
        style={{ backgroundPosition: "center" }}
      >
        <section
          className="container mx-auto backdrop-blur-lg bg-white/10 -mt-10 py-16"
          style={{ backdropFilter: "blur(17.5px" }}
        >
          <h2 className="sm:text-center mt-8 px-3 2xl:p-0">
            Agentic AI Solutions Seasia Infotech Offers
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
          <div className="text-center mt-8">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Get Started Now
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </section>
      </div>

      <section className="bg-[url('/images/agentic-ai.webp')] bg-no-repeat bg-cover bg-fixed py-16">
        <div className="container mx-auto p-3 2xl:p-0">
          <div className={`${style.grid.base}  items-center `}>
            <div className={`${style.grid.span(4)} `}>
              <Icons.AgenticAi className={"mb-4"} />
              <h2 className="text-white">
                Why Choose Us for Agentic AI Development?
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
          title="Engagement Models for Every Need"
          subtitle=""

          items={needsData}
        />
        <div className="text-center sm:mt-8">
          <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
            {" "}
            Choose Your Model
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
                <h2 className="sm:max-w-[80%]">
                  High-Impact Use Cases of Agentic AI Across Major Industries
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

      <HomePortfolioSection />

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16 pt-2">
        <Process
          title="Our Agentic AI Development Process "
          subtitle=""
          steps={stepsData}
        />
      </section>
      <section className="pt-10 pb-20 px-3  2xl:px-0">
        <div className="container mx-auto flex flex-col md:flex-row md:items-center gap-10">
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
        <TechStackSection title='Tools & Technologies We Leverage' techStackData={techStackAgenticAiData} />
      </AOSWrapper>

      <section className="bg-[url('/images/faqBack.webp')]  bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Need
            <span className="text-primary"> Tailored Agentic AI</span>
            Solutions
          </h2>

          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Let's Connect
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
          <h2>Empower Your Business with <span className="text-primary">Intelligent Autonomous Agents</span></h2>
          <p className="mt-5 mb-5 w-full sm:w-[95%] mx-auto">
            Revolutionize your operations with Agentic AI solutions that think,
            adapt, and act independently. Need more details? Discover how to
            develop autonomous agentic AI systems, solve the toughest challenges
            in agentic AI development, and stay ahead of future trends in
            agentic AI - all with a partner who’s obsessed with your success!
          </p>
          <div className="text-center sm:mt-8">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Start Your AI Build
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}


