import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import * as Icon from "../data/icons";
import Link from "next/link";
import * as dataIcons from "../data/icon-shav.jsx";
import { cicdService, chipsData, whyModernize, stepsData, whyModernize2 } from "../data/ai-chatbot-development-experts.ts";
import InnerBanner from "../components/InnerBanner";
import FlexiCard from "../components/FlexiCard";
import FAQAccordion from "../components/FAQAccordion";
import ProvedChips from "../components/ProvedChips";
import * as React from "react";
import Process from '../components/Process';
import BulletListedFlex from "../components/BulletListed-Flex";
import EveryNeed from "../components/EveryNeed";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import Keyhighlight from "../components/Keyhighlight";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";

const keyHighlight = [
  {
    title: "Adoption of Agile delivery with continuous integration best practices",
    icon: Icon.Agile,
  },
  {
    title: "Automated environments with Infrastructure as Code",
    icon: Icon.Infra,
  },
  {
    title: "Real-time pipeline health monitoring and proactive alerts",
    icon: Icon.Pipeline,
  },
];
const needsData = [
  {
    heading: "Dedicated Developer",
    sections: [
      {
        badge: "Best For",
        text: "Long-term or large-scale chatbot projects ",
      },
      {
        badge: "Includes",
        text: " A dedicated expert working as an extension of your team with full-time focus. ",
      },
    ],
  },
  {
    heading: "Pipeline Build & Setup ",
    sections: [
      {
        badge: "What You Get",
        text: "6–12-week sprints for pipeline setup and deployment ",
      },
      {
        badge: "Ideal For",
        text: "Rapid automation for SaaS & web apps ",
      },

    ],
  },
  {
    heading: "Dedicated DevOps Experts ",
    sections: [
      {
        badge: "What You Get",
        text: "Full-time embedded DevOps engineers ",
      },
      {
        badge: "Ideal For",
        text: "Enterprises modernizing legacy systems ",
      }
    ],
  },
];

const faqs = [
  {
    question: "What does a CI/CD service provider do?",
    answer:
      "A CI/CD service provider designs, implements, manages, and optimizes continuous integration and continuous deployment pipelines. They automate the build, test, and release cycles of software, enhancing the speed and reliability of software delivery./CD",
  },
  {
    question: "How can DevOps services speed up software delivery? ",
    answer:
      'DevOps services streamline and automate software development and deployment processes. By integrating practices like continuous integration, continuous deployment, Infrastructure as Code, and proactive monitoring, DevOps significantly reduces deployment times and accelerates software delivery. ',
  },
  {
    question: "What are the best practices for CI/CD pipeline implementation?",
    answer:
      "CI/Key best practices include automating testing and deployments, maintaining consistent environments through Infrastructure as Code, monitoring pipeline health continuously, integrating security checks early (DevSecOps), and regularly reviewing pipeline performance to optimize efficiency.",
  },
  {
    question: "How to automate CI/CD pipelines for SaaS platforms?  ",
    answer:
      'Automating CI/CD pipelines for SaaS platforms involves setting up automated testing frameworks, deploying cloud-native CI/CD tools like Jenkins, GitLab CI, or Azure DevOps, managing infrastructure using Terraform or Ansible, and ensuring continuous monitoring and feedback loops to quickly iterate and improve deployments. ',
  },
  {
    question: "Why use Infrastructure as Code in DevOps?",
    answer:
      "Infrastructure as Code (IaC) ensures environments are provisioned consistently, reducing human errors and enabling version control for infrastructure changes. IaC facilitates repeatable and predictable deployments, making it a cornerstone practice in modern DevOps methodologies./CD",
  },

];
const techStackAiChatbotDevelopmentData = [
  {
    category: "NLP & AI Frameworks",
    items: [
      { name: "Dialogflow", icon: "/images/icons/dialogebox.svg" },
      { name: "", icon: "/images/icons/rasa.svg" },
      { name: "IBM Watson", icon: "/images/icons/ibm.svg" },
      { name: "Microsoft Bot Framework", icon: "/images/icons/microbot.svg" },
      { name: "LangChain", icon: "/images/icons/langChain.svg" },
      { name: "LlamaIndex", icon: "/images/icons/lama.svg" },
      { name: "OpenAI", icon: "/images/icons/openAi.svg" },
      { name: "", icon: "/images/icons/anthropic.svg" },
      { name: "Cohere APIs", icon: "/images/icons/cohere.svg" },
      { name: "", icon: "/images/icons/spacy.svg" },
      { name: "Hugging Face Transformers", icon: "/images/icons/hugFace.svg" },
    ],
  },
  {
    category: "Programming Languages",
    items: [

      { name: "Python", icon: "/images/icons/python.svg" },
      { name: "", icon: "/images/icons/nodejs.svg" },
      { name: "JavaScript", icon: "/images/icons/javaScript.svg" },
      { name: "TypeScript", icon: "/images/icons/typescript.svg" },
      { name: "", icon: "/images/icons/go.svg" },
      { name: "Java", icon: "/images/icons/java.svg" },
    ],
  },
  {
    category: "Cloud Platforms",
    items: [
      { name: "", icon: "/images/icons/aws.svg" },
      { name: "Azure", icon: "/images/icons/azure.svg" },
      { name: "Google Cloud", icon: "/images/icons/googleCloud.svg" },
      { name: "", icon: "/images/icons/oci.svg" },
     
    ],
  },
  {
    category: "Channel Integrations",
    items: [
      { name: "Web", icon: "/images/icons/web.svg" },
      { name: "Mobile apps", icon: "/images/icons/mapp.svg" },
      { name: "WhatsApp", icon: "/images/icons/whatsapp.svg" },
      { name: "Facebook Messenger", icon: "/images/icons/facebook.svg" },
      { name: "Slack", icon: "/images/icons/slack.svg" },
      { name: "Teams", icon: "/images/icons/teams.svg" },
      { name: "Instagram", icon: "/images/icons/instagram.svg" },
      { name: "Telegram", icon: "/images/icons/telegram.svg" },
      { name: "Wechat", icon: "/images/icons/wechat.svg" },
      { name: "Line Voice Channels", icon: "/images/icons/line.svg" },
      { name: "Email", icon: "/images/icons/email.svg" },
      { name: "CRM integrations", icon: "/images/icons/crm.svg" },
      
    ],
  },
];
export default function aiCognitiveTechnologies() {
  return (
    <main>
      <section className={style.bannerBack.base}>
        <div className="container mx-auto h-full flex items-center">
          <InnerBanner
            highlight=""
            title={
              <>
                Transform Customer Engagement with a Leading <span className="text-[#337BFF]">AI Chatbot Development Company</span>
              </>
            }
            description="Partner with Seasia to build intelligent, scalable and custom chatbot solutions that elevate user experience and reduce costs by automating repetitive tasks "
            buttonText="Free Consultation"
            buttonIcon={<Icons.BtnArrowBlue />}
            redirectTo="/contact"
          />
        </div>
      </section>



      <div
        className="bg-[url('/images/offeringbg.webp')]  bg-cover "
        style={{ backgroundPosition: "center" }}
      >
        <section
          className="container mx-auto backdrop-blur-lg   bg-white/10 py-16"
          style={{ backdropFilter: "blur(17.5px" }}
        >
          <h2 className="2xl:text-center mt-8 px-3 2xl:px-12">
            AI-Powered Chatbot Development Services Tailored to Your Business
          </h2>
          <div
            className={`${style.grid.base}  items-start mt-10 offerings-custom 2xl:px-16`}
            style={{ gap: "0" }}
          >
            {cicdService.map((cicdService, index) => {
              const IconComponent = dataIcons[cicdService.iconName];

              return (
                <div
                  className={`${style.grid.span(4)} items splendor`}
                  key={cicdService.id}
                >
                  <FlexiCard
                    title={cicdService.title}
                    description={cicdService.description}
                    icon={<IconComponent />}
                    iconPosition="left"
                  >
                  </FlexiCard>
                </div>
              );
            })}
          </div>
          {/* <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={""}>
              {" "}
              Automate CI/CD
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div> */}
        </section>
        <div className={style.spacer.base}></div>
      </div>

      <section className="bg-[url('/images/modernization/aichatbot-business.webp')] bg-no-repeat bg-cover bg-fixed py-20">
        <div className="container mx-auto">
          <div className={`${style.grid.base}  items-center`}>
            <div className={`${style.grid.span(4)} p-3 2xl:p-0`}>
              <dataIcons.ModernizeReact />
              <h2 className="text-white sm:max-w-[95%]">Why Businesses Choose Our Chatbot Development Services</h2>
            </div>
            <div className={`${style.grid.span(1)} `} />
            <div className={`${style.grid.span(7)}`}>
              <div className="flex flex-col md:flex-row  items-center p-6 backdrop-blur-md ">
                <div
                  className={`flex flex-col w-full md:w-1/2 text-white !border-l-0`}
                  style={{ gap: "" }}
                >
                  {whyModernize.map((modernize, index) => {
                    const IconComponent = dataIcons[modernize.iconName];
                    return (
                      <div
                        className={`py-10 border border-white border-r-0 last:border-b-0 border-t-0 !px-0 md:border-l-0
 `}
                        key={index}
                      >
                        <BulletListedFlex
                          key={modernize.id}
                          title={modernize.title}
                          description={""}
                          icon={<IconComponent />}
                        >
                          {Array.isArray(modernize.description) ? (
                            <ul className="list-disc pl-5">
                              {modernize.description.map((line, i) => (
                                <li key={i} className="text-white">{line}</li>
                              ))}
                            </ul>
                          ) : (
                            <>    {item.description}</>
                          )}
                        </BulletListedFlex>
                      </div>
                    );  
                  })}
                </div>

                <div
                  className={`flex  flex-col w-full md:w-1/2 text-white sm:!border-l-0`}
                  style={{ gap: "0" }}
                >
                  {whyModernize2.map((modernize, index) => {
                    const IconComponent = dataIcons[modernize.iconName];
                    return (
                      <div
                        className={`border border-white border-t sm:border-t-0 border-r-0 last:border-b-0 py-10 !px-0 `}
                        key={index}
                      >
                        <BulletListedFlex
                          key={modernize.id}
                          title={modernize.title}
                          description={""}
                          icon={<IconComponent />}
                        >
                          {Array.isArray(modernize.description) ? (
                            <ul className="list-disc pl-5">
                              {modernize.description.map((line, i) => (
                                <li key={i} className="text-white">{line}</li>
                              ))}
                            </ul>
                          ) : (
                            <>    {item.description}</>
                          )}
                        </BulletListedFlex>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <div className="flex justify-center">
          <EveryNeed
          lgCols={3}
            title="Flexible Engagement Plans for Custom Chatbot Solutions"
            desc={
              <span className="font-normal">
                Choose from flexible models tailored to your business needs when looking
                for a full-scale AI chatbot development company partnership or quick
                expert support.
              </span>
            }
            items={needsData}
          />
        </div>
        <div className="text-center mt-12">
          <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
            {" "}
            Book a Discovery Call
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
              <div className="sticky top-[200px] px-10">
                <h2>
                  Industry-Specific CI/CD & DevOps Solutions

                </h2>
                <Link className="btn btn-lg bg-white  btn-outline  text-black " href={"/industries"}>
                  Industries Solutions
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
          title="Our CI/CD & DevOps Process"
          // subtitle="We follow a structured approach to deliver the best results for our clients."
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
      <div className={style.spacer.base}></div>
    
      <AOSWrapper>
        <TechStackSection title='Technologies & Tools We Use ' techStackData={techStackAiChatbotDevelopmentData} />
      </AOSWrapper>

      {/* <div className={style.spacer.base}></div> */}
      <section className=" bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Need Help Choosing the <span className="text-primary"> Right Toolchain? </span>
          </h2>

          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Request a DevOps Advisory{" "}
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
          {/* <p className="mt-3 mb-6 text-center">
            Everything you need to know about us
          </p> */}
          <FAQAccordion faqs={faqs} accordionName="my-accordion-3" />
        </div>
      </section>

      <section className=" bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2 className="sm:max-w-[85%]">
            Ready to Accelerate Your <span className="text-primary">Software Delivery </span>
            with CI/CD & DevOps?
          </h2>
          <p className="mt-5 mb-5 w-full 2xl:w-[60%] mx-auto">
            Whether you are initiating CI/CD automation or scaling sophisticated DevOps practices across multi-cloud environments, our expert teams are here to deliver custom CI/CD and DevOps solutions that enhance reliability, speed up innovation, and foster growth.
          </p>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Request CI/CD Assessment
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}


