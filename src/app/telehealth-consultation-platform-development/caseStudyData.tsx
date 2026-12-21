import * as TelehealthIcons from "./icons";

export const heroContent = {
  imageSrc: "/images/casestudies/telehealth-banner.webp",
  title: "Telehealth Platform<br/>Connecting Patients, Doctors,<br/>Labs and Pharmacies",
  paragraph:
    "Afyanet connects patients and doctors over chat, audio and video, and carries each consultation through to prescriptions, test orders and connected lab and pharmacy fulfilment. Seasia built it end to end on a single React Native codebase, live on iOS and Android.",
  buttonText: "Talk to a Virtual Care Engineer",
  buttonLink: "/contact",
};

export const overviewContent = {
  title: "Overview",
  paragraphs: [
    "Most telehealth products stop at the video call, but a consultation that ends there is not a completed episode of care. A medication query, a routine follow-up and a first consultation each suit a different channel, and the prescription or test order issued at the end of any of them is only useful if the patient can act on it. Afyanet was built around that full arc: patients choose their own clinician by specialty, hold the consultation over chat, audio or video in a single session model, and reach connected labs and pharmacies from inside the same flow to fulfil what was issued.",
    "The platform carries two user classes with opposed needs, frictionless patient onboarding through social, email or phone login, against verified clinician identity and a workflow built for consultation throughput, as distinct experiences over a shared backend.",
  ],
  industryLabel: "Industry",
  industryName: "Telehealth / Virtual Care",
  durationLabel: "PROJECT DURATION",
  durationValue: "6 months",
  mainImage: "/images/casestudies/telehealth-img1.webp",
};

export const challengesIntro = {
  title: "Project Scope & Business Challenges",
  summary:
    "The platform needed to support different consultation modes without forcing every clinical interaction into the same workflow. It also had to extend care beyond the consultation itself.",
  lead: "Key challenges included:",
};

export const caseStudiesData = [
  {
    icon: TelehealthIcons.TelehealthIcon1,
    title: "Consultation Mode Has To Follow The Clinical Need, Not The Product.",
    points: [
      "A medication query, a follow-up and a first consultation each suit a different channel. The platform needed asynchronous chat, audio, and video in one session model rather than forcing every encounter into a video call.",
    ],
  },
  {
    icon: TelehealthIcons.TelehealthIcon2,
    title: "A Prescription That Ends At The App Is Not Care.",
    points: [
      "Prescriptions and test orders issued in consultation are only useful if the patient can act on them. Labs and pharmacies had to be reachable from inside the same flow.",
    ],
  },
  {
    icon: TelehealthIcons.TelehealthIcon3,
    title: "Two User Classes With Opposed Requirements.",
    points: [
      "Patients need frictionless onboarding with social login and minimal fields. Clinicians need verified identity and a workflow built around consultation throughput. Both had to live on one platform without any of them being compromised.",
    ],
  },
];

export const chipsIntro = {
  title: "Features & Outcomes Delivered",
  paragraph:
    "The platform brought virtual consultations, clinician discovery, prescriptions, test orders, and patient engagement into a single connected care experience. Separate doctor and patient workflows were supported by shared services for authentication, notifications, and post-consultation follow-through.",
};

export const chipsData = [
  {
    title: "Virtual Consultation & Clinician Access",
    lists: [
      "Chat-based clinical consultation",
      "Audio and video consultation with in-session mode switching",
      "Clinician discovery and selection by specialty",
    ],
  },
  {
    title: "Prescriptions, Diagnostics & Care Coordination",
    lists: [
      "Digital prescription issue and delivery",
      "Digital test order issue and delivery",
      "In-app lab and pharmacy contact",
    ],
  },
  {
    title: "User Experience & Access Management",
    lists: [
      "Dual doctor and patient application roles",
      "Social, email and phone authentication",
      "Push notification workflow across the consultation lifecycle",
    ],
  },
  {
    title: "Patient Wellness & Activity Tracking",
    lists: [
      "Google Fit activity and calorie synchronization",
      "Calorie counter in the patient application",
    ],
  },
];

export const techStackData = [
  {
    category: "Frontend",
    items: [
      { name: "React Native", icon: "/images/casestudies/react-native.svg" },
      { name: "JavaScript", icon: "/images/casestudies/js.svg" },
    ],
  },
  {
    category: "Platforms",
    items: [
      { name: "iOS", icon: "/images/casestudies/ios.svg" },
      { name: "Android", icon: "/images/casestudies/android.svg" },
    ],
  },
  {
    category: "Real-time communication",
    items: [
      { name: "Agora for audio and video" },
      { name: "in-app chat" },
    ],
  },
  {
    category: "Device and wellness data",
    items: [
      { name: "Google Fit", icon: "/images/casestudies/googlefit.svg" },
    ],
  },
  {
    category: "Engagement",
    items: [
      { name: "Push notifications", icon: "/images/casestudies/push-notification.svg" },
    ],
  },
  {
    category: "Authentication",
    items: [
      { name: "Email" },
      { name: "phone" },
      { name: "social login" },
    ],
  },
  {
    category: "Standards & Integrations",
    items: [
      { name: "Lab order and result workflows" },
      { name: "Electronic prescription issue" },
      { name: "Google Fit", icon: "/images/casestudies/googlefit.svg" },
      { name: "Agora real-time communication" },
    ],
  },
];

export const solutionContent = {
  title: "Solution Offered by Seasia",
  summary:
    "Seasia designed a dual-role telehealth platform with flexible chat, audio, and video consultations, clinician discovery, clinical document exchange, and connected lab and pharmacy workflows. Separate patient and doctor experiences were built over a shared backend.",
  items: [
    {
      title: "Multi-mode consultation engine strategy",
      description:
        "Chat, audio and video consultation in a single session model, with mode switching inside a live encounter. Video and audio delivered through Agora.",
      icon: "/images/casestudies/telehealth-icon4.svg",
    },
    {
      title: "Doctor discovery and selection",
      description:
        "Patients browse and select clinicians by specialty and availability rather than being routed to whoever is free.",
      icon: "/images/casestudies/telehealth-icon5.svg",
    },
    {
      title: "Clinical document exchange",
      description:
        "Clinicians upload test orders and medication prescriptions directly into the consultation thread, retained against the patient record.",
      icon: "/images/casestudies/telehealth-icon6.svg",
    },
    {
      title: "Connected lab and pharmacy workflow",
      description:
        "Patients contact labs and pharmacies from within the app to act on prescriptions and test orders issued in consultation.",
      icon: "/images/casestudies/telehealth-icon7.svg",
    },
    {
      title: "Dual-role architecture",
      description:
        "Separate doctor and patient application experiences over a shared backend, each with its own onboarding, permissions and workflow.",
      icon: "/images/casestudies/telehealth-icon8.svg",
    },
    {
      title: "Flexible authentication",
      description:
        "Email and phone registration alongside social login through Facebook, Google and Twitter, reducing patient onboarding drop-off.",
      icon: "/images/casestudies/telehealth-icon9.svg",
    },
    {
      title: "Consultation notifications",
      description:
        "Push notification infrastructure for appointment confirmation, consultation start, prescription issue, and follow-up prompts.",
      icon: "/images/casestudies/telehealth-icon10.svg",
    },
    {
      title: "Wellness data integration",
      description:
        "Google Fit integration syncing activity and calorie data into the patient profile, giving clinicians context beyond the consultation.",
      icon: "/images/casestudies/telehealth-icon11.svg",
    },
    {
      title: "Cross-platform delivery",
      description:
        "A single React Native codebase across iOS and Android, reducing feature-parity drift and release overhead.",
      icon: "/images/casestudies/telehealth-icon12.svg",
    },
  ],
};

export const complianceContent = {
  title: "Compliance & Security",
  cards: [
    {
      title: "Regulatory scope",
      items: [
        {
          icon: "/images/casestudies/telehealth-icon13.svg",
          label: "Health data protection requirements of the deployment market",
        },
      ],
    },
    {
      title: "Safeguards",
      items: [
        {
          icon: "/images/casestudies/telehealth-icon14.svg",
          label: "Encrypted transport, authenticated sessions, role separation between patient and clinician",
        },
      ],
    },
    {
      title: "Data handling",
      items: [
        {
          icon: "/images/casestudies/telehealth-icon15.svg",
          label: "Consultation records and clinical documents retained against the patient record",
        },
      ],
    },
    {
      title: "Delivery standards",
      items: [
        { icon: "/images/casestudies/telehealth-icon16.svg", label: "ISO 27001" },
        { icon: "/images/casestudies/telehealth-icon17.svg", label: "CMMI Level 5" },
      ],
    },
  ],
};

export const resultsContent = {
  title: "Results",
  imageSrc: "/images/casestudies/telehealth-img2.webp",
  imageAlt: "Clinician reviewing a consultation on a tablet",
  items: [
    {
      key: "session",
      text: "Chat, audio and video consultation delivered in one session model rather than three separate products",
    },
    {
      key: "orders",
      text: "Prescriptions and test orders issued digitally and actionable inside the same app through connected labs and pharmacies",
    },
    {
      key: "roles",
      text: "Doctor and patient experiences delivered as distinct roles over a shared backend",
    },
    {
      key: "onboarding",
      text: "Onboarding friction reduced through social, email and phone authentication",
    },
    {
      key: "codebase",
      text: "A single React Native codebase maintaining parity across iOS and Android",
    },
    {
      key: "live",
      text: "Live on Android and iOS",
    },
  ],
};

export const ctaContent = {
  titleLead: "Building",
  titleHighlight: "virtual",
  titleTail: "care?",
  paragraph:
    "Seasia helps healthcare organizations design and develop secure, scalable telehealth solutions that connect consultations, clinician workflows, prescriptions, diagnostics, and patient engagement.",
  buttonText: "Book a technical scoping call",
  buttonLink: "/contact",
};
