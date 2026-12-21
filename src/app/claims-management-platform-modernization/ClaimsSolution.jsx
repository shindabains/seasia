import * as style from "../components/primitives/common";
import FlexiCard from "../components/FlexiCard";

const ITEMS = [
  {
    title: "Monolith decomposition",
    description:
      "Decomposed into bounded services aligned to the claim lifecycle – initiation, cardholder management, adjudication, settlement, payments and administration – replacing a single deployable with independently releasable services.",
    icon: "/images/casestudies/claim-icon4.svg",
  },
  {
    title: "Spring Boot microservices",
    description:
      "Services built on Java and Spring Boot with REST APIs, JWT security, API Gateway and service discovery, cloud-ready by design.",
    icon: "/images/casestudies/claim-icon5.svg",
  },
  {
    title: "Configurable rules engine",
    description:
      "Rule-based adjudication driven by plan, payer, province and city-specific fee guides, with procedure code management, bulk imports, universal fee synchronization and pricing-cap enforcement, so new plans are configured rather than coded.",
    icon: "/images/casestudies/claim-icon6.svg",
  },
  {
    title: "Real-time adjudication and settlement",
    description:
      "Automated claim validation, adjudication and settlement with copayment, coinsurance and deductible calculation, plus multi-payer and government low-income and adult claim processing.",
    icon: "/images/casestudies/claim-icon7.svg",
  },
  {
    title: "Payments and financial operations",
    description:
      "End-to-end cheque and EFT processing with secure banking integrations, ledger management, adjustments, cost codes, tax calculations, EB and OCL processing, and payer-level payables visibility through centralized dashboards.",
    icon: "/images/casestudies/claim-icon8.svg",
  },
  {
    title: "Payer management and credentialing",
    description:
      "Centralized payer onboarding and configuration, payer-specific policy enforcement, multi-payer claim routing, real-time policy verification through EDI integrations, credential verification prior to claim submission, and secure payer data segregation.",
    icon: "/images/casestudies/claim-icon9.svg",
  },
  {
    title: "Benefit and plan administration",
    description:
      "Customer-specific benefit plan configuration across Wellness, Health, Vision and Drug, with plan-level pricing caps, utilization limits, benefit allocation by card type, on-the-go plan updates and change request tracking.",
    icon: "/images/casestudies/claim-icon10.svg",
  },
  {
    title: "Intelligent claims optimization",
    description:
      "Predictive fraud detection and anomaly identification with automated claim triage and AI-assisted prioritization, reducing denial rates and accelerating settlement cycles.",
    icon: "/images/casestudies/claim-icon11.svg",
  },
  {
    title: "Modernized reporting and dashboards",
    description:
      "Payer-wise claims and settlement dashboards, claims turnaround and reimbursement tracking, funding visibility, benefit utilization insights and compliance-ready audit reports, replacing the legacy reporting stack.",
    icon: "/images/casestudies/claim-icon12.svg",
  },
  {
    title: "Angular portal and mobile extensions",
    description:
      "The desktop UI rebuilt as a responsive browser portal with mobile extensions, removing per-workstation installation and enabling claims submission from web and mobile.",
    icon: "/images/casestudies/claim-icon13.svg",
  },
  {
    title: "Oracle 10 to Oracle 19c upgrade",
    description:
      "Data layer upgraded with optimized data models, retaining Oracle as system of record to avoid a simultaneous platform and database change.",
    icon: "/images/casestudies/claim-icon14.svg",
  },
];

const remainder = ITEMS.length % 3;
const lastRowStart = remainder === 0 ? ITEMS.length : ITEMS.length - remainder;

export default function ClaimsSolution() {
  return (
    <section className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
      <div className="container mx-auto">
        <div className="backdrop-blur-lg shadow-2xl bg-black/10 px-3 2xl:p-20">
          <h2 className="text-center text-white">Solution Offered by Seasia</h2>
          <p className="text-center text-white sm:mx-auto max-w-6xl">
            Seasia re-architected the platform into independently deployable services aligned with key claims and financial workflows. Modernization introduced configurable rules, automated adjudication, secure payment processing, and centralized payer administration while preserving continuity across legacy and modernized components.
          </p>
          <div className={`${style.grid.base} cmpm-solution-grid mt-1 xl:mt-20 legacy`}>
            {ITEMS.map((item, index) => {
              const inLastRow = index >= lastRowStart;
              const pairSide = inLastRow ? "" : "border-b border-[#434343]";
              return (
                <div
                  key={item.title}
                  className={`${style.grid.span(4)} text-white legacy-item ${pairSide}`}
                >
                  <FlexiCard
                    title={item.title}
                    description={item.description}
                    icon={
                      <img
                        src={item.icon}
                        alt=""
                        width={60}
                        height={60}
                      />
                    }
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
