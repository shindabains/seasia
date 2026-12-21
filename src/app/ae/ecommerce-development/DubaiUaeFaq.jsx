"use client";

import { useState } from "react";
import "./dubai-uae-sections.css";

const FAQS = [
  {
    question: "What does a custom e-commerce platform actually cost?",
    answer:
      "Custom e-commerce platform development cost depends on the project scope. We can share an estimate over the consultation call once we have a better idea about which features and integrations you are looking to incorporate.",
  },
  {
    question:
      "Can you extend our Shopify or Magento store, or do you only build custom?",
    answer:
      "Both. We extend Shopify and Magento when the platform still fits your model, and we build custom or headless when you've outgrown themes, plugins, and workarounds. The right call depends on your catalogue complexity, checkout logic, and growth plan.",
  },
  {
    question: "Do you build headless e-commerce on Next.js or React?",
    answer:
      "Yes. We build headless and composable storefronts on Next.js, React, and the MERN stack, decoupled from Shopify, Magento, or custom commerce backends, with Arabic and English treated as core architecture from day one.",
  },

  {
    question:
      "Can you integrate with Noon, Amazon.ae, or other UAE marketplaces?",
    answer:
      "Yes. We sync catalogue, pricing, and stock across your storefront and major UAE marketplaces, and we plug into regional fulfilment providers so marketplace selling and your own site stay aligned.",
  },
  {
    question: "Can you add AI features to an existing e-commerce platform?",
    answer:
      "Yes. We integrate product recommendations, AI-powered search, personalisation, demand forecasting, and support automation into existing platforms or net-new builds, from architecture rather than bolting features on after launch.",
  },
  {
    question:
      "We've been burned by a dev shop going quiet mid-project. How is this different?",
    answer:
      "You get a consistent senior engineering bench, not a rotating freelancer desk. Same engineers from kickoff through handover, sprint-aligned delivery into your tools, and a delivery process backed by CMMI L5 practice, so silence mid-project isn't the model.",
  },
];

export default function DubaiUaeFaq() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex((current) => (current === index ? -1 : index));
  };

  return (
    <section id="faq" className="dubai-uae-faq">
      <div className="dubai-uae-faq-inner">
        <div className="dubai-uae-faq-intro">
          <h2 className="dubai-uae-faq-title">Before You Book the Call</h2>
          <p className="dubai-uae-faq-lead">
            The questions UAE retailers, D2C brands, marketplace sellers, and
            agencies ask most often.
          </p>
        </div>

        <div className="dubai-uae-faq-list">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className={`dubai-uae-faq-item${isOpen ? " is-open" : ""}`}
              >
                <button
                  type="button"
                  className="dubai-uae-faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={`dubai-uae-faq-panel-${index}`}
                  id={`dubai-uae-faq-trigger-${index}`}
                  onClick={() => toggle(index)}
                >
                  <span>{faq.question}</span>
                  <ChevronUp className={isOpen ? "is-open" : ""} />
                </button>
                <div
                  id={`dubai-uae-faq-panel-${index}`}
                  role="region"
                  aria-labelledby={`dubai-uae-faq-trigger-${index}`}
                  className="dubai-uae-faq-panel"
                  hidden={!isOpen}
                >
                  <p className="dubai-uae-faq-answer">{faq.answer}</p>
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
      className={`dubai-uae-faq-chevron ${className}`.trim()}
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
