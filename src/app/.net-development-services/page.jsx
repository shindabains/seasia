// export const metadata = {
//   title: ".Net Developemnt",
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
    iconName: "DotnetAppIcon",
    title: "Custom .NET Application Development",
    description:
      "Tailored enterprise apps with ASP.NET Core, Blazor, and .NET Framework.",
  },
  {
    id: "13634",
    iconName: "DotnetWebReal",
    title: "Web & Real-Time Apps",
    description:
      "Scalable platforms, dashboards, and live interaction solutions via ASP.NET development services.",
  },
  {
    id: "13s634",
    iconName: "DotnetAPI",
    title: "APIs & Microservices",
    description:
      "Lightweight, containerized services using full-stack .NET development.",
  },
  {
    id: "13sws634",
    iconName: "DotnetCrossPlatform",
    title: "Mobile & Cross-Platform Apps",
    description:
      "Xamarin-based solutions with strong .NET backend development for mobile apps.",
  },
  {
    id: "13swsss634",
    iconName: "JsCodeIcon",
    title: "Cloud & Backend Integrations",
    description:
      "ASP.NET Core systems integrated with Azure, AWS, and databases.",
  },
];

// --------- Why Section data --------
const whyModernize = [
  {
    id: "1",
    iconName: "DotnetExpertise",
    title: "Proven .NET Expertise -",
    description:
      "Delivering reliable .NET development services with 200+ enterprise projects completed.",
    link: "#",
  },
  {
    id: "2",
    iconName: "DotnetHire",
    title: "Hire Skilled .NET Developers -",
    description:
      "Access certified Azure and .NET specialists for scalable solutions.",
    link: "#",
  },
];

const whyModernize2 = [
  {
    id: "1",
    iconName: "DotnetSecure",
    title: "Modern & Secure Architecture -",
    description:
      "Implementing SOLID principles, CI/CD pipelines, and security-first design.",
    link: "#",
  },
  {
    id: "2",
    iconName: "DotneOptimize",
    title: "Optimized Performance -",
    description:
      "Efficient caching, logging, and streamlined backend processes for fast execution.",
    link: "#",
  },
  {
    id: "3",
    iconName: "DotnetSolutions",
    title: "Cloud-Ready Solutions -",
    description:
      "Microservices, containerized apps, and Azure-based integrations for future-ready systems.",
    link: "#",
  },
];

// --------- Book a Free Consultation data --------
const needsData = [
  {
    heading: "Custom .NET Development",
    sections: [
      {
        badge: "Ideal For",
        text: "New enterprise-grade applications",
      },
      {
        badge: "What's Included",
        text: "End-to-end architecture, features, and UI/UX design",
      },
    ],
  },
  {
    heading: "Microservices & API Delivery",
    sections: [
      {
        badge: "Ideal For",
        text: "Modular, scalable backends",
      },
      {
        badge: "What's Included",
        text: "REST APIs, containerization, and CI/CD pipelines",
      },
    ],
  },
  {
    heading: "Legacy Modernization",
    sections: [
      {
        badge: "Ideal For",
        text: "Older .NET apps",
      },
      {
        badge: "What's Included",
        text: "Refactoring, performance optimization, cloud migration",
      },
    ],
  },
  {
    heading: "Mobile via Xamarin",
    sections: [
      {
        badge: "Ideal For",
        text: "Cross-platform mobile projects",
      },
      {
        badge: "What's Included",
        text: "Xamarin apps with backend integration",
      },
    ],
  },
];

// -------- Industry Section data --------
const chipsData = [
  {
    title: "Healthcare",
    description:
      "HIPAA-compliant web and mobile platforms built with .NET development services.",
  },
  {
    title: "Finance",
    description:
      "Secure banking and transaction systems with Azure integration and custom .NET application development.",
  },
  {
    title: "Manufacturing & Logistics",
    description: "Real-time monitoring and IoT-enabled dashboards.",
  },
  {
    title: "Retail & eCommerce",
    description:
      "Omnichannel platforms, personalized shopping experiences, and seamless payment integrations.",
  },

  {
    title: "GovTech",
    description:
      "Citizen portals, e-governance platforms, and secure compliance-ready .NET solutions. ",
  },
  {
    title: "EdTech",
    description:
      "Interactive learning platforms, LMS, and AI-driven assessments built with .NET. ",
  },
  {
    title: "Real Estate",
    description:
      "Property management systems, ERP, and digital rental solutions powered by .NET. ",
  },
];

// --------- Client Stories data --------
const caseStudiesData = [
  {
    title: "Global Finance Platform",
    points: [
      "Seasia modernized legacy systems into scalable ASP.NET Core and Azure architectures, boosting performance and reliability.",
    ],
  },
  {
    title: "Healthcare SaaS Solution",
    points: [
      "Built HIPAA-compliant platforms for patient management and telehealth with custom .NET application development.",
    ],
  },
  {
    title: "Logistics & Supply Chain App",
    points: [
      "Developed real-time dashboards and Xamarin mobile apps, enabling seamless cross-platform engagement.",
    ],
  },
];

// --------- Process Section data --------
const stepsData = [
  {
    icon: Icons.DiscoveryPlanning,
    title: "Discovery & Planning",
    description:
      "Define use cases, tech stack, and business goals for .NET development services.",
  },
  {
    icon: Icons.DotnetDesign,
    title: "Architecture & Design",
    description:
      "Build scalable microservices or modular monoliths with clean design patterns.",
  },
  {
    icon: Icons.DotnetDevelopment,
    title: "Development & Optimization",
    description:
      "Apply SOLID principles, async programming, caching, auto-mapping, and compression for efficient .NET development.",
  },
  {
    icon: Icons.DotnetCICD,
    title: "CI/CD & Testing",
    description:
      "Agile delivery, test-driven development, DevOps practices, and automated pipelines.",
  },
  {
    icon: Icons.DotnetSupport,
    title: "Deployment & Support",
    description:
      "Launch on Azure/AWS, track performance, and provide ongoing maintenance and updates.",
  },
];

// -------- FAQ data --------
const faqs = [
  {
    question: "Why choose .NET for enterprise apps?",
    answer:
      "Secure, high performance, cross-platform framework backed by Microsoft — ideal for building scalable enterprise-grade applications.",
  },
  {
    question: "How much does a .NET project cost?",
    answer:
      "Cost depends on project complexity and features. Contact us for a custom project estimate based on requirements and timeline.",
  },
  {
    question: "Can you modernize existing legacy .NET systems?",
    answer:
      "Yes — we offer full .NET modernization including migration from older .NET Framework to .NET Core/.NET 8, microservices refactoring, performance upgrades, and cloud enablement.",
  },
  {
    question: "Which practices ensure high-quality .NET code?",
    answer:
      "Industry-standard practices such as SOLID architecture, dependency injection, async programming, automated testing (TDD), CI/CD pipelines, and regular security audits.",
  },
  {
    question: "Do you support deployments on Azure?",
    answer:
      "Yes — end-to-end Azure deployment including Kubernetes (AKS), Azure Functions, App Services and .NET backend for mobile and web applications.",
  },
];


// ------------------------------------ Main Content ------------------------------------
export default function dotNetDevelopment() {
  const netDevelopmetServiceData = [
    {
      category: "Frameworks",
      items: [
        {
          name: "ASP.NET Core",
          icon: "/images/icons/dotNet.svg",
        },
        {
          name: "Blazor",
          icon: "/images/icons/blazor.svg",
        },
        {
          name: "Xamarin",
          icon: "/images/icons/xamarin.svg",
        },
        {
          name: ".NET Framework",
          icon: "/images/icons/dotnetframework.svg",
        },
        {
          name: ".NET 9",
          icon: "/images/icons/dotnet9.svg",
        },
      ],
    },
    {
      category: "Cloud & DevOps",
      items: [
        {
          name: "Azure App Service",
          icon: "/images/icons/azureappservice.svg",
        },
        {
          name: "Functions",
          icon: "/images/icons/azureFunctions.svg",
        },
        {
          name: "AKS",
          icon: "/images/icons/aks.svg",
        },
        {
          name: "Azure DevOps",
          icon: "/images/icons/azureDevops.svg",
        },
        {
          name: "Docker",
          icon: "/images/icons/docker.svg",
        },
      ],
    },
    {
      category: "Architectures",
      items: [
        {
          name: "Microservices",
          icon: "/images/icons/microServiceInsurance.svg",
        },
        {
          name: "",
          icon: "/images/icons/solid.svg",
        },
        {
          name: "CI/CD",
          icon: "/images/icons/cicd.svg",
        },
      ],
    },
    {
      category: "Optimization",
      items: [
        {
          name: "",
          icon: "/images/icons/inmemorycaching.svg",
        },
        {
          name: "",
          icon: "/images/icons/responsecompression.svg",
        },
        {
          name: "",
          icon: "/images/icons/structuredlogging.svg",
        },
        {
          name: "AutoMapper",
          icon: "/images/icons/automapper.svg",
        },
      ],
    },
    {
      category: "Best Practices",
      items: [
        {
          name: "TDD",
          icon: "/images/icons/tdd.svg",
        },
        {
          name: "Agile methodology",
          icon: "/images/icons/agile.svg",
        },
        {
          name: "",
          icon: "/images/icons/documentation.svg",
        },
        {
          name: "",
          icon: "/images/icons/modularsystems.svg",
        },
        {
          name: "",
          icon: "/images/icons/securecoding.svg",
        },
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
                Enterprise-Grade{" "}
                <span className="text-[#337BFF]">
                  .NET Development Services
                </span>
                That Drive Business Success
              </>
            }
            highlight=""
            description={
              <>
                Unlock the power of Microsoft technologies with our expert .NET
                development services. Get robust, flexible, and secure
                applications ranging from cloud-native microservices to
                modernized legacy systems. As a trusted .NET development
                company, we deliver tailored solutions designed to accelerate
                growth and maximize ROI.
              </>
            }
            buttonText="Get .NET Advice"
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
              "200+ Successful .NET Projects Delivered",
              "Microsoft-Certified Partner with Skilled Azure & AWS Architects",
              "Full-Stack .NET & Cloud Expertise",
            ]}
          />
        </div>
      </section>

      {/* --------- Offerings Section --------- */}
      <div
        className="bg-[url('/images/offeringbg.webp')]  bg-cover"
        style={{ backgroundPosition: "center" }}
      >
        <section
          className="container mx-auto backdrop-blur-lg  bg-white/10 -mt-10 py-16"
          style={{ backdropFilter: "blur(17.5px" }}
        >
          <h2 className="text-center mt-8 px-3 2xl:p-0">
            .NET Development Services We Offer
          </h2>
          <div
            className={`${style.grid.base}  items-start mt-10 offerings-custom 2xl:px-16`}
            style={{ gap: "0" }}
          >
            {offerings.map((offering, index) => {
              const IconComponent = Icons[offering.iconName];
              return (
                // <div
                //   className={`${style.grid.span(
                //     4
                //   )} nth-[3n]:!border-b-[#cdcdcd] nth-[3]:border-b! items`}
                //   key={offering.id}
                // >
                  <div
  className={`${style.grid.span(4)} ${
    index !== 2 ? "border-b border-[#cdcdcd]" : ""
  } items`}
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
              Let's Architect Your Integrated Microsoft Ecosystem{" "}
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div> */}
        </section>
      </div>

      {/* --------- Why Choose Us Section --------- */}
      <section className="bg-[url('/images/whyimg-microsoftImg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
        <div className="container mx-auto">
          <div className={`${style.grid.base} items-center`}>
            <div className={`${style.grid.span(4)} p-3 2xl:p-0`}>
              <Icons.DotnetWhyIcon />
              <h2 className="text-white">
                Why Choose Seasia as Your .NET Development Company
              </h2>
            </div>
            {/* <div className={`${style.grid.span(1)} `} /> */}
            <div className={`${style.grid.span(8)}`}>
              <div className="md:flex items-center mt-6 !border-l-0 offerings-odd min-w-[fit-content] bg-[#0F193382] text-white p-10 backdrop-blur-md ">
                <div className={`items-start `} style={{ gap: "0" }}>
                  {whyModernize.map((modernize, index) => {
                    const IconComponent = Icons[modernize.iconName];
                    return (
                      <div
                        className={`items !border-b  !pl-4 !border-r-0 !border-[#CDCDCD] last:md:!border-b-0 block`}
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
                        className={`items !border-b  !pl-4 md:pl-[60px] !border-r-0 md:!border-l !border-[#CDCDCD] last:!border-b-0 block`}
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
          title="Flexible .NET Engagement Models"
          subtitle=""
          items={needsData}
        />

        <div className="text-center mt-15">
          <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
            {" "}
            Choose Your .NET Model
            <Icons.BtnArrowBlue className={"ms-2"} />
          </Link>
        </div>
      </section>

      {/* ---------   Industry Specific  --------- */}
      <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/AI-ML-Industry-img.webp')] bg-cover bg-no-repeat bg-left bg-fixed py-0 px-3">
        <div className="container mx-auto">
          <div
            className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
              }`}
          >
            <div
              className={`${style.grid.span(5)} text-white self-stretch py-20`}
            >
              <div className="sticky top-[200px]">
                <h2 className=" lg:pe-18 lg:me-10 lg:max-w-[500px]">
                  Industry-Centric .NET Solutions
                </h2>

                <Link href="/industries" className="btn bg-white text-black btn-outline">
                    Explore more

                    <span className="text-primary">
                      <Icons.BtnArrow />
                    </span>
                  </Link>

                {/* <div className="text-center lg:text-start mt-5">
                  <Link
                    className="btn btn-lg text-[#2C2C2C] bg-white  btn-outline  "
                    href={""}
                  >
                    {" "}
                    Discover .NET Solutions
                    <Icons.BtnArrowBlue className={"ms-2"} />
                  </Link>
                </div> */}
              </div>
            </div>
            <div
              className={`${style.grid.span(7)} text-white bg-[#1B1B1B] p-20`}
            >
              <ProvedChips data={chipsData} />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Client Stories ----------- */}
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat custom-aimlpage-clientsec bg-cover bg-fixed py-20">
        <ProvenResults
          title="Client success Stories"
          desc=""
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
          title={<> Our .NET Development Process</>}
          subtitle=""
          steps={stepsData}
        />
      </section>

      {/* ---------- Technologies & Tools Section -------- */}

      <AOSWrapper>
        <TechStackSection
          title="Technologies & Tools We Excel In"
          techStackData={netDevelopmetServiceData}
        />
      </AOSWrapper>

      {/* ----------- Need Help Section ---------- */}
      {/* <section className="py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Find the{" "}
            <span className="text-primary"> Perfect Microsoft Stack </span> for
            Your Needs
          </h2>

          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={""}>
              {" "}
              Request a Free AI/ML Tech Advisory{" "}
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section> */}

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
          <div className="mt-6">
            <FAQAccordion faqs={faqs} accordionName="my-accordion-3" />
          </div>
        </div>
      </section>

      {/* ----------- Talk to Expert Section ---------- */}
      <section className="py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Ready to Build Your Next{" "}
            <span className="text-primary">.NET Solution? </span>
          </h2>
          <p className="mt-5 mb-5 w-full 2xl:w-[75%] mx-auto">
            From high-performing enterprise systems to next-gen mobile apps with
            Xamarin, Seasia Infotech is your trusted partner for reliable,
            scalable, and secure .NET backend development for mobile apps.
          </p>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Start Your .NET Project <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
