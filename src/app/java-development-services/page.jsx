export const metadata = {
  title: "Java Development Services | Java Services - Seasia",
  description: "Seasia Infotech offers comprehensive  development services across all major frameworks, helping you build engaging and user-friendly applications.",
};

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
    iconName: "JavaFileIcon",
    title: "Java Web Application Development",
    description:
      "Build secure, scalable, and high-performance web applications using Spring Boot, Jakarta EE, or Java Servlets.",
  },
  {
    id: "13634",
    iconName: "JavaCustom",
    title: "Custom Java Development",
    description:
      "Tailored software solutions for enterprise systems, portals, back-end services, and more, leveraging enterprise Java solutions.",
  },
  {
    id: "13s634",
    iconName: "JavaMicroservice",
    title: "Java Microservices Architecture",
    description:
      "Design resilient, decoupled services for scalability, fault tolerance, and efficient system updates.",
  },
  {
    id: "13sws634",
    iconName: "JavaCloud",
    title: "Java Cloud Application Development",
    description:
      "Cloud-native applications on AWS, Azure, or GCP—microservices-ready, serverless, and containerized.",
  },
  {
    id: "13swsss634",
    iconName: "JavaAPI",
    title: "Java API Development (REST/SOAP)",
    description:
      "High-performance, secure RESTful and SOAP APIs using Spring MVC and JAX-WS.",
  },
  {
    id: "13swssssw634",
    iconName: "JavaDatabase",
    title: "Java Database Integration",
    description:
      "Seamless connectivity with relational and NoSQL databases for robust data management.",
  },
  {
    id: "13sdws634",
    iconName: "JavaProOpt",
    title: "Java Performance Optimization",
    description:
      "Profiling, caching, and load balancing to maximize speed, reliability, and efficiency.",
  },
  {
    id: "13swdesss634",
    iconName: "JavaLegacy",
    title: "Java Legacy System Modernization",
    description:
      "Migrate outdated systems to modern Java stacks, microservices, or cloud platforms.",
  },
  {
    id: "13swdesss64",
    iconName: "JavaDevOps",
    title: "Java DevOps & CI/CD Services",
    description:
      "Automated deployments with Docker, Kubernetes, Jenkins, and GitOps for seamless delivery.",
  },
];

// --------- Why Section data --------
const whyModernize = [
  {
    id: "1",
    iconName: "ExtensiveAWS",
    title: "Expert Java Consulting Services -",
    description:
      "Tailored strategy, architecture, and modern stack planning to meet your business goals with enterprise Java solutions.",
    link: "#",
  },
  {
    id: "2",
    iconName: "JavaSecurity",
    title: "Security & Compliance You Can Trust - ",
    description:
      "OWASP best practices, encryption, GDPR, PCI-DSS, and HIPAA-ready applications. ",
    link: "#",
  },
  {
    id: "3",
    iconName: "JavaFullStack",
    title: "Full-Stack Java Excellence - ",
    description:
      "From front-end to back-end, microservices to monoliths, and legacy systems to modern web applications.",
    link: "#",
  },
  {
    id: "4",
    iconName: "CertifiedAWS",
    title: "Performance-First Approach - ",
    description:
      "Profiling, tuning, and optimization for high throughput, low latency, and scalable Java microservices architecture.",
    link: "#",
  },
  {
    id: "5",
    iconName: "JavaFramework",
    title: "Framework Expertise - ",
    description:
      "Proficient in Spring Boot, Jakarta EE, MicroProfile, Quarkus, and other leading Java frameworks.",
    link: "#",
  },
  {
    id: "6",
    iconName: "JavaEnterprise",
    title: "Proven Enterprise Track Record - ",
    description:
      "Reliable delivery of custom Java software development for scalable, enterprise-grade applications.",
    link: "#",
  },
];

// --------- Book a Free Consultation data --------
const needsData = [
  {
    heading: "Custom Java Development",
    sections: [
      {
        badge: "Ideal For",
        text: "Businesses building new applications",
      },
      {
        badge: "What's Includes",
        text: "Architecture planning, Spring Boot development, microservices, and cloud deployment",
      },
    ],
  },
  {
    heading: "Full Lifecycle Delivery",
    sections: [
      {
        badge: "Ideal For",
        text: "End-to-end enterprise systems",
      },
      {
        badge: "What's Includes",
        text: "Comprehensive services from consulting and development to testing, deployment, and ongoing maintenance",
      },
    ],
  },
  {
    heading: "Java Maintenance & Support",
    sections: [
      {
        badge: "Ideal For",
        text: "Existing applications needing continuous care",
      },
      {
        badge: "What's Includes",
        text: "Bug fixes, version upgrades, performance optimization, and 24/7 support",
      },
    ],
  },
  {
    heading: "Legacy Modernization",
    sections: [
      {
        badge: "Ideal For",
        text: "Organizations migrating outdated Java systems",
      },
      {
        badge: "What's Includes",
        text: "Re-platforming, modularization, cloud migration, and transformation to microservices",
      },
    ],
  },
];

// -------- Industry Section data --------
const chipsData = [
  {
    title: "FinTech & Banking",
    description:
      "Build secure, high-performance platforms for trading, payments, and regulatory compliance with enterprise Java solutions.",
  },
  {
    title: "Healthcare",
    description:
      "Streamline patient management, telemedicine, and medical data workflows through robust Java application development.",
  },
  {
    title: "E-commerce & Retail",
    description:
      "Deliver dynamic catalogs, seamless checkout experiences, and personalized recommendation engines.",
  },
  {
    title: "Logistics & Warehousing",
    description:
      "Optimize real-time tracking, inventory management, and predictive analytics with scalable Java services.",
  },

];

// --------- Client Stories data --------
const caseStudiesData = [
  {
    title: "FinTech Platform Modernization",
    points: [
      "Transformed a legacy banking system into a cloud-native, microservices-based platform, achieving 3x faster transaction processing and seamless regulatory compliance using enterprise Java solutions.",
    ],
  },
  {
    title: "Healthcare Management System",
    points: [
      "Developed a secure patient management portal with HIPAA-compliant workflows, real-time appointment scheduling, and robust data encryption, improving operational efficiency by 40%.",
    ],
  },
  {
    title: "E-commerce Scaling & Optimization",
    points: [
      "Built a high-performance e-commerce platform with dynamic catalogue management, personalized recommendations, and optimized checkout pipelines, resulting in a 50% increase in user engagement.",
    ],
  },
];


// --------- Process Section data --------
const stepsData = [
  {
    icon: Icons.DiscoveryPlanning,
    title: "Discovery & Consulting",
    description:
      "Define strategy, select the tech stack, and plan your roadmap with expert Java development services.",
  },
  {
    icon: Icons.ArchitectureDesign,
    title: "Architecture & Design",
    description:
      "Build flexible architectures-monolith, microservices, or serverless for scalable enterprise Java solutions.",
  },
  {
    icon: Icons.ImplementationMigration,
    title: "Development & Optimization",
    description:
      "Write secure, modular code and enhance performance through profiling, caching, and tuning.",
  },
  {
    icon: Icons.TestingOptimization,
    title: "Automation & CI/CD",
    description:
      "Deploy reliably with Docker, Kubernetes, and CI/CD pipelines.",
  },
  {
    icon: Icons.SupportIcon,
    title: "Support & Scaling",
    description:
      "Ongoing maintenance, upgrades, and scaling for sustained application performance.",
  },
];

// -------- FAQ data --------
const faqs = [
  {
    question: "What does Java development include?",
    answer:
      "Full-stack services including Java consulting, architecture, performance tuning, DevOps, and maintenance.",
  },
  {
    question: "How much does custom Java software development cost?",
    answer:
      "Typical rates start around USD 25k for MVPs; enterprise-scale systems may exceed USD 200k depending on complexity.",
  },
  {
    question: "What is Spring Boot used for?",
    answer:
      "Ideal for microservices and web applications; it speeds up development and is cloud-deployment-ready.",
  },
  {
    question: "Can you modernize legacy Java applications?",
    answer:
      "Yes—refactoring, modularizing, and migrating to Spring Boot or cloud-native architectures is our specialty. We also provide sustainability insights for fleet operators and logistics when integrating Java-based enterprise solutions.",
  },
  {
    question: "What benefits does Java microservices architecture offer?",
    answer:
      "Scalability, independent deployment, fault isolation, and faster feature delivery cycles.",
  },
  {
    question: "Do you provide Java DevOps & CI/CD services?",
    answer:
      "Absolutely—we automate builds, testing, containerization, and infrastructure deployment for your projects, including features for how to calculate Scope 1 emissions from fuel usage when required.",
  },
  {
    question: "Are Java applications secure?",
    answer:
      "Yes—when built with best practices like OWASP, encryption, audit logging, and secure CI/CD pipelines.",
  },
  {
    question: "How does SQL vs Java Database Integration work?",
    answer:
      "We use ORM (Hibernate, JPA) and direct JDBC integrations to connect Java apps to relational and NoSQL data sources.",
  },
  {
    question: "How quickly can you deliver a Java application?",
    answer:
      "Basic Spring Boot web apps can go live in 6–8 weeks; enterprise-scale microservices apps may take 3–6 months.",
  },
  {
    question: "What industries do you serve?",
    answer:
      "FinTech, healthcare, eCommerce, logistics, education, and many more with specific compliance or scale needs.",
  },
];


// ------------------------------------ Main Content ------------------------------------
export default function JavaDevelopmentService() {
  const javaTechStackData = [
    {
      category: "Java Ecosystem",
      items: [
        { name: "Java 8–17+", icon: "/images/icons/java.svg" },
        { name: "Spring Boot", icon: "/images/icons/springBoot-new.svg" },
        { name: "Jakarta EE", icon: "/images/icons/jakartaEE.svg" },
        { name: "Quarkus", icon: "/images/icons/quarkus.svg" },
        { name: "MicroProfile", icon: "/images/icons/microProfile.svg" },
      ],
    },
    {
      category: "API Development",
      items: [
        { name: "Spring MVC", icon: "/images/icons/spring.svg" },
        { name: "JAX-RS", icon: "/images/icons/jaxrs.svg" },
        { name: "OpenAPI", icon: "/images/icons/openApi.svg" },
        { name: "Swagger", icon: "/images/icons/swagger.svg" },
      ],
    },
    {
      category: "Databases & ORM",
      items: [
        { name: "MySQL", icon: "/images/icons/mySql.svg" },
        { name: "PostgreSQL", icon: "/images/icons/postgresql.svg" },
        { name: "MongoDB", icon: "/images/icons/mongodb.svg" },
        { name: "Hibernate", icon: "/images/icons/hibernate.svg" },
        { name: "JPA", icon: "" },
      ],
    },
    {
      category: "Cloud & DevOps",
      items: [
        { name: "", icon: "/images/icons/aws.svg" },
        { name: "Azure", icon: "/images/icons/azure.svg" },
        { name: "GCP", icon: "/images/icons/googleCloud.svg" },
        { name: "Docker", icon: "/images/icons/docker.svg" },
        { name: "Kubernetes", icon: "/images/icons/kubernetes.svg" },
        { name: "Jenkins", icon: "/images/icons/jenkins.svg" },
        { name: "Terraform", icon: "/images/icons/terraform.svg" },
      ],
    },
    {
      category: "Monitoring & Logging",
      items: [
        { name: "Log4j2", icon: "/images/icons/log4j2.svg" },
        { name: "ELK Stack", icon: "/images/icons/elk.svg" },
        { name: "Prometheus", icon: "/images/icons/prometheus.svg" },
        { name: "New Relic", icon: "/images/icons/newRelic.svg" },
      ],
    },
    {
      category: "Security & Compliance",
      items: [
        { name: "OAuth 2", icon: "/images/icons/oauth.svg" },
        { name: "JWT", icon: "/images/icons/jwt.svg" },
        { name: "SSL/TLS", icon: "/images/icons/ssl.svg" },
        { name: "Encryption", icon: "/images/icons/encryption-transit.svg" },
        { name: "Secure CI/CD Practices", icon: "/images/icons/cicd.svg" },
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
                Expert Java Development Services for{" "}
                <span className="text-[#337BFF]">
                  Enterprise-Grade Applications
                </span>
              </>
            }
            highlight=""
            description="Seasia Infotech delivers Java Development Services that help businesses build scalable, reliable, and high-performing applications. We offer custom Java application development tailored to your goals from startups to enterprises."
            buttonText="Request Java Consultation"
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
              "250+ Java Applications Delivered",
              "CMMI Level 5",
              "GDPR-Compliant",
              "Trusted Across Industries ",
            ]}
          />
        </div>
      </section>

      {/* --------- Offerings Section --------- */}
      <div className="bg-[url('/images/offeringbg.webp')]  bg-cover "
        style={{ backgroundPosition: "center" }}>
        <section
          className="container mx-auto backdrop-blur-lg custom-tailoredsec   bg-white/10 -mt-10 py-16"
          style={{ backdropFilter: "blur(17.5px" }}
        >
          <h2 className="text-center mt-8 px-3 2xl:p-0">
            Comprehensive Java Services We Offer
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
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " target="_blank" href={"/contact"}>
              {" "}
              Let’s Discuss {" "}
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </section>
      </div>

      {/* --------- Why Choose Us Section --------- */}
      <section className="bg-[url('/images/whyimg-javaDevelopImg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
        <div className="container mx-auto">
          <div className={`${style.grid.base} items-center`}>
            <div className={`${style.grid.span(4)} p-3 2xl:p-0`}>
              <Icons.JavaWhyIcon />
              <h2 className="text-white mt-3">
                Why Choose Seasia for Java Development Services?
              </h2>
            </div>
            <div className={`${style.grid.span(1)} `} />
            <div className={`${style.grid.span(7)}`}>
              <div
                className={`${style.grid.base} items-start mt-6 custom-transbox offerings-odd text-white p-6 backdrop-blur-md !border-l-0`}
                style={{ gap: "0" }}
              >
                {whyModernize.map((modernize, index) => {
                  const IconComponent = Icons[modernize.iconName];
                  return (
                    <div
                      className={`${style.grid.span(6)} items`}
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

      {/* ---------  Flexible Engagement  --------- */}
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <EveryNeed
          title="Flexible Engagement Models for Java Projects"
          subtitle=""
          items={needsData}
        />

        <div className="text-center mt-15">
          <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
            {" "}
            Book a Call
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
                  Industry-Focused Java Solutions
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
          linkText="Explore All Java Case Studies"
          linkHref="/case-studies"
          caseStudies={caseStudiesData}
        />
      </section>

      {/* ---------- Case Study Section ----------- */}
      <HomePortfolioSection />

      {/* ---------- Process Section -------- */}
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
        <Process
          title={
            <>
              Streamlined Java Development Services for{" "}
              <br className="lg:block hidden" /> Enterprise Applications
            </>
          }
          subtitle=""
          steps={stepsData}
        />
      </section>

      {/* ---------- Technologies & Tools Section -------- */}

      <AOSWrapper>
        <TechStackSection title='Cutting-Edge Technologies for Java Development' techStackData={javaTechStackData} />
      </AOSWrapper>

      {/* ----------- Need Help Section ---------- */}
      <section className="py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Need Help Choosing the{" "}
            <span className="text-primary"> Right AI Stack? </span>
          </h2>

          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Let's Discuss{" "}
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
          <FAQAccordion faqs={faqs} accordionName="my-accordion-3" />
        </div>
      </section>

      {/* ----------- Talk to Expert Section ---------- */}
      <section className="py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Accelerate Your Growth with{" "}
            <span className="text-primary">Java Development</span>
          </h2>
          <p className="mt-5 mb-5 w-full 2xl:w-[75%] mx-auto">
            Seasia delivers reliable Java development services for
            high-performance web applications, resilient microservices, and
            modernized legacy systems. Partner with us to turn your ideas into
            scalable, secure, and efficient solutions.
          </p>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white btn-outline" href={"/contact"}>
              {" "}
              Let's Talk{" "}
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}