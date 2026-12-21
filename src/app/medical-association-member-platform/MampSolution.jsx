import * as style from "../components/primitives/common";
import FlexiCard from "../components/FlexiCard";

const ITEMS = [
  {
    title: "Subscription platform operations",
    description:
      "Onsite and offsite operations resourcing across the association's AdvantageCS subscription and membership requirements, sustained over a decade.",
    icon: "/images/casestudies/member-medical-icon4.svg",
  },
  {
    title: "Certified SQL database administration",
    description:
      "A certified SQL DBA team with advanced-level expertise supporting the platform's data layer, delivered as a cost-efficient offshore operations model.",
    icon: "/images/casestudies/member-medical-icon5.svg",
  },
  {
    title: "Redundancy and availability design",
    description:
      "Redundancy and availability design Operations resourcing structured for 100% redundancy, availability and scalability, with no single-person dependency in the support model.",
    icon: "/images/casestudies/member-medical-icon6.svg",
  },
  {
    title: "Adobe Experience Manager implementation",
    description:
      "AEM deployed to resolve content delivery across a diverse audience, covering content management, analytics, offers, data collection, targets and assets.",
    icon: "/images/casestudies/member-medical-icon7.svg",
  },
  {
    title: "Audience segmentation and targeting",
    description:
      "AEM targeting configured so physicians, students, researchers and anonymous readers each receive appropriate content and entitlements.",
    icon: "/images/casestudies/member-medical-icon8.svg",
  },
  {
    title: "Content recommendation",
    description:
      "Recommendation capability improving discovery across a large, long-lived content library.",
    icon: "/images/casestudies/member-medical-icon9.svg",
  },
  {
    title: "Analytics and engagement measurement",
    description:
      "Audience engagement and content performance instrumentation feeding editorial and membership decisions.",
    icon: "/images/casestudies/member-medical-icon10.svg",
  },
  {
    title: "Cost-efficient offshore operations model",
    description:
      "A blended onsite and offshore model delivering continuity at lower operating cost than an equivalent onshore team.",
    icon: "/images/casestudies/member-medical-icon11.svg",
  },
];

const remainder = ITEMS.length % 3;
const lastRowStart = remainder === 0 ? ITEMS.length : ITEMS.length - remainder;

export default function MampSolution() {
  return (
    <section className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
      <style>{`
        @media (min-width: 1280px) {
          .mamp-solution-grid.legacy .legacy-item.mamp-solution-last {
            grid-column: 5 / span 4;
            border-left: 1px solid #434343 !important;
            border-right: 1px solid #434343 !important;
          }
          .mamp-solution-grid.legacy .legacy-item.mamp-solution-middle-last {
            border-right: 1px solid #434343 !important;
          }
        }
      `}</style>
      <div className="container mx-auto">
        <div className="backdrop-blur-lg shadow-2xl bg-black/10 px-3 2xl:p-20">
          <h2 className="text-center text-white">Solution Offered by Seasia</h2>
          <p className="text-center text-white sm:mx-auto max-w-6xl">
            Seasia provided sustained platform operations and engineering support across subscription management, database administration, AEM, audience targeting, and content analytics.
          </p>
          <div className={`${style.grid.base} mamp-solution-grid mt-1 xl:mt-20 legacy`}>
            {ITEMS.map((item, index) => {
              const inLastRow = index >= lastRowStart;
              const pairSide = inLastRow ? "" : "border-b border-[#434343]";
              const centerLast =
                remainder === 1 && index === lastRowStart ? "mamp-solution-last" : "";
              const middleLast =
                remainder === 2 && index === ITEMS.length - 1
                  ? "mamp-solution-middle-last"
                  : "";
              return (
                <div
                  key={item.title}
                  className={`${style.grid.span(4)} text-white legacy-item ${pairSide} ${centerLast} ${middleLast}`}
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
