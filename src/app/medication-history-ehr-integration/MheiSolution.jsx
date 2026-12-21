import * as style from "../components/primitives/common";
import FlexiCard from "../components/FlexiCard";

const ITEMS = [
  {
    title: "Aggregation logic validation",
    description:
      "Verification that incremental prescribing data from various sources merged into a single accurate medication profile, with deduplication and supersession handled correctly.",
    icon: "/images/casestudies/medication-icon4.svg",
  },
  {
    title: "EHR integration testing",
    description:
      "Validation of medication history delivery into connected EHR systems, confirming the clinician sees a complete and correctly ordered list inside the native workflow.",
    icon: "/images/casestudies/medication-icon5.svg",
  },
  {
    title: "UI automation framework",
    description:
      "Automated UI regression coverage across the medication history presentation layer, built on Selenium and Serenity and run on every release.",
    icon: "/images/casestudies/medication-icon6.svg",
  },
  {
    title: "API layer automation",
    description:
      "Contract and behavioral test automation with Rest Assured against the platform APIs, catching integration regressions below the interface.",
    icon: "/images/casestudies/medication-icon7.svg",
  },
  {
    title: "Data completeness assertions",
    description:
      "Assertions on record counts, date coverage and source attribution to confirm no data loss across the aggregation pipeline.",
    icon: "/images/casestudies/medication-icon8.svg",
  },
  {
    title: "Drug identity verification",
    description:
      "Validation that medications resolve consistently to a normalized drug identity across sources using different naming conventions.",
    icon: "/images/casestudies/medication-icon9.svg",
  },
  {
    title: "Negative and edge path coverage",
    description:
      "Testing against missing, malformed, duplicate and out-of-sequence records – the conditions under which medication lists silently go wrong.",
    icon: "/images/casestudies/medication-icon10.svg",
  },
  {
    title: "Performance validation",
    description:
      "Load and performance testing with JMeter against aggregation and retrieval under realistic volume.",
    icon: "/images/casestudies/medication-icon11.svg",
  },
  {
    title: "CI/CD integration",
    description:
      "Automation embedded into the Jenkins release pipeline, so regressions surface before deployment rather than in production.",
    icon: "/images/casestudies/medication-icon12.svg",
  },
  {
    title: "Cross-product framework reuse",
    description:
      "Test frameworks built for reuse across the client's prescribing and medication management product line, including Rcopia, RcopiaUpdate and EPCS.",
    icon: "/images/casestudies/medication-icon13.svg",
  },
];

const remainder = ITEMS.length % 3;
const lastRowStart = remainder === 0 ? ITEMS.length : ITEMS.length - remainder;

export default function MheiSolution() {
  return (
    <section className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
      <style>{`
        @media (min-width: 1280px) {
          .mhei-solution-grid.legacy .legacy-item.mhei-solution-last {
            grid-column: 5 / span 4;
            border-left: 1px solid #434343 !important;
            border-right: 1px solid #434343 !important;
          }
        }
      `}</style>
      <div className="container mx-auto">
        <div className="backdrop-blur-lg shadow-2xl bg-black/10 px-3 2xl:p-20">
          <h2 className="text-center text-white">Solution Offered by Seasia</h2>
          <p className="text-center text-white sm:mx-auto max-w-6xl">
            Seasia implemented a layered validation approach across aggregation logic, EHR integrations, APIs, UI workflows, and medication identity resolution.
          </p>
          <div className={`${style.grid.base} mhei-solution-grid mt-1 xl:mt-20 legacy`}>
            {ITEMS.map((item, index) => {
              const inLastRow = index >= lastRowStart;
              const pairSide = inLastRow ? "" : "border-b border-[#434343]";
              const centerLast =
                remainder === 1 && index === lastRowStart ? "mhei-solution-last" : "";
              return (
                <div
                  key={item.title}
                  className={`${style.grid.span(4)} text-white legacy-item ${pairSide} ${centerLast}`}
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
