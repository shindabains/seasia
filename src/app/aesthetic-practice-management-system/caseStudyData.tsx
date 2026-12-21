import * as AestheticIcons from "./icons";

export const caseStudiesData = [
    {
        icon: AestheticIcons.AestheticIcon1,
        title: "The clinical record was in the EHR and everything else was not. ",
        points: [
            "Telehealth, memberships, scheduling, retail and billing each held a fragment of the patient. Staff reconciled them by hand, and the reconciliation gap was where revenue leaked. ",
        ],
    },
    {
        icon: AestheticIcons.AestheticIcon2,
        title: "This revenue model is not just claims.",
        points: [
            "Insurance-billable procedures sit alongside memberships, pre-paid packages, product bundles, retail and card-on-file recurring billing. Most practice management systems handle one or the other, never both against a single patient ledger.",
        ],
    },
    {
        icon: AestheticIcons.AestheticIcon3,
        title: "Eligibility, coding and care-manager capacity were all handled after the fact. ",
        points: [
            "Coverage verification and ICD/CPT coding sat downstream of the encounter, so denial exposure surfaced at claim submission. Care-manager assignment and recurring touchpoint scheduling were manual and did not scale with enrolment. ",
        ],
    },
];

export const chipsData = [
  {
    title: "Clinical Care & Documentation",
    lists: [
      "Bi-directional eClinicalWorks integration",
      "Integrated telehealth consultation",
      "SOAP notes and clinical documentation workflows",
      "Digital consent forms and intake questionnaires",
      "Pre- and post-procedure documentation",
      "Configurable health risk assessments",
      "ICD and CPT coding support",
    ],
  },
  {
    title: "Scheduling, Care Management & Patient Access",
    lists: [
      "Multi-location unified scheduling synced with eCW",
      "Automated care-manager assignment and scheduling",
      "Care-gap identification and work queues",
      "Real-time eligibility and benefit verification before booking",
      "Automated prior authorization requests",
    ],
  },
  {
    title: "Revenue Cycle & Claims Management",
    lists: [
      "Electronic claim generation, validation and submission",
      "Claim status monitoring and rejection handling",
      "Automated payment posting and EOB reconciliation",
      "Acknowledgement transaction handling across provider, clearinghouse and payer",
      "Multi-location A/R, payments and claims dashboards",
    ],
  },
  {
    title: "Membership, Payments & Retail Revenue",
    lists: [
      "Stripe and card-on-file recurring billing",
      "Membership plans, pre-paid packages and product bundles",
      "Retail store integration linked to the billing dashboard",
      "Membership revenue reporting across locations",
    ],
  },
  {
    title: "Healthcare & Connected-System Integrations",
    lists: [
      "Labcorp integration",
      "DoseSpot integration",
      "Telehealth integrations",
      "HealthKit and Google Fit vitals synchronization",
      "eClinicalWorks connectivity across clinical and scheduling workflows",
    ],
  },
  {
    title: "Administration, Security & Analytics",
    lists: [
      "Granular role-based access control",
      "Full audit logging",
      "Multi-location operational dashboards",
      "A/R, payments, claims and membership revenue visibility",
    ],
  },
];
