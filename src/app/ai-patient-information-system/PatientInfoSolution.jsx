import * as style from "../components/primitives/common";
import FlexiCard from "../components/FlexiCard";

const ITEMS = [
  {
    title: "Conversational retrieval interface",
    description:
      "Natural-language intent parsing with entity extraction for patient identifiers, medication names, encounter types and date ranges, so staff query in plain language instead of navigating CRM hierarchies.",
    icon: "/images/casestudies/ai-patient-icon4.svg",
  },
  {
    title: "Copilot-driven data extraction",
    description:
      "Microsoft Copilot automates structured extraction from the CRM, pulling relevant records against the parsed query with high accuracy and minimal retrieval time.",
    icon: "/images/casestudies/ai-patient-icon5.svg",
  },
  {
    title: "Grounded response generation",
    description:
      "Responses are grounded in retrieved CRM records rather than generated freely, so every answer traces to a source record.",
    icon: "/images/casestudies/ai-patient-icon6.svg",
  },
  {
    title: "AI chatbot for guided access",
    description:
      "The chatbot answers frequent questions, surfaces records and guides users through system features, lowering the training burden that blocked adoption.",
    icon: "/images/casestudies/ai-patient-icon7.svg",
  },
  {
    title: "Structured clinical presentation",
    description:
      "Retrieved data is organized and rendered contextually – medication lists, encounter history, record summaries – formatted for clinical readability rather than raw query output.",
    icon: "/images/casestudies/ai-patient-icon8.svg",
  },
  {
    title: "Automated follow-up actions",
    description:
      "Search results trigger downstream workflow: patient notifications, medication reminders, and follow-up appointment scheduling.",
    icon: "/images/casestudies/ai-patient-icon9.svg",
  },
  {
    title: "Phased data migration",
    description:
      "Historical records migrated in controlled phases with row-level reconciliation and rollback points, removing the inconsistency and downtime risk identified at kickoff.",
    icon: "/images/casestudies/ai-patient-icon10.svg",
  },
  {
    title: "Role-based access and PHI minimization",
    description:
      "Access scoped by role, with prompt-level PHI minimization, so identifiable data is not passed to the model beyond what the query requires.",
    icon: "/images/casestudies/ai-patient-icon11.svg",
  },
  {
    title: "Full query audit trail",
    description:
      "Every query, retrieval and response logged with user, timestamp and source records for compliance review and clinical audit.",
    icon: "/images/casestudies/ai-patient-icon12.svg",
  },
  {
    title: "Analytics and reporting",
    description:
      "Power BI dashboards surface usage patterns, retrieval performance and query trends.",
    icon: "/images/casestudies/ai-patient-icon13.svg",
  },
  {
    title: "High-availability architecture",
    description:
      "Built on Azure for always-on access, so urgent clinical queries do not depend on business hours.",
    icon: "/images/casestudies/ai-patient-icon14.svg",
  },
];

const remainder = ITEMS.length % 3;
const lastRowStart = remainder === 0 ? ITEMS.length : ITEMS.length - remainder;

export default function PatientInfoSolution() {
  return (
    <section className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
      <style>{`
        @media (min-width: 1280px) {
          .apis-solution-grid .apis-solution-pair {
            border-bottom: none !important;
          }
          .apis-solution-grid.legacy .legacy-item.apis-solution-pair-left {
            grid-column: 3 / span 4;
            border-left: 1px solid #434343 !important;
            border-right: 1px solid #434343 !important;
          }
          .apis-solution-grid.legacy .legacy-item.apis-solution-pair-right {
            grid-column: 7 / span 4;
            border-left: none !important;
            border-right: 1px solid #434343 !important;
          }
        }
      `}</style>
      <div className="container mx-auto">
        <div className="backdrop-blur-lg shadow-2xl bg-black/10 px-3 2xl:p-20">
          <h2 className="text-center text-white">Solution Offered by Seasia</h2>
          <p className="text-center text-white sm:mx-auto max-w-4xl">
            Seasia built an AI-assisted retrieval layer that combines natural-language
            search, Copilot-driven data extraction, grounded responses, and contextual
            clinical presentation. The solution was designed to reduce navigation effort
            while keeping every response traceable to source records.
          </p>
          <div className={`${style.grid.base} apis-solution-grid mt-1 xl:mt-20 legacy`}>
            {ITEMS.map((item, index) => {
              const inLastPair = remainder === 2 && index >= lastRowStart;
              const pairSide = inLastPair
                ? index === lastRowStart
                  ? "apis-solution-pair apis-solution-pair-left"
                  : "apis-solution-pair apis-solution-pair-right"
                : "border-b border-[#434343]";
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
