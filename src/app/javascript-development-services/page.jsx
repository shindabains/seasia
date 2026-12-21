// export const metadata = {
//   title: "JS Frameworks",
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
    iconName: "JsCodeIcon",
    title: "React & Next.js Development",
    description:
      "Build modern SPAs and SSR apps with top JS frameworks, ensuring high performance and scalability.",
  },
  {
    id: "13634",
    iconName: "JsVueNextIcon",
    title: "Vue.js & Nuxt.js Development",
    description:
      "Use lightweight JavaScript frameworks with fast onboarding, strong SEO support, and quick deployment.",
  },
  {
    id: "13s634",
    iconName: "JsAngular",
    title: "Angular & Angular Universal Development",
    description:
      "Create enterprise-scale solutions with structured frontend JS frameworks featuring routing, forms, and security.",
  },
  {
    id: "13sws634",
    iconName: "JsSveleteKit",
    title: "Svelte & SvelteKit Solutions",
    description:
      "Utilize next-gen lightweight JavaScript frameworks to deliver unmatched speed and efficiency. ",
  },
  {
    id: "13swsss634",
    iconName: "JsCustomIcon",
    title: "Custom JavaScript Development Services",
    description:
      "We deliver tailored JavaScript frameworks for web development and enterprise solutions from micro frontends to full-stack apps. ",
  },
  {
    id: "13swssssw634",
    iconName: "JsConsulting",
    title: "Framework Consulting & Optimization",
    description:
      "Expert JavaScript frameworks comparison and guidance on how to choose the right JS framework for your project, with optimization for performance and scalability.",
  },
];

// --------- Why Section data --------
const whyModernize = [
  {
    id: "1",
    iconName: "ExtensiveAWS", //
    title: "Mastery Across All Major JS Frameworks -",
    description:
      "Expertise in React, Angular, Vue, Svelte, and other best JavaScript frameworks. ",
    link: "#",
  },
  {
    id: "2",
    iconName: "JsAgnostic",
    title: "Framework-Agnostic Approach - ",
    description:
      "We recommend the right JavaScript frameworks for web development based on your business needs.",
    link: "#",
  },
];

const whyModernize2 = [
  {
    id: "1",
    iconName: "CertifiedAWS", //
    title: "Enterprise-Ready Expertise - ",
    description:
      "Proven experience in JavaScript frameworks for building scalable web apps across industries.",
    link: "#",
  },
  {
    id: "2",
    iconName: "JsPerformance",
    title: "Performance-First Development - ",
    description:
      "High-performing SPAs and SSR apps optimized with SSG, hydration, and lazy loading.",
    link: "#",
  },
  {
    id: "3",
    iconName: "JsPartners",
    title: "Trusted Development Partner - ",
    description:
      "Recognized as a leading JavaScript development company by global enterprises and startups.",
    link: "#",
  },
];

// --------- Book a Free Consultation data --------
const needsData = [
  {
    heading: "Full-Stack Development ",
    sections: [
      {
        badge: "Ideal For",
        text: "You need complete product ownership",
      },
      {
        badge: "What's Includes",
        text: "End-to-end builds with React + Node.js or Vue + Firebase stacks",
      },
    ],
  },
  {
    heading: "Frontend-Only Development ",
    sections: [
      {
        badge: "Ideal For",
        text: "The focus is sleek, high-performance UI ",
      },
      {
        badge: "What's Includes",
        text: "UX-driven interfaces, accessibility enhancements, and performance tuning ",
      },
    ],
  },
  {
    heading: "Framework Migration",
    sections: [
      {
        badge: "Ideal For",
        text: "Legacy apps are slowing you down",
      },
      {
        badge: "What's Includes",
        text: "Smooth upgrades from jQuery or outdated frameworks to React, Vue, or Svelte",
      },
    ],
  },
  {
    heading: "Custom Framework Solutions",
    sections: [
      {
        badge: "Ideal For",
        text: "Your business demands unique solutions ",
      },
      {
        badge: "What's Includes",
        text: "Tailor-made components and architectures built from the ground up",
      },
    ],
  },
];

// -------- Industry Section data --------
const chipsData = [
  {
    title: "Enterprise Applications",
    description:
      "Build secure, scalable platforms with the best JavaScript frameworks for enterprise applications..",
  },
  {
    title: "Retail & eCommerce",
    description:
      "Lightning-fast storefronts and checkout flows using React and Next.js. ",
  },
  {
    title: "Healthcare & MedTech",
    description:
      "HIPAA-compliant portals and dashboards with strong data security. ",
  },
  {
    title: "Media & Publishing",
    description:
      "SEO-first content platforms powered by Nuxt, Gatsby, and SvelteKit. ",
  },
];

// --------- Client Stories data --------
const caseStudiesData = [
  {
    title: "E-commerce Retailer",
    points: [
      "Migrated from legacy architecture to React and Next.js, reducing page load time by 45% and increasing checkout conversions by 32%. ",
    ],
  },
  {
    title: "Healthcare Provider",
    points: [
      "Built a HIPAA-compliant patient portal with Vue.js, utilizing lightweight JavaScript frameworks for faster deployment and achieving a 40% boost in patient engagement. ",
    ],
  },
  {
    title: "Media Platform",
    points: [
      "Developed a high-traffic publishing site with Nuxt and SvelteKit, achieving a 3x improvement in SEO rankings and doubling ad revenue.",
    ],
  },
];

// --------- Process Section data --------
const stepsData = [
  {
    icon: Icons.DiscoveryPlanning,
    title: "Requirements Discovery",
    description:
      "We assess business needs, app type, and recommend the best JavaScript frameworks tailored to your goals.",
  },
  {
    icon: Icons.ArchitectureDesign,
    title: "Wireframes & UI Design",
    description:
      "Frontend design systems created for engagement, speed, and usability.",
  },
  {
    icon: Icons.ImplementationMigration,
    title: "Framework-Based Development",
    description:
      "Modular codebases, optimized components, and secure APIs using modern frontend JS frameworks.",
  },
  {
    icon: Icons.TestingOptimization,
    title: "Testing & Optimization",
    description:
      "Comprehensive cross-browser, performance, and accessibility testing.",
  },
  {
    icon: Icons.JsLaunchBeyond,
    title: "Launch & Beyond",
    description:
      "SEO-friendly deployment, analytics integration, and long-term scalability strategies.",
  },
];

// -------- FAQ data --------
const faqs = [
  {
    question: "What are the most popular JS frameworks in 2025?",
    answer:
      "React, Vue, Angular, and Svelte remain dominant, each with nuanced use cases for building scalable web apps.",
  },
  {
    question: "Which JavaScript framework is best for startups?",
    answer:
      "Vue and React are often preferred due to fast setup, broad ecosystem support, and their suitability for building scalable web applications.",
  },
  {
    question: "How do JS frameworks improve web app performance?",
    answer:
      "They enable SSR, code-splitting, lazy loading, and optimized rendering pipelines, offering clear benefits of using modern JavaScript frameworks.",
  },
  {
    question: "Why use a JavaScript framework instead of vanilla JS?",
    answer:
      "Frameworks provide structure, reusability, ecosystem tools, and scalability for large applications.",
  },
  {
    question: "What is the difference between React, Angular, and Vue?",
    answer:
      "React offers UI flexibility, Angular is full-featured, and Vue is lightweight and intuitive.",
  },
  {
    question: "Are JavaScript development services scalable for enterprises?",
    answer:
      "Absolutely. Frameworks like Angular and Next.js are built to support enterprise-grade scalability and security.",
  },
];

// ------------------------------------ Main Content ------------------------------------
export default function JsFramework() {
  const javascriptDevelopmentServiceData = [
    {
      category: "Frontend JS Frameworks",
      items: [
        { name: "React", icon: "/images/icons/react-native.svg" },
        { name: "Next.js", icon: "/images/icons/nextjs.svg" },
        { name: "Vue", icon: "/images/icons/vue.svg" },
        { name: "Nuxt.js", icon: "/images/icons/nuxt.svg" },
        { name: "Angular", icon: "/images/icons/angular.svg" },
        {
          name: "Angular Universal",
          icon: "/images/icons/angularUniversal.svg",
        },
        { name: "Svelte", icon: "/images/icons/svelte.svg" },
        { name: "SvelteKit", icon: "/images/icons/svelte.svg" },
      ],
    },
    {
      category: "State Management",
      items: [
        { name: "Redux", icon: "/images/icons/redux.svg" },
        { name: "Pinia", icon: "/images/icons/pinia.svg" },
        { name: "Vuex", icon: "/images/icons/vue.svg" },
        { name: "RxJS", icon: "/images/icons/rxjs.svg" },
        { name: "Zustand", icon: "/images/icons/zustand.svg" },
      ],
    },
    {
      category: "Styling",
      items: [
        { name: "Tailwind CSS", icon: "/images/icons/tailwindcss.svg" },
        { name: "SCSS", icon: "/images/icons/scss.svg" },
        { name: "Emotion", icon: "/images/icons/emotion.svg" },
        {
          name: "Styled Components",
          icon: "/images/icons/styledComponents.svg",
        },
      ],
    },
    {
      category: "Bundlers & Performance Tools",
      items: [
        { name: "Vite", icon: "/images/icons/vite.svg" },
        { name: "Webpack", icon: "/images/icons/webpack.svg" },
        { name: "Lighthouse", icon: "/images/icons/lighthouse.svg" },
        { name: "Web Vitals", icon: "/images/icons/webVital.svg" },
        { name: "React Profiler", icon: "/images/icons/reactProfiler.svg" },
      ],
    },
    {
      category: "API & SSR/SSG Tools",
      items: [
        { name: "Apollo Client", icon: "/images/icons/apollo.svg" },
        { name: "SWR", icon: "" },
        {
          name: "Server Components", icon: "",
        },
      ],
    },
    {
      category: "Analytics & SEO",
      items: [
        { name: "Structured Data", icon: "" },
        { name: "Google Tag Manager", icon: "/images/icons/gtm.svg" },
        {
          name: "Google Analytics 4",
          icon: "/images/icons/googleAnalytics.svg",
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
                Expert{" "}
                <span className="text-[#337BFF]">
                  JavaScript Development Services
                </span>
                with Leading JS Frameworks
              </>
            }
            highlight=""
            description={
              <>
                At Seasia Infotech, we deliver future-ready JavaScript
                Development Services powered by modern JS Frameworks such as
                React, Angular, Vue, and Svelte. Our team builds
                high-performance, SEO-optimized, and scalable web applications
                tailored to the needs of startups, enterprises, and everything
                in between.
                <br />
                <br />
                Partner with a Trusted <b>JavaScript Development Company</b>
              </>
            }
            buttonText="Book JavaScript Consultation"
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
              "150+ JavaScript Apps Built",
              "ISO 27001",
              "CMMI Level 5",
              "GDPR-Compliant",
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
            JavaScript Development with Top JS Frameworks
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
            <div className={`${style.grid.span(3)} p-3 2xl:p-0`}>
              <Icons.JsWhyIcon />
              <h2 className="text-white">
                Why Choose Seasia as Your JavaScript Development Company?
              </h2>
            </div>
            <div className={`${style.grid.span(1)} `} />
            <div className={`${style.grid.span(8)}`}>
              <div className="md:flex items-center mt-6 !border-l-0 offerings-odd 2xl:min-w-[fit-content] bg-[#0F193382] text-white p-10 backdrop-blur-md ">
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
          title="Flexible Engagement Models for Every Project"
          subtitle=""
          items={needsData}
        />

        {/* <div className="text-center mt-15">
          <Link className="btn btn-lg bg-white  btn-outline  " href={""}>
            {" "}
            Request a Microsoft Solution Assessment
            <Icons.BtnArrowBlue className={"ms-2"} />
          </Link>
        </div> */}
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
                  Industry-Focused JavaScript Framework Solutions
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
          title={<> Our JavaScript Framework Development Process </>}
          subtitle=""
          steps={stepsData}
        />
      </section>

      {/* ---------- Technologies & Tools Section -------- */}

      <AOSWrapper>
        <TechStackSection
          title="Tech Stack & Tools We Specialize In"
          techStackData={javascriptDevelopmentServiceData}
        />
      </AOSWrapper>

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
            Build Fast, <span className="text-primary"> Modern Web Apps </span>
            with JavaScript
          </h2>
          <p className="mt-5 mb-5 w-full 2xl:w-[75%] mx-auto">
            Turn your ideas into scalable, SEO-optimized applications with
            Seasia, a trusted JavaScript development company. We deliver
            pixel-perfect performance and speed from dynamic SPAs to
            enterprise-grade web apps.
          </p>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Connect Our Experts
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
