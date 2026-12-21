// export const metadata = {
//   title: "Microsoft Tech",
//   description: "Learn more about our cloud transformation services",
// };

import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import Link from "next/link";
import Image from "next/image";
import InnerBanner from "../components/InnerBanner";
import FlexiCard from "../components/FlexiCard";
import FAQAccordion from "../components/FAQAccordion";
import TrustedExcellence from "../components/TrustedExcellence";
import ProvedChips from "../components/ProvedChips";
import ProvenResults from "../components/ProvenResults";
import HomePortfolioSection from "../components/HomePortfolioSection";
import Process from "../components/Process";
import EveryNeed from "../components/EveryNeed";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";

// -------- We Offer Boxes data --------
const offerings = [
  {
    id: "134334",
    iconName: "MSBoatIcon",
    title: "Microsoft Azure Development",
    description:
      "Build and deploy scalable, cost-optimized cloud applications with our Microsoft Azure development services.",
  },
  {
    id: "13634",
    iconName: "MSTechBrain",
    title: ".NET Application Development",
    description:
      "We provide custom Microsoft .NET application development, creating reliable and modern enterprise apps for web, mobile, and desktop.",
  },
  {
    id: "13s634",
    iconName: "MSChatboat",
    title: "Microsoft SharePoint Consulting",
    description:
      "Enhance collaboration with our SharePoint-based document management solutions and secure intranet portals, which streamline information flow.",
  },
  {
    id: "13sws634",
    iconName: "MSDynamics",
    title: "Microsoft Dynamics 365 Development",
    description:
      "We customize and integrate CRM/ERP modules with Microsoft Dynamics 365 for a unified, 360-degree view of your business operations.",
  },
  {
    id: "13swsss634",
    iconName: "MSAIIcon",
    title: "Microsoft 365 Integration",
    description:
      "Achieve a connected workplace with our seamless Microsoft 365 migration and integration services for tools like Teams and OneDrive.",
  },
  {
    id: "13swssssw634",
    iconName: "MSPowerSol",
    title: "Power Platform Solutions",
    description:
      "Leverage the Microsoft Power Platform to develop low-code apps, automate workflows, and create BI dashboards for actionable intelligence.",
  },
  {
    id: "13sdws634",
    iconName: "MSBoatIcon",
    title: "Xamarin Mobile App Development",
    description:
      "Build high-performance, cross-platform mobile applications with Xamarin, maximizing code reuse for iOS and Android.",
  },
  {
    id: "13swdesss634",
    iconName: "MSTechBrain",
    title: "Microsoft DevOps Services",
    description:
      "Accelerate release cycles and foster innovation by implementing CI/CD pipelines with our Microsoft DevOps Services.",
  },
];

// --------- Why Section data --------
const whyModernize = [
  {
    id: "1",
    iconName: "ExtensiveAWS",
    title: "Certified Gold Partner Proficiency -",
    description:
      "Our elite status shows that we are experts in providing the best Microsoft Cloud Solutions.",
    link: "#",
  },
  {
    id: "2",
    iconName: "ComprehensiveAWS",
    title: "Holistic Project Lifecycle Management - ",
    description:
      "We handle everything for our Microsoft Technology Services, from coming up with the first plan to helping after the launch.",
    link: "#",
  },
];

const whyModernize2 = [
  {
    id: "1",
    iconName: "CertifiedAWS",
    title: "Strategic Cloud-First Approach - ",
    description:
      "Using Microsoft Azure Development best practices, we design structures that can grow and last into the future.",
    link: "#",
  },
  {
    id: "2",
    iconName: "RobustSecurity",
    title: "Security & Compliance by Design - ",
    description:
      "Our solutions are built to be secure and compliant with global standards like GDPR and HIPAA. Our products are made to be safe and follow international rules like HIPAA and GDPR.",
    link: "#",
  },
  {
    id: "3",
    iconName: "AdvancedCloudInnovation",
    title: "Integrated Ecosystem Maximization - ",
    description:
      "We connect all of your Microsoft technologies, from Azure to Dynamics 365, to get the most out of your money.",
    link: "#",
  },
];

// --------- Book a Free Consultation data --------
const needsData = [
  {
    heading: "Cloud Migration & Azure Setup",
    sections: [
      {
        badge: "Ideal For",
        text: "Cloud transitions or Azure optimization.",
      },
      {
        badge: "What's Includes",
        text: "IaaS/PaaS strategy, governance, secure configuration, and cost monitoring.",
      },
    ],
  },
  {
    heading: "NET App Modernization",
    sections: [
      {
        badge: "Ideal For",
        text: "Modernizing legacy apps for better agility.",
      },
      {
        badge: "What's Includes",
        text: "Code analysis, microservices design, and re-platforming with Microsoft .NET Application Development.",
      },
    ],
  },
  {
    heading: "Power Platform Automation",
    sections: [
      {
        badge: "Ideal For",
        text: "Automating manual tasks and workflows.",
      },
      {
        badge: "What's Includes",
        text: "Workflow discovery, custom Power Apps development, and RPA with Power Automate.",
      },
    ],
  },
  {
    heading: "SharePoint & Intranet Solutions",
    sections: [
      {
        badge: "Ideal For",
        text: "Improving internal communication.",
      },
      {
        badge: "What's Includes",
        text: "Microsoft SharePoint Consulting for custom portals, content management, and Teams integration.",
      },
    ],
  },
];

// -------- Industry Section data --------
const chipsData = [
  {
    title: "Healthcare",
    description:
      "Build HIPAA-compliant systems and analytics platforms with Microsoft Cloud Solutions.",
  },
  {
    title: "Finance",
    description:
      "Develop secure financial apps with .NET and create risk management dashboards with Power BI.",
  },
  {
    title: "Education",
    description:
      "Deploy collaborative platforms with Microsoft 365 and manage student data with Dynamics 365.",
  },
  {
    title: "Retail & E-commerce",
    description:
      "Use Dynamics 365 for unified commerce, Azure AI for personalization, and Power Platform for automation.",
  },
  {
    title: "Government & Public Sector ",
    description:
      "Secure Microsoft Azure Development for public services and SharePoint for document management.",
  },
];

// --------- Client Stories data --------
const caseStudiesData = [
  {
    title: "",
    points: ["Modernizing legacy systems with Microsoft Azure Development."],
  },
  {
    title: "",
    points: [
      "Achieving a 360-degree customer view with Microsoft Dynamics 365 Development.",
    ],
  },
  {
    title: "",
    points: [
      "Boosting employee engagement with custom Microsoft SharePoint Consulting.",
    ],
  },

  {
    title: "",
    points: ["Reaching more users faster with Xamarin Mobile App Development."],
  },
];

// --------- Process Section data --------
const stepsData = [
  {
    icon: Icons.DiscoveryPlanning,
    title: "Discovery & Strategy",
    description:
      "We collaborate with you to define project goals, requirements, and a strategic roadmap",
  },
  {
    icon: Icons.ArchitectureDesign,
    title: "Architecture & Design",
    description:
      "Our architects design a scalable and secure system blueprint for your cloud or hybrid infrastructure.",
  },
  {
    icon: Icons.MSAgile,
    title: "Agile Development & Integration",
    description:
      "Our teams use agile methodologies to develop and integrate solutions with transparency and continuous feedback.",
  },
  {
    icon: Icons.TestingOptimization,
    title: "Quality Assurance & Deployment",
    description:
      "We conduct rigorous testing for a flawless deployment, using Microsoft DevOps Services to automate for speed and reliability.",
  },
  {
    icon: Icons.SupportIcon,
    title: "Managed Support & Evolution",
    description:
      "We offer proactive monitoring, maintenance, and ongoing support to ensure your solution delivers long-term value.",
  },
];

// -------- FAQ data --------
const faqs = [
  {
    question: "Why should my business choose Microsoft Azure?",
    answer:
      "Azure's Microsoft Cloud Solutions are a powerful and unified solution because they have seamless hybrid capabilities, high security, and extensive connections with other Microsoft technologies. ",
  },
  {
    question: "How does Dynamics 365 unify operations?",
    answer:
      "Our Microsoft Dynamics 365 Development combines CRM and ERP features to break down data silos, so your teams can all operate from the same source of truth.",
  },
  {
    question: "What makes .NET a top choice for enterprise apps?",
    answer:
      "Microsoft .NET Application Development is a fast, cross-platform framework for creating commercial apps that are safe and can grow.",
  },
  {
    question: "Who can use Microsoft Power Platform?",
    answer:
      "Microsoft Power Platform Solutions are made for business customers so they can create apps and automate operations without having to write a lot of code.",
  },
  {
    question: "Is Xamarin a good choice for mobile development?",
    answer:
      "Yes, Xamarin Mobile App Development is a cheap way to build cross-platform business apps that employ a lot of C# code.",
  },
];

// ------------------------------------ Main Content ------------------------------------
export default function microsoftTech() {
  const azureDotnetTechStackData = [
    {
      category: "Cloud & Infrastructure",
      items: [
        { name: "Microsoft Azure", icon: "/images/icons/azure.svg" },
        { name: "Azure Functions", icon: "/images/icons/azureFunctions.svg" },
        { name: "Kubernetes", icon: "/images/icons/kubernetes.svg" },
        { name: "Azure Kubernetes Service (AKS)", icon: "/images/icons/aks.svg" },
        { name: "Azure DevOps", icon: "/images/icons/azureDevops.svg" },
      ],
    },
    {
      category: "App Frameworks",
      items: [
        { name: "ASP.NET Core", icon: "/images/icons/dotNet.svg" },
        { name: "Blazor", icon: "/images/icons/blazor.svg" },
        { name: "Xamarin", icon: "/images/icons/xamarin.svg" },
        { name: "MAUI", icon: "" },
      ],
    },
    {
      category: "Data & BI",
      items: [
        { name: "SQL Server", icon: "/images/icons/sqlServer.svg" },
        { name: "Azure Cosmos DB", icon: "/images/icons/cosmosDb.svg" },
        { name: "Azure Synapse", icon: "/images/icons/azureSynapse.svg" },
        { name: "Power BI", icon: "/images/icons/powerBi.svg" },
      ],
    },
    {
      category: "Productivity & Collaboration",
      items: [
        { name: "Microsoft 365", icon: "/images/icons/microsoft365.svg" },
        { name: "Teams", icon: "/images/icons/teams.svg" },
        { name: "OneDrive", icon: "/images/icons/oneDrive.svg" },
        { name: "Outlook", icon: "/images/icons/outlook.svg" },
        { name: "SharePoint Online", icon: "/images/icons/sharepoint.svg" },
      ],
    },
    {
      category: "Automation & AI",
      items: [
        { name: "Power Automate", icon: "/images/icons/powerAutomate.svg" },
        { name: "Microsoft Power Apps", icon: "/images/icons/powerApps.svg" },
        { name: "Azure Cognitive Services", icon: "/images/icons/cognitiveServices.svg" },
      ],
    },
  ];

  return (
    <main>
      {/* --------- Banner Section --------- */}
      <section className={style.bannerBack.base}>
        <div className="container mx-auto h-full flex items-center">
          <InnerBanner
            title={
              <>
                Microsoft Technology Services for{" "}
                <span className="text-[#337BFF]">
                  Scalable, Secure, and Smart Digital Transformation
                </span>
              </>
            }
            highlight=""
            description="With our top-notch Microsoft Technology Services, you can design, build, and run digital infrastructures that help businesses develop and run more smoothly. We provide your business the tools it needs to create quicker, work better, and grow safely by making the most of Microsoft Cloud Solutions."
            buttonText="Consult Our Experts"
            buttonIcon={<Icons.BtnArrowBlue />}
            redirectTo="/contact"
          />
        </div>
      </section>

      {/* --------- Trusted Excellence Section --------- */}
      <section className=" bg-[url('/images/glimpse.webp')] bg-no-repeat bg-position">
        <div className="container mx-auto">
          <TrustedExcellence
            title={"Trusted Excellence"}
            items={[
              "200+ Microsoft Projects Delivered",
              "Microsoft Gold Partner",
              "ISO 27001",
              "CMMI Level 5",
            ]}
          />
        </div>
      </section>

      {/* --------- Offerings Section --------- */}
      <div
        className="bg-[url('/images/offeringbg.webp')]  bg-cover "
        style={{ backgroundPosition: "center" }}
      >
        <section
          className="container mx-auto backdrop-blur-lg custom-tailoredsec   bg-white/10 -mt-10 py-16"
          style={{ backdropFilter: "blur(17.5px" }}
        >
          <h2 className="text-center mt-8 px-3 2xl:p-0">
            Microsoft Services We Offer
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
                  ></FlexiCard>
                </div>
              );
            })}
          </div>
          {/* <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={""}>
              {" "}
              Build Your Integrated System
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div> */}
        </section>
      </div>

      {/* --------- Why Choose Us Section --------- */}
      <section className="bg-[url('/images/whyimg-microsoftImg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
        <div className="container mx-auto">
          <div className={`${style.grid.base} items-center`}>
            <div className={`${style.grid.span(3)} p-3 2xl:p-0`}>
              <Icons.MSWhyIcon />
              <h2 className="text-white">
                Let's Architect Your Integrated Microsoft Ecosystem
              </h2>
            </div>
            <div className={`${style.grid.span(1)} `} />
            <div className={`${style.grid.span(8)}`}>
              <div className="md:flex items-center mt-6 border-l-0! offerings-odd  2xl:min-w-fit bg-[#0F193382] text-white p-10 backdrop-blur-md ">
                <div className={`items-start `} style={{ gap: "0" }}>
                  {whyModernize.map((modernize, index) => {
                    const IconComponent = Icons[modernize.iconName];
                    return (
                      <div
                        className={`items !border-b 2xl:min-w-[500px] !pl-4 !border-r-0 !border-[#CDCDCD] last:md:!border-b-0 block`}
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

                <div className={`items-start`} style={{ gap: "0" }}>
                  {whyModernize2.map((modernize, index) => {
                    const IconComponent = Icons[modernize.iconName];
                    return (
                      <div
                        className={`items !border-b 2xl:min-w-[500px] !pl-4 md:pl-[60px] !border-r-0 md:!border-l !border-[#CDCDCD] last:!border-b-0 block`}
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
        </div>
      </section>

      {/* ---------  Flexible Engagement  --------- */}
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <EveryNeed
          title="Engagement Models for Microsoft-Based Projects"
          subtitle=""
          items={needsData}
        />

        <div className="text-center mt-15">
          <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
            {" "}
            Explore Microsoft Solutions
            <Icons.BtnArrowBlue className={"ms-2"} />
          </Link>
        </div>
      </section>

      {/* ---------   Industry Specific  --------- */}


      <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
        <div className="container mx-auto">
          <div
            className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
              }`}
          >
            <div className={`${style.grid.span(5)} text-white self-stretch`}>
              <div className="sticky top-[200px] px-4">
                <h2 className="mb-5 lg:pe-18 lg:me-10">
                  Industry-Specific Microsoft Solutions
                </h2>
                <Link className="btn btn-lg bg-white  btn-outline text-[#2C2C2C] mt-6 " href={"/industries"}>
                  {" "}
                  Explore more
                  <Icons.BtnArrowBlue className={"ms-2 [&_path]:fill-[#337BFF]"} />
                </Link>
              </div>
            </div>

            <div className={`${style.grid.span(7)} text-white`}>
              <ProvedChips data={chipsData} />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Client Stories ----------- */}
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat custom-aimlpage-clientsec bg-cover bg-fixed py-20">
        <ProvenResults
          title="Client success Stories"
          desc="Discover how our Microsoft technology services have transformed businesses like yours. We deliver measurable results, from enhancing operational agility to creating new revenue streams. Explore our success stories in: "
          linkText="View More"
          linkHref="/case-studies"
          caseStudies={caseStudiesData}
        />
      </section>

      {/* ---------- Case Study Section ----------- */}
      <HomePortfolioSection />

      {/* ---------- Process Section -------- */}
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
        <Process
          title={<>Our Microsoft Development Process </>}
          subtitle=""
          steps={stepsData}
        />
      </section>

      {/* ---------- Technologies & Tools Section -------- */}

      <AOSWrapper>
        <TechStackSection title='Technology Stack & Tools' techStackData={azureDotnetTechStackData} />
      </AOSWrapper>

      {/* ----------- Need Help Section ---------- */}
      <section className="py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Find the{" "}
            <span className="text-primary"> Perfect Microsoft Stack </span> for
            Your Needs
          </h2>

          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Let's Connect{" "}
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section>

      {/* ----------- What They Say Section ---------- */}
      <section className="cotainer mx-auto ">
        <WhatTheySay />
      </section>

      {/* ----------- Insights Section ---------- */}
      <section className="container mx-auto ">
        <InsightsResources />
      </section>

      {/* ----------- FAQ Section ---------- */}
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover   py-20 px-3 2xl:px-0">
        <div className="container mx-auto">
          <h2 className="text-center">Frequently asked questions</h2>
          {/*
*/}
          <div className="mt-6">
            <FAQAccordion faqs={faqs} accordionName="my-accordion-3" />
          </div>
        </div>
      </section>

      {/* ----------- Talk to Expert Section ---------- */}
      <section className="py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Ready to Power Up with{" "}
            <span className="text-primary">Microsoft Technologies?</span>
          </h2>
          <p className="mt-5 mb-5 w-full 2xl:w-[75%] mx-auto">
            From Microsoft SharePoint Consulting to .NET Application
            Development, we are your dedicated partner for the entire Microsoft
            ecosystem. Let's build a secure and scalable foundation for your
            business's future.
          </p>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Start Your Consultation{" "}
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
