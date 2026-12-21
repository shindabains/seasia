import * as Icons from "../components/icons";
import * as React from "react";

import { ScalableEngagementModels } from "./icon-shav";



export const stepsData = [
  { 
    //icon: dataIcons.DiscoveryAssesment,
    title: "Discovery & Assessment",
    description: "Map current workloads, quantify ROI for digital transformation with cloud ",
  },
  {
    //icon: dataIcons.StrategyRoadmap,
    title: "Strategy & Roadmap",
    description: "Align business goals, pick the best cloud modernization development pattern ",
  },
  {
    //icon: dataIcons.MigrationDevelopment,
    title: "Migration / Development",
    description: "Sprint-based builds, best development practices for cloud migration projects ",
  },
  {
    //icon: dataIcons.OptimizationSecurity,
    title: "Optimization & Security",
    description: "Performance tuning, cost controls, compliance hardening ",
  },
  {
   // icon: dataIcons.FullDeployment,
    title: "Full Deployment",
    description: "Cut-over with roll-back plan, 24×7 support ",
  },
  {
    //icon: dataIcons.DevOpsSupport,
    title: "Continuous DevOps & Support",
    description: "Ongoing improvements, autoscaling, proactive incident response ",
  },


];


export const architectureType = [
  {
    id: "modern1",
    iconName: "CloudMigrationAWS",
    title: "AWS Cloud Migration Solutions ",
    description: [
      "Deep expertise in enterprise-grade AWS migration and modernization ",
      "End-to-end migration with automation, CI/CD integration, and near-zero downtime.  ",
      "Enterprise-focused security, IAM policies, and compliance frameworks.  "
    ],
  },
  {
    id: "modern2",
    iconName: "CloudMigrationAzure",
    title: "Azure Cloud Migration Services",
    description: [
      "Replatforming and refactoring for hybrid or SaaS-based cloud architectures. ",
      "Scalable migration of workloads including databases, VMs, and applications  ",
      "Full lifecycle support with Azure-native tools (Azure Migrate, App Service Migration Assistant)  "
    ],
    // no chips here
  },
  {
    id: "modern3",
    iconName: "CloudMigrationGCP",
    title: "GCP Cloud Migration Experts ",
    description: [
      "Kubernetes-first migration leveraging GKE, Anthos, and Cloud Run",
      "Specialized in re-architecting monoliths into cloud-native, serverless, or container-based models   ",
      "Strategic guidance for multi-cloud and GCP-optimized deployments "
    ],
    // no chips here
  },
];

// data/offerings.js
export const offerings = [
  {
    id: "134334",
    iconName: "CloudMigration",
    title: "Cloud Migration (AWS • Azure • GCP)",
    description:
      "Effortlessly migrate workloads, data, and applications with zero downtime, paving the way for a powerful enterprise cloud transformation and advanced cloud optimization strategies.",
  },
  {
    id: "13634",
    iconName: "ServerLess",
    title: "Serverless & Cloud-Native App Development",
    description:
      "Harness the power of event-driven microservices that seamlessly auto-scale, reduce costs, and accelerate your time-to-market.",
  },
  {
    id: "13s634",
    iconName: "CICD",
    title: "CI/CD & DevOps Implementation",
    description:
      "Automated pipelines, infrastructure-as-code, and agile development for cloud modernization, boosting release velocity.",
  },
  {
    id: "13sws634",
    iconName: "CloudSecurity",
    title: "Cloud Security & Compliance",
    description:
      "Multi-layered security, continuous monitoring, and frameworks aligned to ISO 27001, HIPAA, and GDPR to develop secure and compliant cloud applications.",
  },
];

export const features = [
  {
    id: "1111",
    iconName: "BussinessFirst",
    title: "Business-First, Tech-Agnostic",
    description:
      "We begin with impact mapping and ROI modelling, then choose the best-fit tech, whether that’s a hyperscaler stack, open-source framework, or a custom combination.",
  },
  {
    id: "2222",
    iconName: "SecureDesign",
    title: "Security-First, Always",
    description:
      "Security is baked into every layer of our solutions, ensuring your data and infrastructure remain protected at all times.",
  },
  {
    id: "333",
    iconName: "DevServices",
    title: "End-to-End AI Development Services",
    description:
      " From data engineering to MLOps, we own the full lifecycle: so, you avoid hand-offs, re-work, and hidden costs!",
  },
];

export const Toolchain = [
  {
    id: "13433334",
    iconName: "InfraLens",
    title: "InfraLens – Cloud & Cost Intelligence ",
    description:
      "InfraLens provides real-time, enterprise-wide visibility into your cloud estate - aggregating Azure VMs, App Services, and storage into a centralized intelligence dashboard. It’s an intelligent tool that tracks resource utilization, forecasts costs, and eliminates spend with precision.  ",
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
      " BugBot is an AI-powered QA copilot that automates test creation, data generation, visual checks, and bug tracking to streamline workflows, enhance collaboration, and enable faster delivery of high-quality, reliable software. The tool cuts QA cycles by up to 40%.    ",
    link: "bugbot",
  },
  {
    id: "13ssww634",
    iconName: "DeliverySam",
    title: "SAM – Our Delivery Philosophy ",
    description:
      "Seasia Agile Model (SAM) is our collaborative delivery ecosystem that brings client stakeholders, Seasia experts, and our smart AI toolchain into a single, data‑driven loop. By uniting Scrum rigor with real‑time analytics, SAM powers continuous planning, predictive risk control, and automated governance, delivering production‑ready value at enterprise scale. ",
    link: "sam",
  },
];

// export const engagementData = [
//   {
//     title: "AI Center of Excellence",
//     icon: Icons.Legacy,
//     highlights: [
//       { text: "You want to build in-house capability.", highlight: true },
//       { text: "Includes: Full-time cross-functional squad, shared OKRs." },
//     ],
//   },
//   {
//     title: "Dedicated AI Team",
//     icon: Icons.Legacy,
//     highlights: [
//       {
//         text: "Ideal When: You need sustained roadmap execution.",
//         highlight: true,
//       },
//       { text: "Includes: Hiring support, process playbooks, training." },
//     ],
//   },
//   {
//     title: "PoC/MVP Build",
//     icon: Icons.Legacy,
//     highlights: [
//       {
//         text: "Ideal When: You must validate business value fast.",
//         highlight: true,
//       },
//       { text: "Includes: 8-week sprint, success metrics, executive demo." },
//     ],
//   },
//   {
//     title: "On-Demand Prompt Engineering",
//     icon: Icons.Legacy,
//     highlights: [
//       {
//         text: "Ideal When: Your team needs expert LLM tuning.",
//         highlight: true,
//       },
//       { text: "Includes: Hourly or sprint-based micro-engagements." },
//     ],
//   },
//   {
//     title: "On-Demand Prompt Engineering",
//     icon: Icons.Legacy,
//     highlights: [
//       {
//         text: "Ideal When: Your team needs expert LLM tuning.",
//         highlight: true,
//       },
//       { text: "Includes: Hourly or sprint-based micro-engagements." },
//     ],
//   },
// ];

export const chipsData = [
  {
    title: "Healthcare ",
    description: "Predictive diagnostics, medical imaging ML solutions, patient outcome forecasting.  ",
    // no chips here
  },
  {
    title: "BFSI",
    description:
      "Advanced fraud detection, credit scoring models, and risk management leveraging quantum machine learning.  ",
  },
  {
    title: "Retail ",
    description: "AI-driven personalized recommendations, churn prediction, and inventory optimization.  ",
    // no chips here
  },
  {
    title: "Logistics & Supply Chain",
    description: "Real-time demand forecasting and efficient route optimization.  ",
    // no chips here
  },
  {
    title: "Manufacturing ",
    description: "Computer vision for defect detection, predictive maintenance through sensor analytics.   ",
    // no chips here
  },
  {
    title: "EdTech",
    description: "Scalable platforms supporting adaptive learning and personalized educational experiences.   ",
    // no chips here
  },
  {
    title: "Real Estate",
    description: "AI-driven analytics for property valuation, tenant management, and smart-building integration.   ",
    // no chips here
  },
  
];

export const caseStudiesData = [
  {
    title: "Enterprise Cloud Migration Development for SaaS Transformation",
    points: ["Discover how we seamlessly transitioned a leading SaaS provider, enhancing scalability and user experience.   "],
  },
  {
    title: "Cloud-native Application Migration with Kubernetes Scalability ",
    points: ["Explore our success story of migrating a high-traffic platform using Kubernetes, dramatically improving performance and reliability.  "],
  },
  {
    title: "Secure and Scalable Development for Cloud Migration Minimizing Downtime ",
    points: ["Learn about our strategic approach to migrating critical legacy applications securely with minimal disruption.  "],
  },

];

export const whyModernize = [
  {
    id: "1",
    iconName: "CloudNativeDev",
    title: "Cloud-Native Development Expertise – ",
    description:
      "Kubernetes, serverless, service mesh, event streaming.",
  },
  {
    id: "2",
    iconName: "LegacySystem",
    title: "Legacy System Modernization & Redevelopment – ",
    description: "Refactor monoliths into microservices, extend lifespan via legacy system redevelopment on cloud.   ",
    // no chips here
  },
  {
    id: "3",
    iconName: "SecurityFirst",
    title: "Security-First & Compliance-Ready –  ",
    description: "DevSecOps baked in from day zero ",
    // no chips here
  },
  {
    id: "4",
    iconName: "AutomatedWorkflow",
    title: "Agile & Automated Workflows – ",
    description: "Sprint-driven delivery, development of automated cloud workflows.   ",
    // no chips here
  },
  {
    id: "5",
    iconName: "HybridCloudSolution",
    title: "Hybrid Cloud Solutions –",
    description: "Architect and manage the development of hybrid cloud solutions across on-prem and multi-cloud.   ",
    // no chips here
  },
  {
    id: "6",
    iconName: "costEfficientInfra",
    title: "Scalable, Cost-Efficient Infrastructure –",
    description: "Continuous cloud platform optimization lowers TCO by up to 40%.   ",
    // no chips here
  },
  
];

export const FlexibleEngagement = [
  {
    id: "11",
    iconName: "CloudNativeDev",
    title: "Cloud-Native Development Expertise – ",
    description:
      "Kubernetes, serverless, service mesh, event streaming.",
  },
  {
    id: "22",
    iconName: "LegacySystem",
    title: "Legacy System Modernization & Redevelopment – ",
    description: "Refactor monoliths into microservices, extend lifespan via legacy system redevelopment on cloud.   ",
    // no chips here
  },
  {
    id: "33",
    iconName: "LegacySystem",
    title: "Security-First & Compliance-Ready –  ",
    description: "DevSecOps baked in from day zero ",
    // no chips here
  },
  {
    id: "44",
    iconName: "LegacySystem",
    title: "Agile & Automated Workflows – ",
    description: "Sprint-driven delivery, development of automated cloud workflows.   ",
    // no chips here
  },
  {
    id: "55",
    iconName: "InfraLens",
    title: "Hybrid Cloud Solutions –",
    description: "Architect and manage the development of hybrid cloud solutions across on-prem and multi-cloud.   ",
    // no chips here
  },
  {
    id: "66",
    iconName: "InfraLens",
    title: "Scalable, Cost-Efficient Infrastructure –",
    description: "Continuous cloud platform optimization lowers TCO by up to 40%.   ",
    // no chips here
  },
  
];



