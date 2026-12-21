"use client";

import { useState } from "react";
import "./usa-healthcare-sections.css";

const FAQS = [
  {
    question: "How do you ensure HIPAA compliance during development? ",
    answer:
      "Compliance is baked into our architecture. We sign a Business Associate Agreement (BAA) before development starts, enforce AES-256 encryption at rest, use TLS 1.3 in transit, set up role-based access management, and establish automated audit trails that capture every access and modification event involving PHI. The compliance audit trail exists from sprint one; not from the sprint before your launch review. ",
  },
  {
    question: "What does it cost to build a HIPAA-compliant telehealth MVP? ",
    answer:
      "A core HIPAA-compliant telehealth platform such as video consultation, appointment scheduling, patient and provider portals, typically runs $40,000 to $100,000 and launches within four to six months. Enterprise platforms with EHR integration, e-prescriptions, remote patient monitoring, and clinical billing automation scale upward based on functional scope. We provide itemized, transparent estimates after a free scoping call; not ranges that expand in month three. ",
  },
  {
    question: "Do you work with early-stage digital health startups or only enterprise health systems? ",
    answer:
      "Both. We build HIPAA-compliant MVPs for seed-stage and Series A digital health startups, typically on a fixed-scope engagement that gets a production-ready build live in four to six months. We also run multi-year platform engagements for enterprise hospital networks and regional health systems. The engagement model adjusts to your stage and budget. If you are pre-revenue and need a compliance-grade MVP to satisfy your first enterprise client, that is a build we have done many times. ",
  },
  {
    question:
      "What does CMMI Level 5 actually mean for my project? ",
    answer:
      "CMMI Level 5 is the highest level of process maturity certification in software engineering. In practical terms for your project: we have a documented, audited, and independently verified process for planning, building, QA, and releasing software and we apply it consistently across every engagement, not selectively on flagship accounts. That means predictable sprint velocity, documented QA gates, and a delivery record that your own procurement or compliance team can audit. ",
  },
  {
    question:
      "We have had problems with offshore teams going quiet. How is this different? ",
    answer:
      "Our US entity in Emeryville, CA means your account lead operates in US business hours, not as a relay between you and a team 12 time zones away. Sprint reviews are live, not async-only. Escalation paths connect to individuals with names and direct contact details, not a shared inbox. If something is blocked, you know within your working day, not the following morning. We cannot promise we will never hit a problem, but we can promise that communication delays will not be one of them. ",
  },
];

export default function UsaHealthcareFaq() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex((current) => (current === index ? -1 : index));
  };

  return (
    <section id="faq" className="usa-healthcare-faq">
      <div className="usa-healthcare-faq-inner">
        <div className="usa-healthcare-faq-intro">
          <h2 className="usa-healthcare-faq-title">Before You Reach Out</h2>
          <p className="usa-healthcare-faq-lead">
          The questions healthcare CTOs, VPs of Engineering, and founders ask most often; answered directly.
          </p>
        </div>

        <div className="usa-healthcare-faq-list">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className={`usa-healthcare-faq-item${isOpen ? " is-open" : ""}`} 
              >
                <button
                  type="button"
                  className="usa-healthcare-faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={`usa-healthcare-faq-panel-${index}`}
                  id={`usa-healthcare-faq-trigger-${index}`}
                  onClick={() => toggle(index)}
                >
                  <span>{faq.question}</span>
                  <ChevronUp className={isOpen ? "is-open" : ""} />
                </button>
                <div
                  id={`usa-healthcare-faq-panel-${index}`}
                  role="region"
                  aria-labelledby={`usa-healthcare-faq-trigger-${index}`}
                  className="usa-healthcare-faq-panel"
                  hidden={!isOpen}
                >
                  <p className="usa-healthcare-faq-answer">{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ChevronUp({ className = "" }) {
  return (
    <svg
      className={`usa-healthcare-faq-chevron ${className}`.trim()}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path d="M6 15l6-6 6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
