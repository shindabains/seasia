import "./ae-healthcare-why.css";

const REASONS = [
  {
    title: ["Proven", "Capability"],
    highlight: "You do not train our team; our team trains yours",
    body: "CMMI Level 5 is our operational standard, not marketing copy. It governs sprint planning, QA milestones, and compliance documentation across your entire engagement. You get predictable release velocity, verifiable delivery records, and complete audit trails established before legal requests them.",
  },
  {
    title: ["100%", "Ownership"],
    highlight: "You own every line of code from sprint one",
    body: "You own 100% of your source code, database architectures, system designs, and intellectual property from the first commit. No licensing holdbacks or reuse clauses. The engagement is written so a UAE healthcare buyer keeps the platform after delivery.",
  },
  {
    title: ["UAE", "Delivery"],
    highlight: "Scoped around UAE hours, languages, and exchanges",
    body: "Sprint reviews run against UAE business hours. Arabic and English are treated as product requirements, not a translation pass at the end. NABIDH, Malaffi, and Riayati conformance is part of the build plan, not a surprise at licensing.",
  },
  {
    title: ["Proven", "Acceleration"],
    highlight: "We build faster because we have solved these problems before",
    body: "We ship faster using internal tools built specifically for clinical software: InfraLens to detect cloud misconfigurations, Bugbot to catch healthcare data regressions, and SAM to govern delivery and compliance. The result is fewer QA bottlenecks and a dependable path to production.",
  },
];

export default function AeHealthcareWhy() {
  return (
    <section id="why-seasia" className="ae-healthcare-why">
      <div className="ae-healthcare-why-inner">
        <div className="ae-healthcare-why-intro">
          <h2 className="ae-healthcare-why-title text-left">
            What&apos;s Actually Different About Building
            Healthcare Software With Us
          </h2>
          <p className="ae-healthcare-why-lead text-left">
            Not why we think we are good. Why healthcare teams across the UAE choose Seasia for the next build.
          </p>
        </div>

        <div className="ae-healthcare-why-grid">
          {REASONS.map((reason) => (
            <article key={reason.title[0] + reason.title[1]} className="ae-healthcare-why-card">
              <h3 className="ae-healthcare-why-card-title">
                {reason.title[0]}
                <br />
                {reason.title[1]}
              </h3>
              <p className="ae-healthcare-why-highlight">{reason.highlight}</p>
              <p className="ae-healthcare-why-body">{reason.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
