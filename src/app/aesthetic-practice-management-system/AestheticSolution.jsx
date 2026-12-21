"use client";

import { useState } from "react";
import "./aesthetic-solution.css";

const TABS = [
  {
    id: "clinical",
    label: "Clinical and Care Delivery",
    cards: [
      {
        title: "Bi-directional eClinicalWorks integration",
        body: "Two-way data flow with the EHR, so the clinical record and the platform stay in sync. No double entry, no divergent patient state.",
      },
      {
        title: "Unified scheduling and calendar",
        body: "Dynamic appointment management synced with eCW, letting providers configure service rules, double-booking policies and availability blocks across locations.",
      },
      {
        title: "Integrated telehealth",
        body: "Virtual consultation built into the platform rather than bolted alongside it, with encounters writing back to the clinical record.",
      },
      {
        title: "Treatment and documentation workflows",
        body: "SOAP notes, digital consent forms, intake questionnaires and pre- and post-procedure documentation for aesthetics and wellness treatments.",
      },
      {
        title: "Configurable health risk assessments",
        body: "Assessments authored and configured without code, with responses feeding risk stratification and care-gap logic.",
      },
      {
        title: "Automated care-manager scheduling",
        body: "Rules-driven care-manager assignment and recurring touchpoint scheduling, replacing manual allocation across the panel.",
      },
      {
        title: "Care-gap identification",
        body: "Automated identification of patients with open care gaps, surfaced into care-manager work queues instead of periodic manual review.",
      },
      {
        title: "Wearables and vitals sync",
        body: "Apple HealthKit and Google Fit integration syncing patient-generated vitals into the care record for remote monitoring and adherence visibility.",
      },
    ],
  },
  {
    id: "revenue",
    label: "Revenue Cycle - End-to-End EDI",
    cards: [
      {
        title: "Eligibility verification (EDI 270/271)",
        body: "Real-time patient coverage and benefit validation before scheduling, moving denial risk upstream of the encounter.",
      },
      {
        title: "Prior authorization (EDI 278)",
        body: "Automated authorization requests for procedures requiring payer approval, tracked thoroughly through each stage.",
      },
      {
        title: "Claim submission (EDI 837)",
        body: "Electronic generation and submission of professional claims, with rule-based validation applied before the claim leaves the building.",
      },
      {
        title: "Claim status inquiry (EDI 276/277)",
        body: "Continuous monitoring of the claim lifecycle with rejection notification.",
      },
      {
        title: "Payment and remittance posting (EDI 835)",
        body: "Automated posting of claim payments with reconciliation against EOBs, closing the loop without manual keying.",
      },
      {
        title: "Acknowledgement transactions (EDI 999)",
        body: "Secure, traceable communication between provider, clearinghouse and payer.",
      },
      {
        title: "Coding support",
        body: "ICD-10 and CPT coding inside the platform, with the clinical documentation that supports the code attached to it.",
      },
    ],
  },
  {
    id: "commerce",
    label: "Commerce and Membership",
    cards: [
      {
        title: "Automated invoicing and payments",
        body: "Stripe and card-on-file integrations alongside insurance automation for one-time and recurring billing, with logic for unpaid, balance and at-risk scenarios that alerts staff for follow-up.",
      },
      {
        title: "Membership and store integration",
        body: "Recurring plans, pre-paid services, product bundles and renewals, fully linked to the billing dashboard for financial traceability.",
      },
    ],
  },
  {
    id: "platform",
    label: "Platform and Governance",
    cards: [
      {
        title: "Third-party clinical integrations",
        body: "Labcorp for diagnostics, DoseSpot for e-prescribing, and telehealth APIs, on an architecture following HIPAA, FHIR and HL7 interoperability standards.",
      },
      {
        title: "Granular RBAC with audit logging",
        body: "Role-based permissions across clinician, care manager, biller and administrator roles, with complete audit trails on PHI access and modification.",
      },
      {
        title: "Analytics and dashboards",
        body: "Real-time visibility into A/R, payments, claim performance and membership revenue across all locations.",
      },
      {
        title: "Modular microservice architecture",
        body: "A modular, microservice-based web platform with a secure, scalable backend hosted on Azure Cloud, supporting high availability and multi-location access.",
      },
    ],
  },
];

export default function AestheticSolution() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [openIndex, setOpenIndex] = useState(0);
  const activeTab = TABS[activeIndex] ?? TABS[0];

  return (
    <section className="apms-solution" aria-labelledby="apms-solution-title">
      <div className="apms-solution-inner">
        <h2 id="apms-solution-title" className="apms-solution-title">
          Solution Offered By Seasia
        </h2>
        <p className="apms-solution-lead">
          Seasia developed an integrated healthcare platform that works alongside
          eClinicalWorks, bringing scheduling, telehealth, clinical documentation,
          care management and patient monitoring into a connected workflow.
        </p>

        <div className="apms-solution-desktop">
          <div className="apms-solution-nav" role="tablist" aria-label="Solution areas">
            {TABS.map((tab, index) => {
              const selected = index === activeIndex;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`apms-solution-tab-${tab.id}`}
                  aria-selected={selected}
                  aria-controls={`apms-solution-panel-${tab.id}`}
                  className={`apms-solution-tab${selected ? " is-active" : ""}`}
                  onClick={() => setActiveIndex(index)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          <CardGrid
            tab={activeTab}
            panelId={`apms-solution-panel-${activeTab.id}`}
            labelledBy={`apms-solution-tab-${activeTab.id}`}
          />
        </div>

        <div className="apms-solution-accordion">
          {TABS.map((tab, index) => {
            const open = index === openIndex;
            return (
              <div key={tab.id} className={`apms-solution-item${open ? " is-open" : ""}`}>
                <button
                  type="button"
                  className="apms-solution-trigger"
                  aria-expanded={open}
                  aria-controls={`apms-solution-acc-${tab.id}`}
                  onClick={() => setOpenIndex(open ? -1 : index)}
                >
                  <span>{tab.label}</span>
                  <Chevron open={open} />
                </button>
                {open ? (
                  <div id={`apms-solution-acc-${tab.id}`}>
                    <CardGrid tab={tab} />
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

function CardGrid({ tab, panelId, labelledBy }) {
  return (
    <div
      className="apms-solution-grid"
      role={panelId ? "tabpanel" : undefined}
      id={panelId}
      aria-labelledby={labelledBy}
    >
      {tab.cards.map((card) => (
        <article key={card.title} className="apms-solution-card">
          <h3>{card.title}</h3>
          <p>{card.body}</p>
        </article>
      ))}
    </div>
  );
}

function Chevron({ open }) {
  return (
    <svg
      className={`apms-solution-chevron${open ? " is-open" : ""}`}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6 9l6 6 6-6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
