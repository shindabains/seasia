import "./mdst-results.css";

const RESULTS = [
  {
    key: "platforms",
    text: "Four BD medical device platforms covered under a single assurance partnership",
  },
  {
    key: "harmony",
    text: "Harmony's alert generation, timing, delivery and escalation verified under multi-patient load",
  },
  {
    key: "pharmacy",
    text: "Pharmacy Dispensing validated both standalone and against the physical machine it controls",
  },
  {
    key: "xray",
    text: "XrayTransfer built and delivered by Seasia, with data integrity verified from ingest through to the adapter",
  },
  {
    key: "layers",
    text: "Every platform tested below the UI, at API and database layers",
  },
  {
    key: "audit",
    text: "An auditable verification record through requirement-traced defect management",
  },
];

export default function MdstResults() {
  return (
    <section className="mdst-results" aria-labelledby="mdst-results-title">
      <div className="mdst-results-inner">
        <div className="mdst-results-photo">
          <img
            src="/images/casestudies/medical-device-img2.webp"
            alt="A clinician and a patient with a cervical collar reviewing imaging at a clinical workstation"
          />
        </div>
        <div className="mdst-results-copy">
          <h2 id="mdst-results-title" className="mdst-results-title">
            Results
          </h2>
          <div className="mdst-results-grid">
            {RESULTS.map((item) => (
              <article key={item.key} className="mdst-results-card">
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
