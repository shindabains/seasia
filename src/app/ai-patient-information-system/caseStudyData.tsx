import * as PatientInfoIcons from "./icons";

export const caseStudiesData = [
    {
        icon: PatientInfoIcons.PatientInfoIcon1,
        title: "Retrieval latency inside a complex CRM. ",
        points: [
            "Clinical and support staff needed several navigational steps to assemble a single patient's medication and record picture. Automating complex querying, processing and retrieval demanded high accuracy - in this setting a retrieval error becomes a medication error. ",
        ],
    },
    {
        icon: PatientInfoIcons.PatientInfoIcon2,
        title: "Historical data migration without inconsistency or downtime.",
        points: [
            "Years of patient records had to move into the new retrieval layer with referential integrity intact, against a system that had to stay available around the clock for urgent clinical access.",
        ],
    },
    {
        icon: PatientInfoIcons.PatientInfoIcon3,
        title: "Trust and adoption of AI output. ",
        points: [
            "Staff accustomed to manual retrieval will not act on an answer they cannot trace. Every AI-surfaced record needed provenance, and the transition had to work without extensive retraining.",
        ],
    },
];

export const chipsData = [
  {
    title: "AI-Powered Clinical Retrieval & Assistance",
    lists: [
      "Natural-language patient record search",
      "AI chatbot for record access and system guidance",
      "Copilot-automated data extraction from CRM",
      "Contextual clinical information presentation",
    ],
  },
  {
    title: "Patient Engagement & Workflow Automation",
    lists: [
      "Automated patient notifications and medication reminders",
      "Automated follow-up appointment scheduling",
    ],
  },
  {
    title: "Data Governance, Security & Migration",
    lists: [
      "Phased historical data migration with reconciliation",
      "Role-based access control across clinical and administrative users",
      "Full query and access audit trail",
    ],
  },
  {
    title: "Analytics, Reliability & Platform Operations",
    lists: [
      "Power BI operational analytics",
      "Always-on high-availability architecture",
    ],
  },
];
