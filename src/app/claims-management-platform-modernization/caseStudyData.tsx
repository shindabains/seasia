import * as ClaimsIcons from "./icons";

export const caseStudiesData = [
    {
        icon: ClaimsIcons.ClaimsIcon1,
        title: "A Desktop Monolith Carrying The Entire Claim Lifecycle.",
        points: [
            "A thick client bound to Oracle handled initiation, cardholder administration, adjudication, settlement and payment. Every change touched everything; scaling meant scaling the whole application.",
        ],
    },
    {
        icon: ClaimsIcons.ClaimsIcon2,
        title: "Multi-Payer Benefit Logic With No Service Boundaries.",
        points: [
            "The platform administers Wellness, Health, Vision and Drug programs across multiple payers, each with its own fee guides, pricing caps and provincial rules. That logic sat inside the monolith, making new payer and plan launches slow and regression prone.",
        ],
    },
    {
        icon: ClaimsIcons.ClaimsIcon3,
        title: "Modernization Without Interrupting Settlement.",
        points: [
            "Claims settlement runs continuously, and money moves through it. The migration could not create a processing gap, and financial records had to reconcile exactly across old and new systems throughout.",
        ],
    },
];

export const chipsData = [
  {
    title: "Claims Processing & Adjudication",
    lists: [
      "Claim initiation and digital submission",
      "Real-time claim validation, adjudication and settlement",
      "Rules-based approval with copayment, coinsurance and deductible calculation",
      "Multi-payer and government low-income and adult claim processing",
      "Automated claim triage with AI-assisted prioritization",
    ],
  },
  {
    title: "Benefits, Pricing & Plan Administration",
    lists: [
      "Configurable fee guides by plan, payer, province and city",
      "Procedure code management, bulk import and universal fee synchronisation",
      "Benefit and plan administration across Wellness, Health, Vision and Drug",
      "Plan-level pricing caps, utilization limits and benefit allocation by card type",
    ],
  },
  {
    title: "Payer Management & Eligibility",
    lists: [
      "Payer onboarding, routing and policy enforcement",
      "Payer credentialing and eligibility validation",
    ],
  },
  {
    title: "Payments & Financial Operations",
    lists: [
      "Cheque and EFT processing with banking integration",
      "Ledger management, adjustments, cost codes and tax calculation",
      "Payer-wise claims, settlement, and funding dashboards",
    ],
  },
  {
    title: "AI, Fraud Detection & Operational Intelligence",
    lists: [
      "Predictive fraud detection and anomaly identification",
      "Automated claim triage with AI-assisted prioritization",
      "Payer-wise claims, settlement and funding dashboards",
    ],
  },
  {
    title: "Digital Experience & Quality Engineering",
    lists: [
      "Angular web portal with mobile claims submission",
      "Automated functional, API and database regression suit",
    ],
  },
];
