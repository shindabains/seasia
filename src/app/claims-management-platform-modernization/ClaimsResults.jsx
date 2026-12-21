import "./claims-results.css";

const RESULTS = [
  {
    key: "lifecycle",
    text: "The full insurance claim lifecycle digitized into a paperless claims platform",
  },
  {
    key: "adjudication",
    text: "Real-time adjudication replacing manual, error-prone settlement",
  },
  {
    key: "workflows",
    text: "Automated workflows cutting settlement delays",
  },
  {
    key: "fraud",
    text: "Predictive fraud detection and AI-assisted triage running against live claims",
  },
  {
    key: "scale",
    text: "Multi-payer scale supported for large enterprises and SMBs on one platform",
  },
  {
    key: "portal",
    text: "A centralized portal for reporting, enrolment, funding and financial management",
  },
  {
    key: "submission",
    text: "Claims submission available through both web application and mobile app",
  },
  {
    key: "dashboards",
    text: "Unified dashboards giving business stakeholders detailed real-time visibility",
  },
  {
    key: "transformation",
    text: "A 7-year transformation from legacy desktop to next-generation platform, completed without interrupting live settlement",
  },
];

export default function ClaimsResults() {
  return (
    <section className="cmpm-results" aria-labelledby="cmpm-results-title">
      <div className="cmpm-results-inner">
        <div className="cmpm-results-photo">
          <img
            src="/images/casestudies/claim-management-img2.webp"
            alt="Clinicians reviewing a claims platform at a clinic workstation"
          />
        </div>
        <div className="cmpm-results-copy">
          <h2 id="cmpm-results-title" className="cmpm-results-title">
            Results
          </h2>
          <div className="cmpm-results-grid">
            {RESULTS.map((item) => (
              <article key={item.key} className="cmpm-results-card">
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
