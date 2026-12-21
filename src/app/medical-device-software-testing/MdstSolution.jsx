import * as style from "../components/primitives/common";
import FlexiCard from "../components/FlexiCard";

const ITEMS = [
  {
    title: "Risk-based test strategy",
    description:
      "Test depth was set by potential patient harm, with coverage concentrated on alerting, dispensing and data-integrity paths.",
    icon: "/images/casestudies/medical-device-icon5.svg",
  },
  {
    title: "Harmony: medication alerting assurance",
    description:
      "Correctness and reliability testing across functional, non-functional, UI and database layers. Alert generation, timing, delivery, and escalation were validated under multi-patient load.",
    icon: "/images/casestudies/medical-device-icon6.svg",
  },
  {
    title: "Pharmacy Dispensing: integration testing",
    description:
      "The dispensing application was tested standalone and with the physical machine, across UI, API and database layers. Coverage included prescription validation, quantity and code entry, dispense authorization, and handling of invalid or mismatched entries.",
    icon: "/images/casestudies/medical-device-icon7.svg",
  },
  {
    title: "XrayTransfer: imaging transfer pipeline (built by Seasia)",
    description: "A three-stage solution built in C#:",
    bullets: [
      { label: "Ingest", text: "X-ray data uploaded from multiple sources" },
      { label: "Convert", text: "processed and converted to the target transfer format" },
      { label: "Transmit", text: "delivered over a TCP connection, reliably and securely, to the internal adapter" },
    ],
    icon: "/images/casestudies/medical-device-icon8.svg",
  },
  {
    title: "XrayTransfer: data integrity validation",
    description:
      "Conversion and transmission were validated end to end, so the adapter receives exactly what was ingested. Testing included malformed input and interrupted transfers.",
    icon: "/images/casestudies/medical-device-icon9.svg",
  },
  {
    title: "VAMA: mobile application assurance",
    description:
      "Quality, compatibility and reliability testing across devices, with functional and non-functional coverage including API and database layers.",
    icon: "/images/casestudies/medical-device-icon10.svg",
  },
  {
    title: "VAMA: inventory and survey workflow testing",
    description:
      "Validation of supply inventory tracking (syringes, peripheral IV, blood collection and management products) and of patient survey capture within the same app.",
    icon: "/images/casestudies/medical-device-icon11.svg",
  },
  {
    title: "API and database layer coverage",
    description:
      "Every platform was tested below the UI, so defects are caught at the layer where they originate.",
    icon: "/images/casestudies/medical-device-icon12.svg",
  },
  {
    title: "Defect",
    description:
      "Each defect was traced to its requirement and retested against it, producing an auditable verification record.",
    icon: "/images/casestudies/medical-device-icon13.svg",
  },
];

const columns = 3;
const remainder = ITEMS.length % columns;
const lastRowCount = remainder === 0 ? columns : remainder;
const lastRowStart = ITEMS.length - lastRowCount;

export default function MdstSolution() {
  return (
    <section className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
      <style>{`
        @media (min-width: 1280px) {
          .mdst-solution-grid.legacy .legacy-item.mdst-solution-last {
            grid-column: 5 / span 4;
            border-left: 1px solid #434343 !important;
            border-right: 1px solid #434343 !important;
          }
          .mdst-solution-grid.legacy .legacy-item.mdst-solution-middle-last {
            border-right: 1px solid #434343 !important;
          }
        }
      `}</style>
      <div className="container mx-auto">
        <div className="backdrop-blur-lg shadow-2xl bg-black/10 px-3 2xl:p-20">
          <h2 className="text-center text-white">Solution Offered by Seasia</h2>
          <p className="text-center text-white sm:mx-auto max-w-6xl">
            Seasia used a risk-based quality engineering approach, putting the most test effort where a failure could harm a patient.
          </p>
          <div className={`${style.grid.base} mdst-solution-grid mt-1 xl:mt-20 legacy`}>
            {ITEMS.map((item, index) => {
              const inLastRow = index >= lastRowStart;
              const pairSide = inLastRow ? "" : "border-b border-[#434343]";
              const centerLast =
                remainder === 1 && index === lastRowStart ? "mdst-solution-last" : "";
              const middleLast =
                remainder === 2 && index === ITEMS.length - 1
                  ? "mdst-solution-middle-last"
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
                  >
                    {item.bullets && (
                      <ul className="list-disc pl-5 space-y-1">
                        {item.bullets.map((bullet) => (
                          <li key={bullet.label}>
                            <span className="font-semibold">{bullet.label}:</span> {bullet.text}
                          </li>
                        ))}
                      </ul>
                    )}
                  </FlexiCard>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
