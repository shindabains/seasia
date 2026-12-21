import "./mamp-results.css";

const RESULTS = [
  {
    key: "engagement",
    text: "A 10+ year continuous engagement, still running",
  },
  {
    key: "members",
    text: "25,000 members served on the platform",
  },
  {
    key: "redundancy",
    text: "100% redundancy, availability and scalability in the operations model",
  },
  {
    key: "audiences",
    text: "Four distinct audiences served from one content library with appropriate entitlements",
  },
  {
    key: "aem",
    text: "Significant improvement in content management, analytics, audience engagement and recommendation following AEM implementation",
  },
  {
    key: "offshore",
    text: "Cost-efficient offshore operations delivered without loss of continuity",
  },
];

export default function MampResults() {
  return (
    <section className="mamp-results" aria-labelledby="mamp-results-title">
      <div className="mamp-results-inner">
        <div className="mamp-results-photo">
          <img
            src="/images/casestudies/member-medical-img2.webp"
            alt="Physicians and a colleague greeting one another in a medical office"
          />
        </div>
        <div className="mamp-results-copy">
          <h2 id="mamp-results-title" className="mamp-results-title">
            Results
          </h2>
          <div className="mamp-results-grid">
            {RESULTS.map((item) => (
              <article key={item.key} className="mamp-results-card">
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
