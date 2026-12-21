import Link from "next/link";
import Image from "next/image";
import AOSWrapper from "../components/AOSWrapper";
import FAQAccordion from "../components/FAQAccordion";
import Feature from "../components/Feature";
import FlexiCard from "../components/FlexiCard";
import ProvedChips from "../components/ProvedChips";
import * as Icons from "../components/icons";
import * as style from "../components/primitives/common";
import ServiceCategories from "./SalesforceServiceCategories";

const products = [
  {
    title: "Sales Cloud – Sales and Lead Management",
    icon: "/images/salesforce/salesforce-icon15.svg",
    description:
      "We automate complex sales pipelines, configure custom CPQ pricing rules, model regional territories, and build accurate revenue forecasting dashboards.",
  },
  {
    title: "Service Cloud – Customer Support",
    icon: "/images/salesforce/salesforce-icon16.svg",
    description:
      "We engineer omnichannel case routing, CTI telephony hooks, automated SLA tracking, and self-service knowledge bases to cut ticket resolution times.",
  },
  {
    title: "Marketing Cloud – Marketing Automation",
    icon: "/images/salesforce/salesforce-icon17.svg",
    description:
      "We build Journey Builder campaigns, Account Engagement (Pardot) workflows, and behavioral triggers that tie prospect engagement directly to sales reps.",
  },
  {
    title: "Commerce Cloud – E-commerce",
    icon: "/images/salesforce/salesforce-icon18.svg",
    description:
      "We build headless B2B and B2C storefronts, set up dynamic contract pricing, and integrate checkout flows directly into back-office order management systems.",
  },
  {
    title: "Experience Cloud – Customer and Partner Portals",
    icon: "/images/salesforce/salesforce-icon19.svg",
    description:
      "We build authenticated dealer hubs, partner deal registration portals, and self-service client communities powered by custom Lightning Web Components.",
  },
  {
    title: "Field Service – Field Operations Management",
    icon: "/images/salesforce/salesforce-icon20.svg",
    description:
      "We created smart dispatcher consoles, predictive technician routing, van inventory tracking, and offline-first mobile workflows for field crews.",
  },
  {
    title: "Data Cloud – Customer data management",
    icon: "/images/salesforce/salesforce-icon21.svg",
    description:
      "We build real-time data ingestion pipelines, automated identity resolution rules, and unified 360-degree customer profiles across disconnected enterprise databases.",
  },
  {
    title: "Agentforce – AI agents and automation",
    icon: "/images/salesforce/salesforce-icon22.svg",
    description:
      "We deploy autonomous service and sales agents, build custom Apex actions, and ground AI reasoning in your governed Data Cloud records.",
  },
];

const reasons = [
  {
    title: "Cross-Functional Salesforce AI Pods",
    description:
      "You get pre-aligned engineering squads combining Salesforce Solution Architects, Apex/LWC Developers, Integration Engineers, and QA Specialists. These pods ship production features from day one without lengthy onboarding delays.",
  },
  {
    title: "Proprietary Delivery Accelerators",
    description:
      "We safeguard org stability using internal toolchains, like DevOpsGenie for automated CI/CD pipelines, Bugbot for early defect detection, and InfraLens for dependency auditing.",
  },
  {
    title: "Release Confidence & Security Governance",
    description:
      "Every deployment passes automated regression testing and sandbox validation before touching production. We enforce strict role-based access controls and zero-trust data boundaries across every environment.",
  },
];

const engagementIcon = (src) => {
  const Icon = () => <img src={src} alt="" width={80} height={80} />;
  return Icon;
};

const engagementModels = [
  {
    title: "Dedicated Salesforce Developers",
    icon: engagementIcon("/images/salesforce/salesforce-icon23.svg"),
    points: [
      "Hire Salesforce developers, LWC specialists, and MuleSoft engineers who integrate directly into your existing Slack, Jira, and Git workflows. You retain full technical oversight while scaling headcount up or down as needed.",
    ],
  },
  {
    title: "Turnkey AI Pod Engagement",
    icon: engagementIcon("/images/salesforce/salesforce-icon24.svg"),
    points: [
      "Deploy a self-contained engineering squad built around clear milestone outcomes. This model fits greenfield multi-cloud builds, complex ERP integrations, and Agentforce rollouts.",
    ],
  },
  {
    title: "Managed Transformation Partnership",
    icon: engagementIcon("/images/salesforce/salesforce-icon25.svg"),
    points: [
      "Offload ongoing platform governance, technical debt cleanup, and 24/7 SLA support to our Salesforce managed services team. We keep your org optimized while continuously rolling out new business capabilities.",
    ],
  },
];

const industries = [
  {
    title: "BFSI & FinTech",
    description:
      "Automated client onboarding, wealth advisory dashboards, loan origination workflows, and core banking API integrations.",
  },
  {
    title: "Manufacturing",
    description:
      "Dealer portal orchestration on Experience Cloud paired with bi-directional SAP and NetSuite ERP synchronization.",
  },
  {
    title: "Retail & E-Commerce",
    description:
      "Unified Commerce Cloud, Marketing Cloud, and Data Cloud pipelines handling high-concurrency peak traffic and omnichannel loyalty.",
  },
  {
    title: "Logistics & Supply Chain",
    description:
      "Real-time Field Service dispatching, fleet telemetry ingestion, and automated shipment status alerts.",
  },
  {
    title: "Real Estate & PropTech",
    description:
      "Automated MLS data ingestion, high-volume lead routing, and custom broker management portals.",
  },
];

const faqs = [
  {
    question: "What Salesforce development services does Seasia Infotech offer?",
    answer:
      "We provide end-to-end Salesforce development services, including architecture consulting, greenfield implementation, custom Apex and Lightning Web Component (LWC) engineering, MuleSoft and ERP integrations, zero-loss data migration, Agentforce AI deployment, AppExchange product development, and 24/7 managed org support.",
  },
  {
    question: "How can Salesforce help improve business operations?",
    answer:
      "A properly architected CRM eliminates manual data entry and connects fragmented departments onto one platform. Through strategic Salesforce consulting services and workflow automation, sales reps close deals faster, service agents resolve tickets with full customer context, and leadership gains real-time pipeline visibility.",
  },
  {
    question: "Can Salesforce be customized according to specific business requirements?",
    answer:
      "Yes. Our Salesforce customization services tailor the platform to match complex commercial workflows. We build custom data models, Apex triggers, automated Flows, and Lightning Web Components so the system adapts to your operations rather than forcing your teams into rigid templates.",
  },
  {
    question: "Do you provide Salesforce integration and data migration services?",
    answer:
      "Yes. Our Salesforce integration services connect your org with ERPs like SAP and NetSuite, legacy databases, and third-party apps via REST/SOAP APIs and MuleSoft. Meanwhile, our Salesforce data migration services handle schema mapping, cleansing, and deduplication for zero-downtime cutovers.",
  },
  {
    question: "Which Salesforce products and platforms do you support?",
    answer:
      "We engineer solutions across Sales Cloud, Service Cloud, Marketing Cloud, Commerce Cloud, Experience Cloud, Field Service, Data Cloud, and Agentforce. Our teams also build custom mobile apps using the Salesforce Mobile SDK and develop commercial managed packages for the AppExchange.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export const metadata = {
  title: "Salesforce Development Services & Solutions | Seasia",
  description:
    "Seasia delivers Salesforce development services, including implementation, customization, integration, and AI-driven CRM solutions for enterprises.",
  alternates: {
    canonical: "https://www.seasiainfotech.com/salesforce-development-services",
  },
  openGraph: {
    title: "Salesforce Development Services & Solutions | Seasia",
    description:
      "Seasia delivers Salesforce development services, including implementation, customization, integration, and AI-driven CRM solutions for enterprises.",
    url: "https://www.seasiainfotech.com/salesforce-development-services",
    siteName: "Seasia Infotech",
    type: "website",
  },
};

export default function SalesforceDevelopmentServicesPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <section className="relative overflow-hidden bg-white">
        <style>{`
          @media (min-width: 64rem) {
            .sf-banner-copy { width: 62%; }
            .sf-banner-photo { width: 40%; }
          }
        `}</style>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-[320px] w-[60%] bg-[radial-gradient(ellipse_at_bottom_left,rgba(51,123,255,0.16),transparent_68%)]"
        />
        <div className="relative z-10 flex flex-col lg:min-h-[calc(100vh-88px)] lg:justify-center">
          <div className="sf-banner-copy w-full px-6 py-12 sm:px-10 lg:py-16 lg:pl-16 lg:pr-10 xl:pl-20">
            <p className="text-sm font-medium text-primary">
              AI-Native CRM Engineering & Governed Enterprise Delivery
            </p>
            <h1 className="mt-5 max-w-[680px] !text-[34px] !leading-[1.15] sm:!text-[46px] xl:!text-[56px]">
              Enterprise Salesforce Development Services{" "}
              <span className="text-primary">& AI-Driven CRM Engineering</span>
            </h1>
            <p className="mt-5 max-w-[640px] text-[16px] leading-relaxed text-[#3A3A3A] sm:text-[18px]">
              Seasia Infotech helps enterprises turn Salesforce into a measurable growth engine through tailored solutions, seamless integrations, intelligent automation, and continuous org governance. As a dedicated Salesforce development company, we deliver end-to-end Salesforce development services connecting your CRM investment directly to revenue and operational velocity.
            </p>
            <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap">
              <Link href="/contact" className="btn btn-primary">
                Talk to our Salesforce Expert
                <Icons.BtnArrow />
              </Link>
         
            </div>
          </div>
        </div>
        <div className="sf-banner-photo relative hidden h-[380px] w-full sm:h-[480px] lg:absolute lg:top-0 lg:right-0 lg:bottom-0 lg:block lg:h-auto lg:w-2/5">
          <Image
            src="/images/saleforce-banner.webp"
            alt="Salesforce consultants presenting a CRM architecture in a meeting"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-[72%_center]"
          />
        </div>
      </section>

      <ServiceCategories />

      <section className="bg-[url('/images/scrollbg.webp')] bg-cover bg-fixed bg-no-repeat py-16 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="bg-black/10 px-4 py-10 shadow-2xl backdrop-blur-lg sm:px-8 xl:p-20">
            <h2 className="text-center text-white">Salesforce Solutions & Products We Work With</h2>
            <p className="mx-auto mt-4 max-w-6xl text-center text-white">
              A single CRM instance rarely supports an entire enterprise. Our Salesforce CRM development teams pair deep consulting services with cross-cloud engineering so sales, service, commerce, and marketing teams operate from one unified data layer.
            </p>
            <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
              {products.map((product, index) => (
                <div
                  key={product.title}
                  className={`${style.grid.span(4)} text-white legacy-item ${
                    index < 6 ? "border-b border-[#434343]" : ""
                  } ${index === 6 ? "!border-l-0" : ""}`}
                >
                  <FlexiCard
                    title={product.title}
                    description={product.description}
                    icon={<img src={product.icon} alt="" width={60} height={60} />}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="container mx-auto px-4 xl:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <h2 className="text-[#141414]">
                Why Enterprises Choose Seasia for Salesforce Engineering
              </h2>
              <p className="mt-5 text-[#6A6A6A]">
                Most CRM agencies rely purely on point-and-click configuration, leaving enterprises with fragile orgs that break under heavy transaction loads. As an enterprise Salesforce development company, Seasia Infotech approaches Salesforce CRM development with strict software engineering discipline.
              </p>
            </div>
            <div className="hidden lg:col-span-1 lg:block" aria-hidden="true" />
            <ol className="list-none lg:col-span-6">
              {reasons.map((reason, index) => (
                <li
                  key={reason.title}
                  className="mb-6 flex items-start gap-4 border-b border-gray-200 pb-6 last:mb-0 last:border-0 last:pb-0"
                >
                  <span className="shrink-0 font-bold text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="!m-0 !text-[18px] !font-[700] !leading-snug text-[#141414] xl:!text-[20px]">
                      {reason.title}
                    </h3>
                    <p className="mt-2 text-[#6A6A6A]">{reason.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-[url('/images/feature-bg.webp')] ">
        <AOSWrapper>
        <div className="bg-[#FFFFFF82] py-20 backdrop-blur-lg lg:mx-auto lg:max-w-[1700px]">
          <h2 className="text-center">Flexible Engagement Models To Scale Your Salesforce Team</h2>
          <p className="mx-auto mt-2 max-w-6xl px-4 text-center font-semibold lg:px-0">
            Different business roadmaps require different operational structures. Whether you need targeted Salesforce consulting services for an upcoming audit or full-scale engineering capacity, our delivery models adapt directly to your internal sprint cadence.
          </p>
          <Feature
            title="Engagement Models"
            linkText=""
            linkHref=""
            caseStudies={engagementModels}
          />
        </div>
        </AOSWrapper>
      </section>

      <section className="bg-[#1B1B1B] bg-cover bg-fixed bg-no-repeat px-3 py-20 2xl:bg-[url('/images/section-bg.png')]">
        <div className="container mx-auto">
          <div className={`${style.grid.base} ${industries.length > 3 ? "items-start" : "items-center"}`}>
            <div className={`${style.grid.span(5)} self-stretch text-white`}>
              <div className="sticky top-[200px] max-w-[80%]">
                <h2>Domain-Specific Salesforce Engineering Across Core Industries</h2>
                <p>
                  Every industry runs on distinct operational workflows, customer touchpoints, and back-office systems. Our Salesforce implementation and integration services tailor multi-cloud architectures to match how your sector actually operates.
                </p>
                <Link href="/industries" className="btn btn-primary mt-6">
                  View all Industries
                </Link>
              </div>
            </div>
            <div className={`${style.grid.span(7)} text-white`}>
              <ProvedChips data={industries} />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-[#337BFF] px-6 py-14 text-center text-white sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            <img
              src="/images/saleforce-bg.jpg"
              alt=""
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div className="relative">
              <h2 className="mx-auto max-w-4xl text-white">
                Ready to Modernize Your Salesforce Architecture?
              </h2>
              <p className="mx-auto mt-5 max-w-5xl text-white">
                Outdated CRM configurations slow down revenue teams and inflate maintenance overhead. Work with our Salesforce experts who treat your CRM as a mission-critical enterprise platform. Contact us to book a technical discovery session and full org health audit with our Salesforce development architects.
              </p>
              <Link
                href="/contact"
                className="mt-8 inline-flex items-center justify-center gap-3 rounded-full bg-white px-4 py-3 text-[15px] font-medium text-[#141414] transition-colors hover:bg-[#F4F7FF] sm:text-base"
              >
                Schedule Your Salesforce Consultation
                <span className="text-primary">
                  <Icons.BtnArrow />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[url('/images/faqBack.webp')] bg-cover bg-no-repeat px-4 py-16 lg:py-20">
        <div className="container mx-auto">
          <h2 className="text-center">Frequently Asked Questions</h2>
          <FAQAccordion faqs={faqs} accordionName="salesforce-faq" />
        </div>
      </section>
    </main>
  );
}
