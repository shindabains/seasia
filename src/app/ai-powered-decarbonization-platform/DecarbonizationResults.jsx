import "./decarbonization-results.css";
import { resultsContent } from "./caseStudyData";

export default function DecarbonizationResults() {
  return (
    <section className="aipd-results" aria-labelledby="aipd-results-title">
      <div className="aipd-results-inner">
        <div className="aipd-results-photo">
          <img
            src={resultsContent.imageSrc}
            alt={resultsContent.imageAlt}
          />
        </div>
        <div className="aipd-results-copy">
          <h2 id="aipd-results-title" className="aipd-results-title">
            {resultsContent.title}
          </h2>
          <div className="aipd-results-grid">
            {resultsContent.items.map((item) => (
              <article key={item.key} className="aipd-results-card">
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
