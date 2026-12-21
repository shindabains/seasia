"use client";

import { useState } from "react";

const faqs = [
  {
    question: "Who can set up a GCC in a Tier 2 city in India?",
    answer:
      "Our model is built for global enterprises that want a dedicated engineering, QA or product team. To claim Punjab GCC incentives, a new center must be parent-owned and create at least 100 direct jobs.",
  },
  {
    question: "What should I look for in managed GCC providers in Mohali or Chandigarh?",
    answer:
      "Seasia offers a managed GCC with an upcoming site in IT City, Mohali. Whoever you compare, check who owns the roadmap and IP, who runs operations, how continuity is protected and how contracts can change.",
  },
  {
    question: "BOT vs BOTT vs virtual GCC: which is better?",
    answer:
      "Choose a virtual GCC for speed without an entity. Choose BOT if you want ownership later. Choose BOTT if you want ownership and modernization before transfer.",
  },
  {
    question: "Can I set up a GCC in India without a legal entity?",
    answer:
      "Yes. With a Dedicated Managed Pod (Virtual GCC), you steer the roadmap while Seasia handles workspace, HR, IT security and compliance support. This model does not meet Punjab's parent-ownership condition for GCC incentives.",
  },
  {
    question: "How fast can a GCC in Mohali go live, and what does it cost?",
    answer:
      "Our plan targets a working pod in 90 days. An 8-person Scrum team is illustratively US$330K–425K a year, fully burdened. Your quote depends on roles, seniority and scope.",
  },
];

function Mark({ open }) {
  return (
    <span
      aria-hidden="true"
      className="inline-flex shrink-0 items-center justify-center rounded-full"
      style={{
        width: 28,
        height: 28,
        background: open ? "#fff" : "transparent",
        border: open ? "none" : "1.5px solid #C5CDD8",
      }}
    >
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        {open ? (
          <path d="M2.5 7h9" stroke="#337BFF" strokeWidth="1.6" strokeLinecap="round" />
        ) : (
          <path d="M7 2.5v9M2.5 7h9" stroke="#5C6774" strokeWidth="1.6" strokeLinecap="round" />
        )}
      </svg>
    </span>
  );
}

export default function GccFaq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      className="px-6 py-16 sm:px-8 lg:py-20"
      style={{ background: "linear-gradient(100deg, #F6F0D4 0%, #F7F8FB 40%, #E4F2FC 72%, #C5E4FA 100%)" }}
      aria-label="Frequently asked questions"
    >
      <div className="mx-auto max-w-[860px]">
        <h2
          className="text-center"
          style={{
            color: "#111",
            fontSize: "clamp(30px, 3.2vw, 40px)",
            fontWeight: 700,
            lineHeight: 1.2,
            letterSpacing: "-0.02em",
          }}
        >
          Frequently asked questions
        </h2>
        <p className="mt-3 text-center" style={{ color: "#6E7580", fontSize: 16, lineHeight: 1.5 }}>
          Everything you need to know about us
        </p>

        <div className="mt-8 grid gap-3 sm:mt-10">
          {faqs.map((faq, index) => {
            const open = openIndex === index;
            return (
              <div
                key={faq.question}
                className="overflow-hidden"
                style={{
                  background: open ? "#337BFF" : "#fff",
                  borderRadius: 4,
                  border: open ? "1px solid #337BFF" : "1px solid #E6EBF2",
                }}
              >
                <button
                  type="button"
                  className="flex w-full items-center gap-4 px-5 py-4 text-left"
                  aria-expanded={open}
                  onClick={() => setOpenIndex(open ? -1 : index)}
                >
                  <span className="min-w-0 flex-1">
                    <span
                      className="block font-semibold"
                      style={{ color: open ? "#fff" : "#1C1C1C", fontSize: 16, lineHeight: 1.4 }}
                    >
                      {faq.question}
                    </span>
                    {open ? (
                      <span className="mt-2 block" style={{ color: "rgba(255,255,255,0.95)", fontSize: 14, fontWeight: 400, lineHeight: 1.55 }}>
                        {faq.answer}
                      </span>
                    ) : null}
                  </span>
                  <Mark open={open} />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
