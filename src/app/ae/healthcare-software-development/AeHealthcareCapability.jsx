"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import "./ae-healthcare-capability.css";
import "./ae-healthcare-cap-layout.css";

const TABS = [
  {
    id: "hie",
    label: "HIE Connectivity",
    summary: "NABIDH · Malaffi · Riayati",
    eyebrow: "Health Information Exchange",
    title: "Health Information Exchange Connectivity",
    lead: "Connectivity to NABIDH (DHA), Malaffi (DOH) or Riayati (MOHAP) is a condition of facility licensing and of insurance claims adjudication.",
    points: [
      "HL7 v2 and FHIR R4 pipelines built to each authority's published minimum data set",
      "Medical coding aligned to ICD-10, SNOMED-CT and LOINC",
      "A single integration layer that routes records to the correct exchange for groups operating across emirates",
      "Legacy EMR remediation where existing payloads fail authority testing",
    ],
    chips: ["FHIR R4", "HL7 V2", "SMART-ON-FHIR", "DA VINCI CRD/DTR/PAS", "CMS-0057-F"],
  },
  {
    id: "residency",
    label: "Data Residency",
    summary: "UAE ICT Health Law",
    eyebrow: "In-country data residency",
    title: "In-Country Data Residency",
    lead: "UAE Federal Law No. 2 of 2019 on the use of ICT in health fields, with Cabinet Resolution No. 32 of 2020, requires health data generated from care delivered in the UAE to be stored and processed inside the country. It applies nationwide, including the free zones, and transfer abroad requires health authority approval coordinated with MOHAP. Health data sits outside the UAE PDPL, which carves it out to this sectoral regime — so a generic data-protection posture does not satisfy it.",
    points: [
      "In-country cloud tenancy from sprint one - Azure UAE North (Dubai) or UAE Central (Abu Dhabi)",
      "De-identified or synthetic data in development and test; production data stays in your tenancy under your access controls",
      "Consent records, role-based access, AES-256 at rest, TLS 1.3 in transit, immutable audit logs",
      "Retention architecture built to the statutory 25-year requirement",
    ],
    chips: ["ISO 27001", "CMMI LEVEL 5", "DATA RESIDENT IN THE UAE"],
  },
  {
    id: "ai",
    label: "AI in Production",
    summary: "DOH Responsible AI Standards",
    eyebrow: "AI that reaches production",
    title: "AI That Reaches Production",
    lead: "Most UAE healthcare AI budgets are approved before the delivery path exists. The gap is rarely the model — it is data pipelines, clinical system integration, and a governance record the regulator will accept.",
    points: [
      "Production data pipelines and EHR/HIS/CRM integration that feed the model real clinical data",
      "Clinical decision support, documentation, triage and predictive workflows built to DOH Abu Dhabi Responsible AI Standards",
      "Human-in-the-loop review gates and full audit logging on every model action",
      "Arabic and English clinical NLP where encounter documentation is bilingual",
    ],
    delivered:
      "AI patient information system for a global medical technology company, cutting patient record retrieval time by over 60%.",
    chips: ["DOH RESPONSIBLE AI", "HITL GOVERNANCE", "ARABIC NLP", "ICD-10", "SNOMED CT", "LOINC"],
  },
];

export default function AeHealthcareCapabilities() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [accordionIndex, setAccordionIndex] = useState(-1);
  const scrollAnchorRef = useRef(null);
  const activeTab = TABS[activeIndex] ?? TABS[0];

  useLayoutEffect(() => {
    const anchor = scrollAnchorRef.current;
    if (!anchor?.item) return;

    const delta = anchor.item.getBoundingClientRect().top - anchor.top;
    if (Math.abs(delta) > 1) {
      const main = document.querySelector(".ae-healthcare-page");
      if (main && main.scrollHeight > main.clientHeight + 1) {
        main.scrollTop += delta;
      } else if (document.scrollingElement) {
        document.scrollingElement.scrollTop += delta;
      }
    }

    scrollAnchorRef.current = null;
  }, [accordionIndex]);

  const toggleAccordion = (index, open, event) => {
    const item = event.currentTarget.closest(".ae-healthcare-cap-item");
    if (item) {
      scrollAnchorRef.current = {
        item,
        top: item.getBoundingClientRect().top,
      };
    }
    setAccordionIndex(open ? -1 : index);
  };

  return (
    <section className="ae-healthcare-cap" id="capabilities">
      <div className="ae-healthcare-cap-inner">
        <h2 className="ae-healthcare-cap-title">
          What a UAE healthcare platform has to clear before go-live
        </h2>
        <p className="ae-healthcare-cap-lead">
          Licensing, data residency and production-grade AI are the three gates
          every UAE healthcare build passes through. We engineer against all
          three from sprint one, not at the compliance review.
        </p>

        <div className="ae-healthcare-cap-desktop">
          <div className="ae-healthcare-cap-tabs" role="tablist" aria-label="Capabilities">
            {TABS.map((tab, index) => {
              const selected = index === activeIndex;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`ae-healthcare-cap-tab-${tab.id}`}
                  aria-selected={selected}
                  aria-controls={`ae-healthcare-cap-panel-${tab.id}`}
                  className={`ae-healthcare-cap-tab${selected ? " is-active" : ""}`}
                  onClick={() => setActiveIndex(index)}
                >
                  <span className="ae-healthcare-cap-tab-num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="ae-healthcare-cap-tab-copy">
                    <span className="ae-healthcare-cap-tab-label">{tab.label}</span>
                    <span className="ae-healthcare-cap-tab-summary">{tab.summary}</span>
                  </span>
                </button>
              );
            })}
          </div>
          <CapabilityPanel tab={activeTab} labelledBy={`ae-healthcare-cap-tab-${activeTab.id}`} />
        </div>

        <div className="ae-healthcare-cap-accordion">
          {TABS.map((tab, index) => {
            const open = index === accordionIndex;
            return (
              <div
                key={tab.id}
                className={`ae-healthcare-cap-item${open ? " is-open" : ""}`}
              >
                <button
                  type="button"
                  className="ae-healthcare-cap-trigger"
                  aria-expanded={open}
                  aria-controls={`ae-healthcare-cap-acc-${tab.id}`}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={(event) => toggleAccordion(index, open, event)}
                >
                  <span className="ae-healthcare-cap-tab-num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="ae-healthcare-cap-tab-copy">
                    <span className="ae-healthcare-cap-tab-label">{tab.label}</span>
                    <span className="ae-healthcare-cap-tab-summary">{tab.summary}</span>
                  </span>
                  <Chevron open={open} />
                </button>
                {open ? (
                  <div id={`ae-healthcare-cap-acc-${tab.id}`}>
                    <CapabilityPanel
                      tab={tab}
                      panelId={`ae-healthcare-cap-acc-panel-${tab.id}`}
                      labelledBy={`ae-healthcare-cap-tab-${tab.id}`}
                    />
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function CapabilityPanel({ tab, panelId, labelledBy }) {
  return (
    <div
      className="ae-healthcare-cap-panel"
      role="tabpanel"
      id={panelId || `ae-healthcare-cap-panel-${tab.id}`}
      aria-labelledby={labelledBy}
    >
      <p className="ae-healthcare-cap-eyebrow">{tab.eyebrow}</p>
      <h3 className="ae-healthcare-cap-heading">{tab.title}</h3>
      <p className="ae-healthcare-cap-body">{tab.lead}</p>
      {tab.points ? (
        <ul className="ae-healthcare-cap-bullets">
          {tab.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      ) : tab.rows ? (
        <div className="ae-healthcare-cap-rows">
          {tab.rows.map((row) => (
            <div key={row.title} className="ae-healthcare-cap-row">
              <h4 className="ae-healthcare-cap-row-title">{row.title}</h4>
              <p className="ae-healthcare-cap-row-body">{row.body}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="ae-healthcare-cap-grid">
          {tab.cards.map((card) => (
            <article key={card.title} className="ae-healthcare-cap-card">
              {card.icon ? (
                <Image
                  src={card.icon}
                  alt=""
                  width={44}
                  height={44}
                  className="ae-healthcare-cap-icon"
                  aria-hidden="true"
                />
              ) : (
                <CardIcon name={card.iconName} />
              )}
              <h4 className="ae-healthcare-cap-card-title">{card.title}</h4>
              {card.items ? (
                <ul className="ae-healthcare-cap-points">
                  {card.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p className="ae-healthcare-cap-card-body">{card.body}</p>
              )}
              {card.checkpoint ? (
                <p className="ae-healthcare-cap-check">
                  <span>Human checkpoint:</span> {card.checkpoint}
                </p>
              ) : null}
            </article>
          ))}
        </div>
      )}
      {tab.delivered ? (
        <div className="ae-healthcare-cap-delivered">
          <strong>Delivered:</strong> {tab.delivered}
        </div>
      ) : null}
      {tab.chips ? (
        <ul className="ae-healthcare-cap-chips">
          {tab.chips.map((chip) => (
            <li key={chip}>{chip}</li>
          ))}
        </ul>
      ) : null}
      {tab.cta ? (
        <a href={tab.cta.href} className="ae-healthcare-cap-link">
          {tab.cta.label}
        </a>
      ) : null}
      {tab.stat ? (
        <div className="ae-healthcare-cap-stat">
          <p className="ae-healthcare-cap-stat-value">{tab.stat.value}</p>
          <p className="ae-healthcare-cap-stat-text">{tab.stat.text}</p>
        </div>
      ) : null}
    </div>
  );
}

function Chevron({ open }) {
  return (
    <svg
      className={`ae-healthcare-cap-chevron${open ? " is-open" : ""}`}
      viewBox="0 0 20 20"
      aria-hidden="true"
    >
      <path
        d="M5 7.5L10 12.5L15 7.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CardIcon({ name }) {
  const common = {
    viewBox: "0 0 44 44",
    fill: "none",
    "aria-hidden": true,
    className: "ae-healthcare-cap-icon",
  };
  if (name === "safeguards") {
    return (
      <svg {...common}>
        <circle cx="22" cy="22" r="4.2" stroke="#2F6BFF" strokeWidth="2.2" />
        <path
          d="M22 12.5v2.4M22 29.1v2.4M12.5 22h2.4M29.1 22h2.4M15.4 15.4l1.7 1.7M26.9 26.9l1.7 1.7M28.6 15.4l-1.7 1.7M17.1 26.9l-1.7 1.7"
          stroke="#2F6BFF"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (name === "readiness") {
    return (
      <svg {...common}>
        <rect x="13" y="10" width="18" height="24" rx="2.5" stroke="#2F6BFF" strokeWidth="2.2" />
        <path d="M18 10.5h8v4h-8v-4z" stroke="#2F6BFF" strokeWidth="2.2" />
        <path d="M18 21h8M18 26h6" stroke="#2F6BFF" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M22 8l11 4.2v8.2c0 6.4-4.4 11-11 13.6-6.6-2.6-11-7.2-11-13.6v-8.2L22 8z" stroke="#2F6BFF" strokeWidth="2.2" />
      <path d="M17.5 22.2l3 3 6.2-6.4" stroke="#2F6BFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
