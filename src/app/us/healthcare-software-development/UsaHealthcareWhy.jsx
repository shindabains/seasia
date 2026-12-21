import "./usa-healthcare-why.css";

const REASONS = [
  {
    title: ["Proven", "Capability"],
    highlight: "You do not train our team; our team trains yours",
    body: "CMMI Level 5 is our operational standard, not marketing copy. It governs sprint planning, QA milestones, and compliance documentation across your entire engagement. You get predictable release velocity, verifiable delivery records, and complete audit trails established before legal requests them.",
  },
  {
    title: ["100%", "Ownership"],
    highlight: "You own every line of code from sprint one",
    body: "You own 100% of your source code, database architectures, system designs, and intellectual property from the first commit. No licensing holdbacks or reuse clauses. Contracts are governed by California law and enforced through our US entity in Emeryville.",
  },
  {
    title: ["Onshore", "Operations"],
    highlight: "A US entity is not a mailing address",
    body: "Our office at 5858 Horton Street, Suite 101, Emeryville, CA 94608 is a fully operational base. Your technical lead works North American business hours. Sprint reviews happen in your time zone with direct phone access to team leadership.",
  },
  {
    title: ["Proven", "Acceleration"],
    highlight: "We build faster because we have solved these problems before",
    body: "We ship faster using internal tools built specifically for clinical software: InfraLens to detect cloud misconfigurations, Bugbot to catch healthcare data regressions, and SAM to govern delivery and compliance. The result is fewer QA bottlenecks and a dependable path to production.",
  },
];

export default function UsaHealthcareWhy() {
  return (
    <section id="why-seasia" className="usa-healthcare-why">
      <div className="usa-healthcare-why-inner">
        <div className="usa-healthcare-why-intro">
          <h2 className="usa-healthcare-why-title text-left">
            What&apos;s Actually Different About Building
            Healthcare Software With Us
          </h2>
          <p className="usa-healthcare-why-lead text-left">
            Not why we think we are good. Why healthcare teams that have worked with other vendors choose Seasia for the next build.
          </p>
        </div>

        <div className="usa-healthcare-why-grid">
          {REASONS.map((reason) => (
            <article key={reason.title[0] + reason.title[1]} className="usa-healthcare-why-card">
              <h3 className="usa-healthcare-why-card-title">
                {reason.title[0]}
                <br />
                {reason.title[1]}
              </h3>
              <p className="usa-healthcare-why-highlight">{reason.highlight}</p>
              <p className="usa-healthcare-why-body">{reason.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
