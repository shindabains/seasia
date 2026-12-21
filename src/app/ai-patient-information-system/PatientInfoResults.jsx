import "./patient-info-results.css";

const RESULTS = [
  {
    key: "retrieval",
    text: "Over 60% reduction in patient information retrieval time, enabling quicker response for patient care",
  },
  {
    key: "availability",
    text: (
      <>
        <strong>24/7 availability</strong> ensuring critical information access
        for medical emergencies at any hour
      </>
    ),
  },
  {
    key: "workflows",
    text: "Streamlined workflows and reduced manual data-entry errors, improving patient safety",
  },
  {
    key: "staff",
    text: "Staff time redirected from administrative retrieval to patient interaction and care",
  },
  {
    key: "records",
    text: "Historical records migrated with no interruption to live clinical access",
  },
];

export default function PatientInfoResults() {
  return (
    <section className="apis-results" aria-labelledby="apis-results-title">
      <div className="apis-results-inner">
        <div className="apis-results-photo">
          <img
            src="/images/casestudies/ai-patient-img2.webp"
            alt="Clinician reviewing patient information across multiple screens"
          />
        </div>
        <div className="apis-results-copy">
          <h2 id="apis-results-title" className="apis-results-title">
            Results
          </h2>
          <div className="apis-results-grid">
            {RESULTS.map((item) => (
              <article key={item.key} className="apis-results-card">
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
