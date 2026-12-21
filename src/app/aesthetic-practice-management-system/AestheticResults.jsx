import "./aesthetic-results.css";

const RESULTS = [
  "Six disconnected systems consolidated into one platform on a single patient ledger",
  "Coverage verified at booking rather than discovered at claim submission",
  "The full claim lifecycle – eligibility, authorization, submission, status, remittance, acknowledgement – running without manual keying",
  "Rule-based validation applied before claims leave the practice, rather than rejection handled after",
  "Care-manager assignment and recurring touchpoints scheduled by rules rather than by hand",
  "Care gaps surfaced into work queues instead of periodic manual review",
  "Clinical documentation, membership revenue and insurance revenue visible on one dashboard across all locations",
  "First release delivered in approximately 12 months, with ongoing support",
];

export default function AestheticResults() {
  return (
    <section className="apms-results" aria-labelledby="apms-results-title">
      <div className="apms-results-inner">
        <div className="apms-results-photo">
          <img
            src="/images/casestudies/apms-img2.webp"
            alt="Clinician reviewing clinical and billing workflows across multiple screens"
          />
        </div>
        <div className="apms-results-copy">
          <h2 id="apms-results-title" className="apms-results-title">
            Results
          </h2>
          <div className="apms-results-grid">
            {RESULTS.map((item) => (
              <article key={item} className="apms-results-card">
                <Check />
                <p>{item}</p>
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
