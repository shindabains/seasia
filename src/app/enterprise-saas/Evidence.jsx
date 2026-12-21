"use client";

import { useState } from "react";

function Arrow({ direction }) {
  const left = direction === "left";
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d={left ? "M10 3.5L5.5 8 10 12.5" : "M6 3.5L10.5 8 6 12.5"}
        stroke="#1A1A1A"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function MedTechEvidence({ profiles }) {
  const [active, setActive] = useState(0);
  const count = profiles.length;
  const profile = profiles[active];

  const show = (index) => {
    const next = (index + count) % count;
    setActive(next);
  };

  return (
    <section className="bg-[#F4F7FC] px-4 py-14 sm:px-6 lg:px-10 lg:pt-14 lg:pb-20">
      <style>{`
        .mt-evidence-card { display: grid; }
        .mt-evidence-photo { position: relative; min-height: 240px; }
        .mt-evidence-photo img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .mt-evidence-metrics { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px 20px; }
        .mt-evidence-facts { display: grid; grid-template-columns: 1fr; gap: 14px; }
        @media (min-width: 40rem) {
          .mt-evidence-metrics { grid-template-columns: repeat(4, minmax(0, 1fr)); }
          .mt-evidence-facts { grid-template-columns: repeat(3, minmax(0, 1fr)); }
        }
        @media (min-width: 64rem) {
          .mt-evidence-card { grid-template-columns: minmax(280px, 42%) minmax(0, 1fr); }
          .mt-evidence-photo { min-height: 100%; }
        }
      `}</style>
      <div className="mx-auto max-w-[1180px]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="font-bold" style={{ fontSize: 40, lineHeight: 1.15 }}>
              <span style={{ color: "#101828" }}>Enterprise SaaS </span>
              <span style={{ color: "#2F6BFF" }}>Evidence</span>
            </h2>
            <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Project profiles">
              {profiles.map((item, index) => {
                const selected = index === active;
                return (
                  <button
                    key={item.tab}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => show(index)}
                    className="rounded-full px-4 py-1.5 font-medium"
                    style={{
                      fontSize: 14,
                      lineHeight: "20px",
                      background: selected ? "#2F6BFF" : "#FFFFFF",
                      color: selected ? "#FFFFFF" : "#1A1A1A",
                      border: selected ? "1px solid #2F6BFF" : "1px solid #E3EAF3",
                    }}
                  >
                    {item.tab}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <p style={{ fontSize: 14, lineHeight: "20px", color: "#5C677A" }}>
              {active + 1} / {count}
            </p>
            <button
              type="button"
              aria-label="Previous project"
              onClick={() => show(active - 1)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D7E0EC] bg-white"
            >
              <Arrow direction="left" />
            </button>
            <button
              type="button"
              aria-label="Next project"
              onClick={() => show(active + 1)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D7E0EC] bg-white"
            >
              <Arrow direction="right" />
            </button>
          </div>
        </div>

        <article
          className="mt-evidence-card mt-8 overflow-hidden bg-white"
          style={{ borderRadius: 24, boxShadow: "0 16px 40px rgba(22, 46, 83, 0.08)" }}
        >
          <div className="mt-evidence-photo">
            <img src={profile.image} alt="" />
          </div>
          <div className="flex min-w-0 flex-col px-6 py-7 sm:px-8 lg:px-10 lg:py-9">
            <h3 className="font-bold text-[#101828]" style={{ fontSize: 28, lineHeight: 1.2 }}>
              {profile.title}
            </h3>
            <p className="mt-3" style={{ fontSize: 15, lineHeight: 1.6, color: "#5C677A" }}>
              {profile.summary}
            </p>
            {profile.detail ? (
              <p className="mt-3" style={{ fontSize: 15, lineHeight: 1.6, color: "#5C677A" }}>
                {profile.detail}
              </p>
            ) : null}
            <div className="mt-5 flex flex-col gap-2 rounded-xl bg-primary px-5 py-4 text-white sm:flex-row sm:items-center sm:gap-4">
              <div>
                {profile.impactLabel ? (
                  <p className="mb-1 font-semibold uppercase tracking-wide text-white" style={{ fontSize: 11, lineHeight: "14px" }}>
                    {profile.impactLabel}
                  </p>
                ) : null}
                <p className="font-bold leading-none text-white" style={{ fontSize: 36 }}>
                  {profile.impact}
                </p>
              </div>
              <p className="leading-snug text-white" style={{ fontSize: 16 }}>
                {profile.impactText}
              </p>
            </div>
            {profile.resultsNote ? (
              <p className="mt-6 font-medium" style={{ fontSize: 13, lineHeight: "18px", color: "#8A94A6" }}>
                {profile.resultsNote}
              </p>
            ) : null}
            <ul className="mt-evidence-metrics mt-4 list-none">
              {profile.metrics.map((metric) => (
                <li key={metric.label}>
                  <p
                    className="font-bold text-[#101828]"
                    style={{ fontSize: metric.value.length > 8 ? 16 : 26, lineHeight: 1.15 }}
                  >
                    {metric.value}
                  </p>
                  <p className="mt-2 font-medium" style={{ fontSize: 13, lineHeight: 1.35, color: "#3D4757" }}>
                    {metric.label}
                  </p>
                  <p className="mt-1" style={{ fontSize: 12, lineHeight: 1.4, color: "#8A94A6" }}>
                    {metric.text}
                  </p>
                </li>
              ))}
            </ul>
            <dl className="mt-evidence-facts mt-6 border-t border-[#E6EDF5] pt-5">
              {profile.facts.map((fact) => (
                <div key={fact.label}>
                  <dt style={{ fontSize: 12, lineHeight: "16px", color: "#8A94A6" }}>{fact.label}</dt>
                  <dd className="mt-1 font-medium text-[#1A1A1A]" style={{ fontSize: 14, lineHeight: 1.4 }}>
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </article>
      </div>
    </section>
  );
}
