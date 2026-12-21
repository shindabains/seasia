import * as MheiIcons from "./icons";

export const caseStudiesData = [
    {
        icon: MheiIcons.MheiIcon1,
        title: "Medication Data Arrives From Sources That Disagree With Each Other.",
        points: [
            "Prescribing data from EHRs, dispensing data from pharmacy networks and patient self-report each describe a different version of the same list. Aggregation has to reconcile them without dropping or duplicating a drug.",
        ],
    },
    {
        icon: MheiIcons.MheiIcon2,
        title: "Incremental Aggregation, Not Snapshot Retrieval.",
        points: [
            "The platform ingests prescribing data incrementally as it arrives. Testing had to validate that each increment merged correctly into the existing profile, including late arriving, corrected, and superseded records.",
        ],
    },
    {
        icon: MheiIcons.MheiIcon3,
        title: "Integration Correctness Across Heterogeneous EHRs.",
        points: [
            "A medication history is clinically useful only when it renders inside the clinician's existing workflow. Every EHR integration is a separate correctness surface with its own version and message behavior.",
        ],
    },
];

export const chipsData = [
  {
    title: "Medication Data & Aggregation Validation",
    lists: [
      "Multi-source medication data aggregation validation",
      "Incremental prescribing data merge verification",
      "Drug identity normalization verification",
      "Data completeness and source attribution assertions",
      "Negative and edge-case coverage on malformed and out-of-sequence records",
    ],
  },
  {
    title: "EHR & Integration Testing",
    lists: [
      "EHR integration correctness testing",
      "API layer test automation",
    ],
  },
  {
    title: "UI, Performance & Functional Automation",
    lists: [
      "UI automation framework across the medication history interface",
      "Load and performance validation",
    ],
  },
  {
    title: "Regression & Continuous Quality Engineering",
    lists: [
      "CI/CD-embedded regression suite",
      "Reusable framework across the client product line",
    ],
  },
];
