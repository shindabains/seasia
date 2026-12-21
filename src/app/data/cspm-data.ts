import * as Icon from "./icons";
import * as Icons from "../components/icons";
export const chipsData = [
  {
    title: "BFSI ",
    description:
      "Continuous SWIFT & PCI-DSS compliance; fraud-signal enrichment ",
    // chips optional
  },
  {
    title: "Healthcare (HIPAA)",
    description: "Automated ePHI tagging, encryption enforcement & audit trails",
    // no chips here
  },
  {
    title: "Retail & eCommerce ",
    description:
      "Secure payment micro-services; real-time cloud vulnerability management ",

  },
  {
    title: "Manufacturing",
    description:
      "Protect IIoT workloads; enforce least-privilege IAM ",

  },
  {
    title: "Logistics",
    description: "Route-optimization agents, autonomous shipment tracking. ",

  },
  {
    title: "EdTech",
    description: "AI tutors delivering personalized curriculam. ",

  },
  {
    title: "Real Estate",
    description: "Virtual leasing assistants, intelligent property managers ",

  },

];

 export const features = [
    {
        id: "1",
        iconName: "Cspm3",
    title: "",
    description:
      "At-a-glance security posture visibility for cloud via customizable dashboards ",
    },
    {
        id: "2",
         iconName: "Cspm4",
    title: "",
    description:
      "Frictionless CSPM integration with DevOps workflows to secure containers, IaC and serverless functions ",
    },
    {
        id: "3",
        iconName: "Cspm5",
    title: "",
    description:
      "End-to-end cloud compliance solutions for HIPAA, PCI-DSS, ISO 27001, SOC 2 & GDPR ",
    },
];

export const features2 = [
    {
        id: "1",
        iconName: "Cspm1",
    title: "",
    description:
      "Cloud Native Security Posture tools built specifically for AWS, Azure, GCP & OCI ",
    },
    {
        id: "2",
        iconName: "Cspm2",
    title: "",
    description:
      "Enterprise CSPM frameworks proven in environments exceeding 10,000 accounts",
    },

];

 
export const offerings = [
  {
    id: "134334",
    iconName: "Cspm1",
    title: "Cloud Misconfiguration Detection",
    description:
      "Scans AWS, Azure, and GCP against 1,800+ best-practice rulesets, stopping breach-causing errors before they hit production (crucial when 99% of cloud failures stem from customer misconfigurations). ",
  },
  {
    id: "13634",
    iconName: "Cspm2",
    title: "Continuous Cloud Compliance Monitoring ",
    description:
      "Maps every resource to CIS, ISO 27001, HIPAA, PCI-DSS, and GDPR in real time, cutting audit-prep work by up to 60%. ",
  },
  {
    id: "13s634",
    iconName: "Cspm3",
    title: "Multi-Cloud Security Management ",
    description:
      "Normalizes findings from multiple CSPs into one unified dashboard, eliminating fragmented tooling security and slashing mean-time-to-remediate by 45%.",
  },
  {
    id: "13sws634",
    iconName: "Cspm4",
    title: "Cloud Vulnerability Assessment & Public Cloud Risk Detection",
    description:
      "Adds agentless CVE discovery to posture checks, surfacing exploitable weaknesses that native cloud scanners often miss. ",
  },
  {
    id: "13swsss634",
    iconName: "Cspm5",
    title: "DevOps Integration for CSPM ",
    description:
      "Terraform, GitHub Actions, and Jenkins plug-ins enforce shift-left guardrails, so every commit is secured without slowing CI/CD pipelines. ",
  },
  {
    id: "13swssssw634",
    iconName: "Cspm6",
    title: "Real-Time Security Posture Visibility ",
    description:
      "Delivers custom risk scores, trend graphs, and SLA-driven alerts, enabling board-level cloud-risk reporting in minutes. ",
  },

];

export const Toolchain = [
  {
    id: "13433334",
    iconName: "InfraLens",
    title: "InfraLens – Cloud & Cost Intelligence ",
    description:
      "InfraLens provides real-time, enterprise-wide visibility into your cloud estate - aggregating Azure VMs, App Services, and stoCspme into a centralized intelligence dashboard. It’s an intelligent tool that tracks resource utilization, forecasts costs, and eliminates spend with precision.  ",
    link: "/infraLens",
  },
  {
    id: "1362334",
    iconName: "Prodacker",
    title: "Prodacker – Delivery Nerve-Center ",
    description:
      "An intelligent project-governance platform that unifies project planning, communication threads, ticket queues, progress tracking, and KPI dashboards into a single command center to give clients real-time visibility, audit-ready metrics, and confidence in on-time, on-budget delivery. ",
    link: "/prodacker",
  },
  {
    id: "13sww634",
    iconName: "BugBot",
    title: "BugBot – Autonomous Quality Guard ",
    description:
      " A smart, LLM‑powered assistant that reviews code, writes test cases, and files defects autonomously to cut QA cycles by up to 40%. ",
    link: "bugbot",
  },
  {
    id: "13ssww634",
    iconName: "DeliverySam",
    title: "SAM – Our Delivery Philosophy ",
    description:
      "An intelligent project-governance platform that unifies project planning, communication threads, ticket queues, progress tracking, and KPI dashboards into a single command center to give clients real-time visibility, audit-ready metrics, and confidence in on-time, on-budget delivery. ",
    link: "sam",
  },
];

export const engagementData = [
  {
    title: "AI Center of Excellence",
    icon: Icons.Legacy,
    highlights: [
      { text: "You want to build in-house capability.", highlight: true },
      { text: "Includes: Full-time cross-functional squad, shared OKRs." },
    ],
  },
  {
    title: "Dedicated AI Team",
    icon: Icons.Legacy,
    highlights: [
      {
        text: "Ideal When: You need sustained roadmap execution.",
        highlight: true,
      },
      { text: "Includes: Hiring support, process playbooks, training." },
    ],
  },
  {
    title: "PoC/MVP Build",
    icon: Icons.Legacy,
    highlights: [
      {
        text: "Ideal When: You must validate business value fast.",
        highlight: true,
      },
      { text: "Includes: 8-week sprint, success metrics, executive demo." },
    ],
  },
  {
    title: "On-Demand Prompt Engineering",
    icon: Icons.Legacy,
    highlights: [
      {
        text: "Ideal When: Your team needs expert LLM tuning.",
        highlight: true,
      },
      { text: "Includes: Hourly or sprint-based micro-engagements." },
    ],
  },
  {
    title: "On-Demand Prompt Engineering",
    icon: Icons.Legacy,
    highlights: [
      {
        text: "Ideal When: Your team needs expert LLM tuning.",
        highlight: true,
      },
      { text: "Includes: Hourly or sprint-based micro-engagements." },
    ],
  },
];

export const faqs = [
  {
    question: "What is Cloud Security Posture Management (CSPM)?",
    answer:
      "A set of automated controls and continuous assessments that help organizations identify and remediate misconfigurations, enforce standards, and visualise risk across cloud services. ",
  },
  {
    question: "How CSPM helps prevent cloud misconfigurations? ",
    answer:
      'By continuously scanning configurations vs. best practices, highlighting drift, and auto-remediating deviations before they become exploitable.',
  },
  {
    question: "Do I need CSPM for my cloud infrastructure? ",
    answer:
      'If you operate production workloads in any public cloud, especially across multiple CSPs, the answer is almost always yes to maintain real-time security and compliance.',
  },
  {
    question: "Is CSPM enough to secure my multi-cloud setup? ",
    answer:
      'CSPM provides foundational security posture; pairing it with CIEM, CWPP and strong DevSecOps processes creates defense-in-depth.',
  },
  {
    question: "How is CSPM different from traditional cloud security? ",
    answer:
      'Traditional controls are signature-based or perimeter-centric, whereas CSPM focuses on continuous configuration assessment and policy enforcement inside cloud native services.',
  },
  {
    question: "What are the benefits of cloud security posture management?  ",
    answer:
      'Lower breach risk, faster audits, reduced alert fatigue, and clearer ROI on security investments.',
  },
];
export const stepsData = [
  {
    icon: Icons.Cspm31,
    title: "Discovery & Cloud Posture Assessment ",
    description: "Agentless inventory across accounts, regions and subscriptions in <30 min.",
  },
  {
    icon: Icons.Cspm32,
    title: "Real-Time Misconfiguration Detection ",
    description:
      "Detects policy drift continuously; triggers Slack/Teams & Jira tickets.",
  },
  {
    icon: Icons.Cspm33,
    title: "Policy Enforcement & Compliance Checks",
    description: "Applies fine-grained rules, auto-remediates via run-books or Lambda functions. ",
  },
  {
    icon: Icons.Cspm34,
    title: "Multi-Cloud Visibility & Reporting",
    description: "Single pane for AWS Security Hub, Azure Defender & GCP SCC. ",
  },
  {
    icon: Icons.Cspm35,
    title: "Continuous Improvement with AI-Based Insights ",
    description: "Prioritizes toxic combinations of misconfigurations and exposed secrets. ",
  },

];
export const caseStudiesData = [
  {
    title: "FinTech Scale-Up, London",
    points: ["Cut audit prep from 5 weeks to 4 days with automated cloud compliance monitoring and saved USD 270k in potential fines.  "],
  },
  {
    title: "Global eCommerce Marketplace",
    points: [
      "Eliminated 3,200 high-risk S3 misconfigurations in two weeks, avoiding breach costs that now average USD 5.17 million when public-cloud data is exposed.  ",
    ],
  },
  {
    title: "SaaS Provider (SMB)",
    points: [
      "Adopted our cost-effective CSPM for small businesses, reducing security tooling spend by 35%. ",
    ],
  },
];
