import "./telehealth-results.css";
import { resultsContent } from "./caseStudyData";

export default function TelehealthResults() {
  return (
    <section className="tcpd-results" aria-labelledby="tcpd-results-title">
      <div className="tcpd-results-inner">
        <div className="tcpd-results-photo">
          <img
            src={resultsContent.imageSrc}
            alt={resultsContent.imageAlt}
          />
        </div>
        <div className="tcpd-results-copy">
          <h2 id="tcpd-results-title" className="tcpd-results-title">
            {resultsContent.title}
          </h2>
          <div className="tcpd-results-grid">
            {resultsContent.items.map((item) => (
              <article key={item.key} className="tcpd-results-card">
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
