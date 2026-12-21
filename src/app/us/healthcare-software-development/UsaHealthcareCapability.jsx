"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import "./usa-healthcare-capability.css";
import "./usa-healthcare-cap-layout.css";

const TABS = [
  {
    id: "ai-agents",
    label: "AI Agents",
    summary: "Specialized agents inside your workflows",
    eyebrow: "AI Agents",
    title: "AI agents that work inside your workflows, under your control",
    lead: "Supervised agents that read, reason and act across your EHR, PMS, clearinghouse and payer portals. Every action is logged, permissioned and reviewable.",
    cards: [
      {
        icon: "/images/usa-healthcare/usa-health-icon1.svg",
        title: "Eligibility & Prior-Auth Agent",
        body: "Verifies coverage, checks payer PA rules, assembles clinical documentation, submits and tracks status.",
        checkpoint: "staff approve before submission",
      },
      {
        icon: "/images/usa-healthcare/usa-health-icon2.svg",
        title: "Denial & Appeals Agent",
        body: "Classifies denials by CARC/RARC, surfaces root causes and drafts appeal letters with supporting records.",
        checkpoint: "biller reviews and sends",
      },
      {
        icon: "/images/usa-healthcare/usa-health-icon3.svg",
        title: "Coding Assist Agent",
        body: "Suggests ICD-10 and CPT codes from documentation, with the supporting evidence highlighted.",
        checkpoint: "coder confirms",
      },
      {
        icon: "/images/usa-healthcare/usa-health-icon4.svg",
        title: "Scheduling & Access Agent",
        body: "Books, reschedules and fills waitlists across providers and rooms; runs reminders over voice, SMS and chat.",
        checkpoint: "escalation to front desk",
      },
      {
        icon: "/images/usa-healthcare/usa-health-icon5.svg",
        title: "Clinical Documentation Agent",
        body: "Ambient note drafting, chart summaries, and referral/fax intake with OCR into structured data.",
        checkpoint: "clinician signs off",
      },
      {
        icon: "/images/usa-healthcare/usa-health-icon6.svg",
        title: "Care & Research Agent",
        body: "Closes care gaps, triages RPM alerts and pre-screens trial candidates against protocol criteria.",
        checkpoint: "care team decides",
      },
    ],
    stat: {
      value: "60%+",
      text: "reduction in patient record retrieval time - AI patient information system delivered for a global medical technology company",
    },
  },
  {
    id: "integration",
    label: "Integration Ecosystem",
    summary: "EHR, clearinghouse, payer, and standards",
    eyebrow: "Integration Ecosystem",
    title: "Integrates with the systems you already run",
    lead: "Under CMS-0057-F, impacted payers must run four production FHIR APIs by January 1, 2027. We complete conformance testing before you enter any vendor approval queue.",
    rows: [
      {
        title: "EHR / EMR",
        body: "Verifies coverage, checks payer PA rules, assembles clinical documentation, submits and tracks status.",
      },
      {
        title: "Clearinghouse & payer",
        body: "Availity · Waystar · Optum / Change Healthcare · TriZetto · Office Ally",
      },
      {
        title: "Pharmacy",
        body: "Surescripts · NCPDP SCRIPT · EPCS · PDMP",
      },
      {
        title: "Lab & imaging",
        body: "LIS / LIMS · HL7 ORM/ORU · ASTM · DICOM / PACS",
      },
      {
        title: "Devices & consumer",
        body: "Apple HealthKit · Google Health Connect · BLE / IEEE 11073 devices",
      },
      {
        title: "Engines & platforms",
        body: "Mirth / NextGen Connect · Rhapsody · Iguana · Redox · 1upHealth · AWS HealthLake",
      },
      {
        title: "Standards",
        body: "HL7 v2 · FHIR R4 · C-CDA · X12 (270/271 · 276/277 · 278 · 835 · 837) · SNOMED CT · LOINC · ICD-10 · CPT",
      },
    ],
    chips: ["FHIR R4", "HL7 V2", "SMART-ON-FHIR", "DA VINCI CRD/DTR/PAS", "CMS-0057-F"],
  },
  {
    id: "compliance",
    label: "Compliance & Security",
    summary: "HIPAA, HITRUST, CMS-0057-I, and beyond",
    eyebrow: "Compliance & Security",
    title: "Compliance engineered in, not bolted on",
    lead: "Our safeguards reflect the controls in HHS's proposed HIPAA Security Rule update, so your build is prepared for the final rule before it takes effect.",
    cards: [
      {
        iconName: "regulations",
        title: "Regulations & frameworks",
        items: [
          "HIPAA Privacy, Security & Breach Notification",
          "HITECH",
          "21st Century Cures (information blocking)",
          "CMS-0057-F",
          "Promoting Interoperability (MU2/MU3)",
          "ONC certification criteria",
          "42 CFR Part 2",
          "21 CFR Part 11",
          "FDA SaMD",
          "GDPR",
          "PIPEDA",
        ],
      },
      {
        iconName: "safeguards",
        title: "Safeguards we implement",
        items: [
          "AES-256 encryption at rest and in transit",
          "MFA and role-based access",
          "Immutable audit logs",
          "Asset inventory",
          "Vulnerability scanning and pen testing",
          "72-hour restore design",
          "Secure SDLC / DevSecOps",
          "PHI-free dev and test environments",
        ],
      },
      {
        iconName: "readiness",
        title: "Readiness services",
        items: [
          "HIPAA/HITECH risk analysis support",
          "Policy and evidence packs for SOC 2 and HITRUST",
          "ONC / Promoting Interoperability certification readiness",
          "BAA executed before we touch any PHI environment",
        ],
      },
    ],
    chips: ["ISO 27001", "CMMI LEVEL 5", "BAA-BACKED DELIVERY", "SOC 2 READY", "HITRUST"],
  },
];

export default function UsaHealthcareCapabilities() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [accordionIndex, setAccordionIndex] = useState(-1);
  const scrollAnchorRef = useRef(null);
  const activeTab = TABS[activeIndex] ?? TABS[0];

  useLayoutEffect(() => {
    const anchor = scrollAnchorRef.current;
    if (!anchor?.item) return;

    const delta = anchor.item.getBoundingClientRect().top - anchor.top;
    if (Math.abs(delta) > 1) {
      const main = document.querySelector(".usa-healthcare-page");
      if (main && main.scrollHeight > main.clientHeight + 1) {
        main.scrollTop += delta;
      } else if (document.scrollingElement) {
        document.scrollingElement.scrollTop += delta;
      }
    }

    scrollAnchorRef.current = null;
  }, [accordionIndex]);

  const toggleAccordion = (index, open, event) => {
    const item = event.currentTarget.closest(".usa-healthcare-cap-item");
    if (item) {
      scrollAnchorRef.current = {
        item,
        top: item.getBoundingClientRect().top,
      };
    }
    setAccordionIndex(open ? -1 : index);
  };

  return (
    <section className="usa-healthcare-cap" id="capabilities">
      <div className="usa-healthcare-cap-inner">
        <h2 className="usa-healthcare-cap-title">
          Three capabilities that decide whether your build reaches production
        </h2>
        <p className="usa-healthcare-cap-lead">
          AI agents that work inside your existing workflows. Integrations that
          speak your systems&apos; language. Compliance engineered in from the
          first sprint, not patched in before go-live.
        </p>

        <div className="usa-healthcare-cap-desktop">
          <div className="usa-healthcare-cap-tabs" role="tablist" aria-label="Capabilities">
            {TABS.map((tab, index) => {
              const selected = index === activeIndex;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`usa-healthcare-cap-tab-${tab.id}`}
                  aria-selected={selected}
                  aria-controls={`usa-healthcare-cap-panel-${tab.id}`}
                  className={`usa-healthcare-cap-tab${selected ? " is-active" : ""}`}
                  onClick={() => setActiveIndex(index)}
                >
                  <span className="usa-healthcare-cap-tab-num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="usa-healthcare-cap-tab-copy">
                    <span className="usa-healthcare-cap-tab-label">{tab.label}</span>
                    <span className="usa-healthcare-cap-tab-summary">{tab.summary}</span>
                  </span>
                </button>
              );
            })}
          </div>
          <CapabilityPanel tab={activeTab} labelledBy={`usa-healthcare-cap-tab-${activeTab.id}`} />
        </div>

        <div className="usa-healthcare-cap-accordion">
          {TABS.map((tab, index) => {
            const open = index === accordionIndex;
            return (
              <div
                key={tab.id}
                className={`usa-healthcare-cap-item${open ? " is-open" : ""}`}
              >
                <button
                  type="button"
                  className="usa-healthcare-cap-trigger"
                  aria-expanded={open}
                  aria-controls={`usa-healthcare-cap-acc-${tab.id}`}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={(event) => toggleAccordion(index, open, event)}
                >
                  <span className="usa-healthcare-cap-tab-num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="usa-healthcare-cap-tab-copy">
                    <span className="usa-healthcare-cap-tab-label">{tab.label}</span>
                    <span className="usa-healthcare-cap-tab-summary">{tab.summary}</span>
                  </span>
                  <Chevron open={open} />
                </button>
                {open ? (
                  <div id={`usa-healthcare-cap-acc-${tab.id}`}>
                    <CapabilityPanel
                      tab={tab}
                      panelId={`usa-healthcare-cap-acc-panel-${tab.id}`}
                      labelledBy={`usa-healthcare-cap-tab-${tab.id}`}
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
      className="usa-healthcare-cap-panel"
      role="tabpanel"
      id={panelId || `usa-healthcare-cap-panel-${tab.id}`}
      aria-labelledby={labelledBy}
    >
      <p className="usa-healthcare-cap-eyebrow">{tab.eyebrow}</p>
      <h3 className="usa-healthcare-cap-heading">{tab.title}</h3>
      <p className="usa-healthcare-cap-body">{tab.lead}</p>
      {tab.rows ? (
        <div className="usa-healthcare-cap-rows">
          {tab.rows.map((row) => (
            <div key={row.title} className="usa-healthcare-cap-row">
              <h4 className="usa-healthcare-cap-row-title">{row.title}</h4>
              <p className="usa-healthcare-cap-row-body">{row.body}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="usa-healthcare-cap-grid">
          {tab.cards.map((card) => (
            <article key={card.title} className="usa-healthcare-cap-card">
              {card.icon ? (
                <Image
                  src={card.icon}
                  alt=""
                  width={44}
                  height={44}
                  className="usa-healthcare-cap-icon"
                  aria-hidden="true"
                />
              ) : (
                <CardIcon name={card.iconName} />
              )}
              <h4 className="usa-healthcare-cap-card-title">{card.title}</h4>
              {card.items ? (
                <ul className="usa-healthcare-cap-points">
                  {card.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p className="usa-healthcare-cap-card-body">{card.body}</p>
              )}
              {card.checkpoint ? (
                <p className="usa-healthcare-cap-check">
                  <span>Human checkpoint:</span> {card.checkpoint}
                </p>
              ) : null}
            </article>
          ))}
        </div>
      )}
      {tab.chips ? (
        <ul className="usa-healthcare-cap-chips">
          {tab.chips.map((chip) => (
            <li key={chip}>{chip}</li>
          ))}
        </ul>
      ) : null}
      {tab.stat ? (
        <div className="usa-healthcare-cap-stat">
          <p className="usa-healthcare-cap-stat-value">{tab.stat.value}</p>
          <p className="usa-healthcare-cap-stat-text">{tab.stat.text}</p>
        </div>
      ) : null}
    </div>
  );
}

function Chevron({ open }) {
  return (
    <svg
      className={`usa-healthcare-cap-chevron${open ? " is-open" : ""}`}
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
    className: "usa-healthcare-cap-icon",
  };
  if (name === "safeguards") {
    return (
      <svg {...common}>
        <circle cx="22" cy="22" r="4.2" stroke="#0D9488" strokeWidth="2.2" />
        <path
          d="M22 12.5v2.4M22 29.1v2.4M12.5 22h2.4M29.1 22h2.4M15.4 15.4l1.7 1.7M26.9 26.9l1.7 1.7M28.6 15.4l-1.7 1.7M17.1 26.9l-1.7 1.7"
          stroke="#0D9488"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (name === "readiness") {
    return (
      <svg {...common}>
        <rect x="13" y="10" width="18" height="24" rx="2.5" stroke="#0D9488" strokeWidth="2.2" />
        <path d="M18 10.5h8v4h-8v-4z" stroke="#0D9488" strokeWidth="2.2" />
        <path d="M18 21h8M18 26h6" stroke="#0D9488" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M22 8l11 4.2v8.2c0 6.4-4.4 11-11 13.6-6.6-2.6-11-7.2-11-13.6v-8.2L22 8z" stroke="#0D9488" strokeWidth="2.2" />
      <path d="M17.5 22.2l3 3 6.2-6.4" stroke="#0D9488" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
