"use client";

import { useState } from "react";
import "./ae-healthcare-sections.css";

const FAQS = [
  {
    question: "Can you connect our existing software to NABIDH, Malaffi, and Riayati?",
    answer:
      "Yes. We engineer custom HL7 and FHIR data pipelines configured to the specific minimum data sets enforced by the Dubai Health Authority (DHA), Department of Health Abu Dhabi (DOH), and Ministry of Health and Prevention (MOHAP). For healthcare groups operating facilities across multiple emirates, we design centralized integration layers that route clinical records to the appropriate exchange seamlessly. ",
  },
  {
    question: "How do you address UAE PDPL and patient data residency mandates?",
    answer:
      "We configure compliant database models on in-country cloud infrastructure, such as Microsoft Azure UAE North (Dubai) and UAE Central (Abu Dhabi). Our architectures enforce AES-256 encryption at rest, TLS 1.3 in transit, role-based access control, and immutable audit logs that record all interactions with sensitive clinical records. ",
  },
  {
    question: "Do you work with early-stage digital health startups or only enterprise hospital networks?",
    answer:
      "Both. We build compliance-ready MVPs for seed-stage and Series A digital health startups, typically on a fixed-scope engagement that gets a production-ready application live in four to six months. We also run multi-year modernization and platform engineering programs for enterprise hospital networks, polyclinic groups, and medical supply chain distributors. The engagement model adjusts to your operational scale, regulatory priorities, and commercial timeline. ",
  },
  {
    question: "Can you integrate our platform with global EHR systems like Epic, Cerner, or Athenahealth?",
    answer:
      "Yes. Our engineers work extensively with FHIR R4 and HL7 v2/v3 messaging standards, building SMART-on-FHIR apps and secure API interfaces that synchronize clinical charts, diagnostic lab orders, appointments, and medication records across Epic, Cerner (Oracle Health), Allscripts, and Athenahealth. We evaluate your target endpoints and version specifications during the technical discovery phase to provide an exact integration timeline. ",
  },
  {
    question: "What is the typical investment and timeline for an HIE-compliant clinic platform?",
    answer:
      "A specialized clinic management system or virtual care MVP typically ranges from $40,000 to $100,000 and launches within four to six months. Full-scale hospital management systems with complete ERP, pharmacy modules, and multi-HIE connectivity scale upward based on operational scope. We provide itemized, transparent budget breakdowns following initial discovery. ",
  },
  {
    question: "Do your patient applications support right-to-left (RTL) Arabic?",
    answer:
      "Yes. Bilingual Arabic and English functionality is engineered directly into the interface architecture. We design natural RTL layouts, integrate Arabic typography correctly, and configure WhatsApp Business API workflows for appointment confirmations, lab updates, prescription deliveries, and secure payment links. ",
  },
  {
    question: "How do you incorporate AI while complying with regional health standards?",
    answer:
      "Our diagnostic assistants, triage models, and clinical documentation tools are designed in alignment with DOH Abu Dhabi Responsible AI Standards. We embed explainability, human-in-the-loop clinical review gates, and comprehensive audit logs into every machine learning workflow to ensure transparent decision-making. ",
  },
  {
    question: "Can you modernize an existing hospital or clinic system without disrupting operations?",
    answer:
      "Yes. We perform detailed code quality, security vulnerability, and architectural audits before proposing a phased migration strategy. By implementing microservices and decoupled integration layers, we upgrade legacy modules and establish HIE connectivity without causing downtime for active clinical staff or patient intake workflows. ",
  },
];

export default function AeHealthcareFaq() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex((current) => (current === index ? -1 : index));
  };

  return (
    <section id="faq" className="ae-healthcare-faq">
      <div className="ae-healthcare-faq-inner">
        <div className="ae-healthcare-faq-intro">
          <h2 className="ae-healthcare-faq-title">Before You Reach Out</h2>
          <p className="ae-healthcare-faq-lead">
          The questions healthcare CTOs, VPs of Engineering, and founders ask most often, answered directly.
          </p>
        </div>

        <div className="ae-healthcare-faq-list">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className={`ae-healthcare-faq-item${isOpen ? " is-open" : ""}`} 
              >
                <button
                  type="button"
                  className="ae-healthcare-faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={`ae-healthcare-faq-panel-${index}`}
                  id={`ae-healthcare-faq-trigger-${index}`}
                  onClick={() => toggle(index)}
                >
                  <span>{faq.question}</span>
                  <ChevronUp className={isOpen ? "is-open" : ""} />
                </button>
                <div
                  id={`ae-healthcare-faq-panel-${index}`}
                  role="region"
                  aria-labelledby={`ae-healthcare-faq-trigger-${index}`}
                  className="ae-healthcare-faq-panel"
                  hidden={!isOpen}
                >
                  <p className="ae-healthcare-faq-answer">{faq.answer}</p>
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
      className={`ae-healthcare-faq-chevron ${className}`.trim()}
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
