import "./mhei-results.css";

const RESULTS = [
  {
    key: "profile",
    text: "Incremental prescribing data from multiple sources verified as merging into one accurate medication profile",
  },
  {
    key: "ehr",
    text: "EHR integration validated so the clinician sees a complete, correctly ordered list in the native workflow",
  },
  {
    key: "regression",
    text: "UI and API regression running automatically on every release rather than manually before it",
  },
  {
    key: "silent",
    text: "Silent-failure conditions – malformed, duplicate and out-of-sequence records – covered explicitly",
  },
  {
    key: "cost",
    text: "Manual testing cost reduced while improving speed to market",
  },
  {
    key: "reuse",
    text: "Test frameworks reused across multiple products in the client's prescribing suite",
  },
];

export default function MheiResults() {
  return (
    <section className="mhei-results" aria-labelledby="mhei-results-title">
      <div className="mhei-results-inner">
        <div className="mhei-results-photo">
          <img
            src="/images/casestudies/medication-history-img2.webp"
            alt="A person reviewing a health records checklist on a tablet"
          />
        </div>
        <div className="mhei-results-copy">
          <h2 id="mhei-results-title" className="mhei-results-title">
            Business Impact
          </h2>
          <div className="mhei-results-grid">
            {RESULTS.map((item) => (
              <article key={item.key} className="mhei-results-card">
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
