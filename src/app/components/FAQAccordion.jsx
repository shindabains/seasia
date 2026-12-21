"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import PropTypes from "prop-types";

export default function FAQAccordion({ faqs, accordionName = "faq-accordion" }) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex((current) => (current === idx ? -1 : idx));
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
      {faqs.map((faq, idx) => {
        const isExpanded = openIndex === idx;
        return (
          <div
            key={idx}
            className="w-full border border-base-300 overflow-hidden bg-base-100"
          >
            <button
              type="button"
              onClick={() => toggle(idx)}
              className="w-full font-semibold flex items-center justify-between gap-4 cursor-pointer py-4 px-6 text-left text-[20px] hover:bg-base-200/50"
              aria-expanded={isExpanded}
              aria-controls={`${accordionName}-content-${idx}`}
              id={`${accordionName}-${idx}`}
            >
              <span>{faq.question}</span>
              <span
                className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center border border-base-300 ${
                  isExpanded ? "bg-base-200 text-base-content" : "text-base-content"
                }`}
                aria-hidden
              >
                {isExpanded ? (
                  <Minus className="h-4 w-4" />
                ) : (
                  <Plus className="h-4 w-4" />
                )}
              </span>
            </button>
            <div
              id={`${accordionName}-content-${idx}`}
              role="region"
              aria-labelledby={`${accordionName}-${idx}`}
              className={`overflow-hidden ${
                isExpanded ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              <div className="px-6 pb-4 text-[18px] whitespace-pre-line border-t border-base-300 pt-2">
                {faq.answer}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

FAQAccordion.propTypes = {
  faqs: PropTypes.arrayOf(
    PropTypes.shape({
      question: PropTypes.string.isRequired,
      answer: PropTypes.node.isRequired,
    })
  ).isRequired,
  accordionName: PropTypes.string,
};
