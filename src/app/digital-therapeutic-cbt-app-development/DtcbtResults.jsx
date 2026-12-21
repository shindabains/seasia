import "./dtcbt-results.css";

const RESULTS = [
  {
    key: "device",
    text: "A Class I medical device, UKCA-marked for Great Britain",
  },
  {
    key: "production",
    text: "A structured CBT program in production on iOS and Android",
  },
  {
    key: "wcag",
    text: "WCAG 2.1 AA conformance built in from design rather than retrofitted",
  },
  {
    key: "vapt",
    text: "VAPT, load and performance testing completed with high-risk vulnerabilities resolved",
  },
  {
    key: "access",
    text: "Role-based access control and strict session management implemented across the platform",
  },
  {
    key: "content",
    text: "Clinical content updates shipping through the admin panel without an app release",
  },
  {
    key: "maintenance",
    text: "Ongoing maintenance keeping the platform secure and performance-optimized",
  },
  {
    key: "engagement",
    text: "A 3-year engagement, still running",
  },
];

export default function DtcbtResults() {
  return (
    <section className="dtcbt-results" aria-labelledby="dtcbt-results-title">
      <div className="dtcbt-results-inner">
        <div className="dtcbt-results-photo">
          <img
            src="/images/casestudies/therapeutic-img2.webp"
            alt="Clinicians reviewing a digital therapeutic at a clinic workstation"
          />
        </div>
        <div className="dtcbt-results-copy">
          <h2 id="dtcbt-results-title" className="dtcbt-results-title">
            Results
          </h2>
          <div className="dtcbt-results-grid">
            {RESULTS.map((item) => (
              <article key={item.key} className="dtcbt-results-card">
                <Check />
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Check() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#3b6ef5" />
      <path
        d="M7.5 12.2l3 3 6-6.2"
        fill="none"
        stroke="#fff"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
