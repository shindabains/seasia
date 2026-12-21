"use client";

import { useState } from "react";
import "./usa-ecommerce-sections.css";

const FAQS = [
  {
    question: "What does a custom e-commerce platform actually cost?",
    answer:
      "A production-ready custom B2C or D2C commerce platform typically starts between $25,000 and $75,000, depending on the number of integrations, checkout complexity, and whether a mobile app is included. Enterprise B2B platforms with ERP integration, account-based pricing engines, and approval workflows typically start higher.",
  },
  {
    question:
      "Can you extend our existing Shopify or Magento platform, or do you always build custom?",
    answer:
      "Both. We extend Shopify Plus, Adobe Commerce, and BigCommerce well beyond their defaults using custom app development, checkout extensions, and API integrations. When the platform genuinely can’t support the business requirement, we recommend a custom build or a headless architecture. ",
  },
  {
    question: "Do you build headless e-commerce on Next.js or React?",
    answer:
      "Yes. Next.js, React, and the MERN stack are core to how we build headless and composable storefronts. We’ve built headless frontends decoupled from Shopify, Magento, and custom backends, giving teams full frontend independence and performance control without rebuilding the commerce logic underneath.",
  },

 
  {
    question: "Can you add AI features to an existing e-commerce platform?",
    answer:
      "Yes. We integrate AI capabilities — personalization engines, product recommendation models, conversational commerce flows, demand forecasting, and AI-powered search — into existing platforms and custom builds. AI features we add are built to the same code quality and integration standards as the rest of the platform.",
  },
  {
    question:
      "We’ve had problems with offshore teams going quiet mid-project. How is this different?",
    answer:
      "Our US entity in Emeryville, CA means your account lead operates on US business hours. Sprint reviews are live. The same engineers who scoped your project build it through to handover. Escalation connects to named individuals with direct contact details. We cannot promise we’ll never hit a technical problem. We can promise communication delays won’t be one.",
  },
];

export default function UsaEcommerceFaq() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex((current) => (current === index ? -1 : index));
  };

  return (
    <section id="faq" className="usa-ecommerce-faq">
      <div className="usa-ecommerce-faq-inner">
        <div className="usa-ecommerce-faq-intro">
          <h2 className="usa-ecommerce-faq-title">Before You Book the Call</h2>
          <p className="usa-ecommerce-faq-lead">
          The questions U.S. e-commerce brands, retailers, startups, and agencies ask most often.
          </p>
        </div>

        <div className="usa-ecommerce-faq-list">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className={`usa-ecommerce-faq-item${isOpen ? " is-open" : ""}`} 
              >
                <button
                  type="button"
                  className="usa-ecommerce-faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={`usa-ecommerce-faq-panel-${index}`}
                  id={`usa-ecommerce-faq-trigger-${index}`}
                  onClick={() => toggle(index)}
                >
                  <span>{faq.question}</span>
                  <ChevronUp className={isOpen ? "is-open" : ""} />
                </button>
                <div
                  id={`usa-ecommerce-faq-panel-${index}`}
                  role="region"
                  aria-labelledby={`usa-ecommerce-faq-trigger-${index}`}
                  className="usa-ecommerce-faq-panel"
                  hidden={!isOpen}
                >
                  <p className="usa-ecommerce-faq-answer">{faq.answer}</p>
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
      className={`usa-ecommerce-faq-chevron ${className}`.trim()}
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
