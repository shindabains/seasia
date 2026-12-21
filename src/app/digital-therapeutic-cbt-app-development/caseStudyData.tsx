import * as DtcbtIcons from "./icons";

export const caseStudiesData = [
    {
        icon: DtcbtIcons.DtcbtIcon1,
        title: "Regulated Software, Not A Wellness Product.",
        points: [
            "A Class I medical device carries obligations a wellness app does not – controlled change management, traceability from requirement through verification, and a documented risk position. Engineering practice had to match the regulatory class from the first commit.",
        ],
    },
    {
        icon: DtcbtIcons.DtcbtIcon2,
        title: "Therapeutic Sequence Is Clinical, Not A UX Preference.",
        points: [
            "CBT works because concepts are built in order. The platform had to enforce sequential progression; each session gated on completion of the last, without the gating feeling punitive to a user already managing anxiety.",
        ],
    },
    {
        icon: DtcbtIcons.DtcbtIcon3,
        title: "A User In Distress Must Never Hit A Dead End.",
        points: [
            "When screening indicates severe range, the path to professional support has to be immediate and must survive app closure, interruption and relaunch. This is a safety requirement, engineered as one.",
        ],
    },
];

export const chipsData = [
  {
    title: "Clinical Programs & Therapeutic Workflows",
    lists: [
      "Structured CBT program with sequential session unlocking",
      "Clinical screening with scored results and retake tracking",
      "Worry diary, worry tree, worry script, belief testing and uncertainty management exercises",
      "Therapy log with cross-session reflection recall",
      "Goal setting and daily goal management",
    ],
  },
  {
    title: "Patient Support & Engagement",
    lists: [
      "AI conversational support companion",
      "Mood tracking with visual history",
      "Configurable weekly reminders",
      "Self-care library with mindfulness audio, podcasts, articles and external signposting",
    ],
  },
  {
    title: "Safety & Continuity Of Care",
    lists: [
      "Crisis escalation pathway with persistent safety–critical state",
      "Multi-layer persistence across session, data and onboarding state",
    ],
  },
  {
    title: "Administration & Enterprise Distribution",
    lists: [
      "Organization-code onboarding for employer and health-system distribution",
      "Dynamic content and user administration platform",
    ],
  },
  {
    title: "Accessibility, Security & Quality Assurance",
    lists: [
      "WCAG 2.1 AA accessibility throughout",
      "VAPT, load and performance test program",
    ],
  },
];
