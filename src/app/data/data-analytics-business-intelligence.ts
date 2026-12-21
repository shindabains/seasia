import * as Icons from "../components/icons";
export const offerings = [
  {
    id: "134334",
    iconName: "bg31",
    title: "Big Data & Real-Time Streaming",
    href:"big-data",
    description:
      "Architect petabyte-scale data lakes and streaming pipelines (Kafka, Kinesis, Spark) that turn raw events into instant business signals, perfect for fraud detection, IoT monitoring, and live customer engagement. These real-time analytics platforms create a competitive edge by shrinking decision latency from hours to seconds.",
  },
  {
    id: "13634",
    iconName: "bg32",
    title: "Power BI, Tableau & Custom Visualizations",
    href:"power-bi-tableau-visualization",
    description:
      "From pixel-perfect executive scorecards to self-service reports, our end-to-end data visualization services and dashboard development services transform complex datasets into interactive stories. Expect custom drill-throughs, mobile-ready layouts, and role-based access that democratizes insight across the enterprise.",
  },
  {
    id: "13s634",
    iconName: "bg33",
    title: "Predictive & Prescriptive Analytics",
    href:"predictive-analytics-services",
    description:
      "Our predictive analytics consulting team deploys machine-learning pipelines that forecast demand, churn, and risk, then layers prescriptive models to recommend the best action. Whether you need AutoML for rapid experimentation or bespoke deep-learning models, we embed MLOps to keep accuracy high and drift low.",
  },
  {
    id: "13sws634",
    iconName: "bg34",
    title: "DataOps, Governance & Security",
    href:"dataops-services",
    description:
      "Governance is baked in, not bolted on. We automate data quality checks, lineage tracking, and policy enforcement to meet HIPAA, GDPR, and SOC-2 requirements. Robust DataOps practices accelerate releases while guaranteeing integrity, security, and compliance your stakeholders demand.",
  },
  // {
  //   id: "13swsss634",
  //   iconName: "bg35",
  //   title: "Cloud-Based Business Intelligence",
  //   href:"",
  //   description:
  //     "Leverage AWS, Azure, or GCP reference architectures for elastic, cost-efficient cloud-based business intelligence. You gain limitless scale, consumption-based pricing, and embedded AI services – all without the headache of infrastructure management.",
  // },
  // {
  //   id: "13swssssw634",
  //   iconName: "bg36",
  //   title: "Embedded Analytics for SaaS",
  //   href:"",
  //   description:
  //     "Turn analytics into a product feature. We provide white-label dashboards, REST/GraphQL APIs, and JWT-secured embeds that drop seamlessly into your application, unlocking new revenue and boosting user retention with embedded analytics in SaaS applications.",
  // },
];
export const caseStudiesData = [
    {
        title: "Retail BI Dashboard",
        points: ["Impact: 30 % faster category decision cycles, $4 M annual margin lift."],
    },
    {
        title: "Healthcare Predictive Analytics",
        points: ["Impact: 18 % improvement in patient-outcome forecasting accuracy."],
    },
    {
        title: "Logistics Real-Time Analytics",
        points: ["Impact: 12 % lower fuel costs via live ETA optimization."],
    },
];

export const engagementData = [
    {
        title: "Discovery & Strategy ",
        icon: Icons.Bi1,
        highlights: [
            { text: "KPI workshops, maturity assessment, roadmap to build a data-driven organization with BI tools." },
        ],
    },
    {
        title: "Data Architecture Design",
        icon: Icons.Bi2,
        highlights: [

            { text: "Source → warehouse → model layers, security blueprints." },
        ],
    },
    {
        title: "Proof of Concept",
        icon: Icons.Bi3,
        highlights: [
            { text: "2- to 4-week sprint validating business value." },
        ],
    },
    {
        title: "Full Deployment",
        icon: Icons.Bi4,
        highlights: [

            { text: "Agile releases with automated CI/CD for dashboards, models, and APIs." },
        ],
    },
    {
        title: "Continuous Optimization",
        icon: Icons.Bi5,
        highlights: [

            { text: "Data quality SLAs, cost governance, feature roll-outs. " },
        ],
    },
];

export const chipsData = [
    {
        title: "BFSI",
        description: "Credit-risk scoring, regulatory reporting, AML analytics."
    },
    {
        title: "Healthcare",
        description:
            "HIPAA-secure clinical dashboards, population health models.",
    },

    {
        title: "Retail & eCommerce",
        description: "omnichannel analytics, dynamic pricing, sentiment mining.",
    },
    {
        title: "Manufacturing",
        description: "OEE dashboards, predictive maintenance, supply-chain twins.",
    },
    {
        title: "Government & Smart Cities",
        description: "Open-data portals, traffic flow analytics.",
    },
    {
        title: "EdTech & eLearning:",
        description: "Learner progression analytics, adaptive content engines.",
    },
    {
        title: "Logistics & Mobility",
        description: "Fleet telematics, route heat-maps, capacity forecasting.",
    },
    {
        title: "Real Estate & PropTech",
        description: "Occupancy analytics, valuation models, smart-building IoT.",
    },
];

export const faqs = [
    {
        question: "Do I need a data warehouse for business intelligence? ",
        answer:
            "A governed data warehouse (or lakehouse) consolidates siloed systems, ensures one version of truth, and accelerates analytics performance. For real-time use cases we often pair streaming storage (e.g., Kafka, Delta Live Tables) with the warehouse.",
    },
    {
        question: "Can I integrate BI with my ERP/CRM systems?",
        answer:
            'Yes. We provide pre-built connectors and custom APIs for SAP, Oracle, Microsoft Dynamics, Salesforce, HubSpot, and more, enabling near live refreshes and write-back where needed.',
    },
    {
        question: "How long does it take to implement a BI solution?",
        answer:
            'A focused MVP is typically 8–12 weeks; enterprise-wide roll-outs with advanced data analytics and business intelligence features range from 4–9 months depending on data complexity and change management.',
    },
    {
        question: "How does real-time data analytics work for enterprises?",
        answer:
            'Event streams (IoT devices, POS, sensors) are ingested via Spark Streaming/Flink → processed in-memory → surfaced in real-time analytics platforms and alert dashboards with sub-second latency.',
    },
    {
        question: "What’s the difference between predictive and prescriptive analytics?",
        answer:
            'Predictive models forecast what is likely to happen; prescriptive analytics simulate multiple scenarios and recommend how to achieve the best outcome, often closing the loop with automated actions.',
    },
];

export const features = [
    {
        id: "1",
        iconName: "SecurityPods",
        title: "Power BI, Tableau & Custom Visualizations",
        description:
            "From pixel-perfect executive scorecards to self-service reports, our end-to-end data visualization services and dashboard development services transform complex datasets into interactive stories. Expect custom drill-throughs, mobile-ready layouts, and role-based access that democratizes insight across the enterprise.",
    },
    {
        id: "2",
        iconName: "Audits",
        title: "DataOps, Governance & Security",
        description:
            "Governance is baked in, not bolted on. We automate data quality checks, lineage tracking, and policy enforcement to meet HIPAA, GDPR, and SOC-2 requirements. Robust DataOps practices accelerate releases while guaranteeing integrity, security, and compliance your stakeholders demand.",
    },
    {
        id: "3",
        iconName: "Audits",
        title: "Embedded Analytics for SaaS ",
        description:
            "Turn analytics into a product feature. We provide white-label dashboards, REST/GraphQL APIs, and JWT-secured embeds that drop seamlessly into your application, unlocking new revenue and boosting user retention with embedded analytics in SaaS applications.",
    },
];

export const features2 = [
    {
        id: "1",
        iconName: "SecurePath",
        title: "Big Data & Real-Time Streaming",
        description:
            "Architect petabyte-scale data lakes and streaming pipelines (Kafka, Kinesis, Spark) that turn raw events into instant business signals, perfect for fraud detection, IoT monitoring, and live customer engagement. These real-time analytics platforms create a competitive edge by shrinking decision latency from hours to seconds.",
    },
    {
        id: "2",
        iconName: "SecurityOptions",
        title: "Predictive & Prescriptive Analytics",
        description:
            "Our predictive analytics consulting team deploys machine-learning pipelines that forecast demand, churn, and risk, then layers prescriptive models to recommend the best action. Whether you need AutoML for rapid experimentation or bespoke deep-learning models, we embed MLOps to keep accuracy high and drift low.",
    },
    {
        id: "3",
        iconName: "SecurityOptions",
        title: "Cloud-Based Business Intelligence",
        description:
            "Leverage AWS, Azure, or GCP reference architectures for elastic, cost-efficient cloud-based business intelligence. You gain limitless scale, consumption-based pricing, and embedded AI services – all without the headache of infrastructure management.",
    },

];

export const needsData = [
  {
    heading: "Dedicated BI Team",
    sections: [
      {
        badge: "Ideal When",        
      },
      {
        text: "You need to scale analytics capacity fast.",
      },
      {
        badge: "Outcome",
        text: "2–20 BI specialists embedded in < 4 weeks.",
      },     
    ],
  },
   {
    heading: "BI Center of Excellence Setup",
    sections: [
      {
        badge: "Ideal When",        
      },
      {
        text: "You want org-wide BI standards and governance.",
      },
      {
        badge: "Outcome",
        text: "Framework, tooling, and enablement playbook.",
      },
    ],
  },
    {
    heading: "MVP / PoC Development ",
    sections: [
      {
        badge: "Ideal When",        
      },
      {
        text: "You must prove value before a major BI spend.",
      },
      {
        badge: "Outcome",
        text: "Validated MVP/PoC in 30–60 days.",
      },
    ],
  },
  {
    heading: "Data Audit & Re-Engineering ",
    sections: [
      {
        badge: "Ideal When",        
      },
      {
        text: "Legacy pipelines are slow or breaking.",
      },
      {
        badge: "Outcome",
        text: "Modernized ETL, schema drift resolved.",
      },
    ],
  },
];