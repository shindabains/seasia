import "./school-mental-health-results.css";
import { resultsContent } from "./caseStudyData";

export default function SchoolMentalHealthResults() {
  return (
    <section className="smhp-results" aria-labelledby="smhp-results-title">
      <div className="smhp-results-inner">
        <div className="smhp-results-photo">
          <img
            src={resultsContent.imageSrc}
            alt={resultsContent.imageAlt}
          />
        </div>
        <div className="smhp-results-copy">
          <h2 id="smhp-results-title" className="smhp-results-title">
            {resultsContent.title}
          </h2>
          <div className="smhp-results-grid">
            {resultsContent.items.map((item) => (
              <article key={item.key} className="smhp-results-card">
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
