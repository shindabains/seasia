import * as style from "../components/primitives/common";
import FlexiCard from "../components/FlexiCard";

const ITEMS = [
  {
    title: "Structured program engine",
    description:
      "The CBT course is modelled as sessions, parts and pages, driven by a controlled page array, so progression is sequential, predictable, and clinically faithful. The progress bar updates proportionally as each page completes.",
    icon: "/images/casestudies/therapeutic-icon4.svg",
  },
  {
    title: "Sequential session unlocking",
    description:
      "Sessions gate on completion of prerequisites, with clear visual state for completed, active and locked, so foundational concepts land before more complex material.",
    icon: "/images/casestudies/therapeutic-icon5.svg",
  },
  {
    title: "Clinical screening and outcome tracking",
    description:
      "A screening instrument at onboarding with a scored results screen, which can be retaken through the program, so users see symptom change over time rather than being told about it.",
    icon: "/images/casestudies/therapeutic-icon6.svg",
  },
  {
    title: "CBT exercise suite",
    description:
      "Worry diary, worry tree, worry script, belief testing and uncertainty management, each a guided structured interaction with instructional video support rather than a free-text box.",
    icon: "/images/casestudies/therapeutic-icon7.svg",
  },
  {
    title: "Crisis escalation pathway",
    description:
      "When screening or reported state falls in the severe range, a crisis support pathway surfaces immediate access to professional crisis services. Safety-critical context persists across interruption and relaunch, so the pathway remains available after the app closes.",
    icon: "/images/casestudies/therapeutic-icon8.svg",
  },
  {
    title: "AI support companion",
    description:
      "An AI conversational companion offering empathetic support between structured sessions in a calm, clearly delineated chat interface, positioned as support alongside the therapeutic program rather than a substitute for it.",
    icon: "/images/casestudies/therapeutic-icon9.svg",
  },
  {
    title: "Mood tracking and therapy log",
    description:
      "Visual mood history with daily entry, and a therapy log letting users read back their own reflections from previous sessions, a clinical feature of CBT, not a journaling add-on.",
    icon: "/images/casestudies/therapeutic-icon10.svg",
  },
  {
    title: "Multi-layer persistence",
    description:
      "Session persistence with secure access and refresh token management under strict expiry rules, data persistence for mood logs, milestones, chat history and self-care records synced across devices; onboarding persistence capturing every answer, branch and skip in real time so a user returns exactly where they left off.",
    icon: "/images/casestudies/therapeutic-icon11.svg",
  },
  {
    title: "Self-care library and signposting",
    description:
      "Mindfulness audio, podcasts and articles, plus signposting to support groups and helplines outside the app.",
    icon: "/images/casestudies/therapeutic-icon12.svg",
  },
  {
    title: "Reminder and goal engine",
    description:
      "Configurable weekly reminders by day, daily goal tracking and personal goal management, supporting the adherence a therapeutic program depends on.",
    icon: "/images/casestudies/therapeutic-icon13.svg",
  },
  {
    title: "Organization-code onboarding",
    description:
      "An optional organization code at signup, enabling employer, insurer and health-system distribution against a single consumer build.",
    icon: "/images/casestudies/therapeutic-icon14.svg",
  },
  {
    title: "Dynamic admin platform",
    description:
      "Screens, content, users and system settings managed from an admin panel, so clinical content updates ship without an app release.",
    icon: "/images/casestudies/therapeutic-icon4.svg",
  },
  {
    title: "Security and resilience testing",
    description:
      "Vulnerability assessment and penetration testing, load and performance testing across mobile, web and backend; high-risk vulnerabilities identified and resolved; API and network hardening; database audits and custom session testing.",
    icon: "/images/casestudies/therapeutic-icon5.svg",
  },
  {
    title: "WCAG 2.1 AA accessibility",
    description:
      "Built to WCAG 2.1 AA throughout, as a design standard rather than a remediation pass.",
    icon: "/images/casestudies/therapeutic-icon6.svg",
  },
];

const remainder = ITEMS.length % 3;
const lastRowStart = remainder === 0 ? ITEMS.length : ITEMS.length - remainder;

export default function DtcbtSolution() {
  return (
    <section className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
      <div className="container mx-auto">
        <div className="backdrop-blur-lg shadow-2xl bg-black/10 px-3 2xl:p-20">
          <h2 className="text-center text-white">Solution Offered by Seasia</h2>
          <p className="text-center text-white sm:mx-auto max-w-6xl">
            Seasia engineered a clinically structured CBT platform with controlled progression, guided exercises, outcome tracking, and persistent crisis support pathways. The solution translated therapeutic and regulatory requirements into predictable, auditable product workflows.
          </p>
          <div className={`${style.grid.base} dtcbt-solution-grid mt-1 xl:mt-20 legacy`}>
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
