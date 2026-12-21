import * as MdstIcons from "./icons";

export const caseStudiesData = [
    {
        icon: MdstIcons.MdstIcon1,
        title: "Harmony: A Missed Alert Is A Missed Dose.",
        points: [
            "When one nurse manages several patients, Harmony is what stops a dose being missed. A defect in how an alert is generated, timed, delivered, or escalated is a patient-safety issue, not a usability issue.",
        ],
    },
    {
        icon: MdstIcons.MdstIcon2,
        title: "Pharmacy Dispensing: Software That Controls Hardware.",
        points: [
            "Strictly controlled drugs dispense only against a special prescription, with the nurse entering the exact quantity and code at the machine. Because the software controls the machine, testing had to cover the application on its own and its behavior when driving the physical unit.",
        ],
    },
    {
        icon: MdstIcons.MdstIcon3,
        title: "XrayTransfer: Imaging Data Between Systems Never Designed To Talk.",
        points: [
            "X-ray data arrived from multiple sources in different forms. It had to be converted and sent over TCP to an internal adapter with no corruption, truncation, or silent failure.",
        ],
    },
    {
        icon: MdstIcons.MdstIcon4,
        title: "VAMA: Accurate Point-Of-Care Data On Mobile Devices.",
        points: [
            "Supply inventory and patient survey data had to stay accurate and reliable across devices and operating system versions used on the ward.",
        ],
    },
];

export const chipsData = [
  {
    title: "Medication & Dispensing Assurance",
    lists: [
      "Harmony alert verification across all layers",
      "Harmony multi-patient load and escalation testing",
      "Pharmacy Dispensing application testing",
      "Dispensing hardware integration validation",
    ],
  },
  {
    title: "Imaging & Data Integrity",
    lists: [
      "XrayTransfer ingest, conversion and TCP transmission pipeline",
      "End-to-end imaging data integrity verification",
    ],
  },
  {
    title: "Mobile & Clinical Workflow Testing",
    lists: [
      "VAMA mobile app assurance across devices",
      "Supply inventory workflow validation",
      "Patient survey workflow validation",
    ],
  },
  {
    title: "API, Database & Defect Governance",
    lists: [
      "API and database coverage across all four platforms",
      "Requirement-traced defect management",
    ],
  },
];
