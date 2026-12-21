
import * as Icons1 from "./icons";
import * as Icons from "../components/icons";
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
export const challengesData = [
    {
        title: "Disconnected Legacy Systems",
        vector: "/images/vector.png",
        items: [
            {
                heading: "What It Means for You",
                text: "Data silos slow decision-making and drive up IT spending.",
            },
            {
                heading: "How We Solve It",
                text: "End-to-end modernization that unifies production, quality, and supply-chain data without halting plant operations.",
            },
        ],
    },
    {
        title: "Low Automation & Efficiency",
        vector: "/images/vector.png",
        items: [
            {
                heading: "What It Means for You",
                text: "Manual workflows cap throughput and introduce errors.",
            },
            {
                heading: "How We Solve It",
                text: "Custom automation software and robotics integration that boost Overall Equipment Effectiveness (OEE).",
            },
        ],
    },
    {
        title: "Security & Compliance Gaps",
        vector: "/images/vector.png",
        items: [
            {
                heading: "What It Means for You",
                text: "Cyber threats and audits put IP and reputation at risk.",
            },
            {
                heading: "How We Solve It",
                text: "Zero-trust architecture, role-based access, and audit-ready encryption aligned to ISO 27001 & NIST CSF.",
            },
        ],
    },
];


export const chipsData = [
    {
        title: "Finance & Banking",
        description:
            "Automate compliance checks, KYC, loan origination, and exception handling. ",
    },
    {
        title: "Healthcare",
        description:
            "Digitize patient onboarding, claims processing, and regulatory compliance",

    },
    {
        title: "Manufacturing ",
        description:
            "Enhance production workflows, quality assurance, and supply chain visibility. ",
    },

    {
        title: "Retail & eCommerce  ",
        description:
            "Transform inventory management, order fulfillment, and omnichannel operations.  ",
    },

    {
        title: "Logistics & Supply Chain",
        description:
            "Orchestrate carrier assignments, shipment tracking, and customs documentation.",
    },
    {
        title: "Government & Public Services",
        description:
            "Automate licensing, permitting, and citizen engagement processes.",
    },
    {
        title: "Small Businesses",
        description:
            "Empower growing companies to optimize processes and compete at scale.",
    },
];
export const provedChipsData = [
    {
        title: "AI & Data Intelligence",
        description: [
            {
                liHeading: "Demand Forecasting:",
                point: "Machine-learning models that cut stock-outs by up to 40 percent."
            },
            {
                liHeading: "Vision-Based Quality Inspection:",
                point: "Custom AI for defect detection that improves first-pass yield."
            },
            {
                liHeading: "Real-Time Production Analytics:",
                point: "Edge-to-cloud pipelines that surface OEE, takt time, and scrap in seconds."
            },
        ]
    },
    {
        title: "IoT & Smart Factory Enablement",
        description: [
            {
                liHeading: "Sensor-Based Tracking:",
                point: "BLE, LoRaWAN, and 5G devices monitor WIP, tools, and ambient conditions."
            },
            {
                liHeading: "Edge Computing Gateways:",
                point: "Sub-10 ms response for safety-critical controls and remote plants."
            },
            {
                liHeading: "Connected Factory Systems:",
                point: "Unified OEE dashboards, energy-usage charts, and digital twin sandboxes."
            },
        ]
    },
    {
        title: "Automation & Workflow Optimization",
        description: [
            {
                liHeading: "Intelligent Scheduling:",
                point: "AI-assisted APS that balances line capacity, labor, and material constraints."
            },
            {
                liHeading: "Digital Compliance Workflows:",
                point: "Paperless inspections with e-signatures and traceability trails."
            },
            {
                liHeading: "Rule-Based Floor Automation:",
                point: "PLC integrations that trigger alerts, re-routes, and shutdowns autonomously."
            },
        ]
    },
    {
        title: "Manufacturing Cybersecurity",
        description: [
            {
                liHeading: "Secure Device Provisioning:",
                point: "PKI-backed identities for every sensor and PLC."
            },
            {
                liHeading: "Real-Time Anomaly Detection:",
                point: "ML models spot malicious traffic or rogue firmware in milliseconds."
            },
            {
                liHeading: "Governance & RBAC:",
                point: "Fine-grained controls map to ISA/IEC 62443 zones & conduits."
            },
        ],
    },
];
export const caseStudiesData = [
    {
        title: "Production Monitoring System",
        points: [
            {
                liHeading: "What We Delivered:",
                point: "Cloud dashboards & mobile apps",
            },
            {
                liHeading: "Tangible Impact:",
                point: "25% less unplanned downtime in 6 months",
            },
        ],
    },
    {
        title: "Quality Assurance Automation",
        points: [
            {
                liHeading: "What We Delivered:",
                point: "AI vision system on 200k+ defect images",
            },
            {
                liHeading: "Tangible Impact:",
                point: "30% higher product accuracy, near-real-time root-cause analysis",
            },
        ],
    },
    {
        title: "Smart Factory Integration",
        points: [
            {
                liHeading: "What We Delivered:",
                point: "Digital twin & AI-driven alerts",
            },
            {
                liHeading: "Tangible Impact:",
                point: "Live floor visibility, faster decisions",
            },
        ],
    },
];
export const stepsData = [
    {
        icon: Icons.Bmp11,
        title: "Discovery & Assessment  ",
        description: "Evaluate your current processes and define objectives. ",
    },
    {
        icon: Icons.Bmp12,
        title: "Process Mapping & Analysis",
        description:
            "Visualize workflows, identify inefficiencies, and set optimization targets. ",
    },
    {
        icon: Icons.Bmp13,
        title: "BPM Solution Design ",
        description:
            "Architect tailored automation solutions leveraging intelligent BPM tools. ",
    },
    {
        icon: Icons.Bmp14,
        title: "Development & Implementation  ",
        description: "Build and integrate software with seamless change management.  ",
    },
    {
        icon: Icons.Bmp15,
        title: "Testing & Optimization  ",
        description:
            "Validate performance, ensure compliance, and refine workflows for impact. ",
    },
    {
        icon: Icons.Bmp16,
        title: "Ongoing Support  ",
        description:
            "Continuous monitoring, optimization, and user training to sustain value. ",
    },
];
export const keyHighlight = [
    {
        title: "Agile delivery",
        icon: Icons1.KeyBmp1,

    },
    {
        title: "Transparent reporting ",
        icon: Icons1.KeyBmp2,

    },
    {
        title: "Flexibility for custom solutions",
        icon: Icons1.KeyBmp3,

    },

];

export const features = [
    {
        id: "1",

        iconName: "Bpm1",
        title: "Cost Savings",
        description:
            "Reduce manual work and errors, lowering operational expenses.   ",
    },
    {
        id: "2",
        iconName: "Bpm2",
        title: "Improved Compliance",
        description:
            "Built-in controls and audit trails ensure you meet regulatory standards",
    },
    {
        id: "3",
        iconName: "Bpm3",
        title: "Faster Processess",
        description:
            "Speed up approvals and business tasks with automated workflows. ",
    },
    {
        id: "4",
        iconName: "Bpm4",
        title: "Data-Driven Decisions",
        description:
            "Real-time analytics help uncover inefficiencies and optimize every process. ",
    },



];
export const needsData = [
    {
        heading: "Onshore, Offshore, or Hybrid Teams",
        sections: [
            {
                badge: "",
                text: "Scale fast while meeting regional compliance and language needs.",
            },

        ],
    },

    {
        heading: "Domain-Specific Engineers",
        sections: [
            {
                badge: "",
                text: "MES specialists, OT-safe DevOps, data scientists, and AI/ML architects.",
            },

        ],
    },

    {
        heading: "Co-Innovation Labs",
        sections: [
            {
                badge: "",
                text: "Joint R&D sprints to validate proof-of-concepts before plant-wide rollout.",
            },

        ],
    },

    {
        heading: "Agile Delivery Aligned to Production Cycles",
        sections: [
            {
                badge: "",
                text: " Iterations scheduled around shutdown windows to minimize disruption.",
            },

        ],
    },

];
export const offerings = [
    {
        id: "134334",
        iconName: "Bmp6",
        title: "BPM Software Development",
        description:
            "Engineer solutions that enable unified process management, integrate robust analytics, and deliver seamless scalability, helping your business keep pace with evolving requirements and market demands. ",
    },

    {
        id: "13s634",
        iconName: "Bmp7",
        title: "Process Automation Consulting   ",
        description:
            "Count on our strategic guidance to re-engineer business processes so they align seamlessly with your overall digital transformation vision and deliver maximum value. ",
    },
    {
        id: "13sws634",
        iconName: "Bmp8",
        title: "Business Workflow Optimization",
        description:
            "Transform existing operations and unlock higher performance with data-driven workflow optimization that includes identifying bottlenecks, eliminating redundancies, and streamlining operations. ",
    },
    {
        id: "13swsss634",
        iconName: "Bmp9",
        title: "BPM and RPA Integration Services   ",
        description:
            "Elevate process efficiency by uniting BPM with Robotic Process Automation (RPA), which enables intelligent bots to manage manual tasks alongside optimized BPM workflows, allowing end-to-end automation for true enterprise agility. ",
    },

];

export const faqs = [
    {
        question: "What is the best software solution for manufacturing operations? ",
        answer:
            "There’s no one-size-fits-all. The “best” stack blends a modern MES/MOM layer, integrations with ERP (SAP/Oracle/Microsoft), and domain-specific apps (quality, maintenance, scheduling) tailored to your processes. We design custom software for the manufacturing industry that fits your plants, data model, and compliance needs rather than forcing your operations to fit a tool.  ",
    },
    {
        question: "How can custom ERP help mid-size manufacturers?  ",
        answer:
            "A custom ERP & development for manufacturers aligns modules (procurement, inventory, BOM, production planning, QA, finance) with your exact workflows and legacy realities. The result: fewer workarounds, better traceability, faster close cycles, and cleaner data for forecasting and OEE improvements. ",
    },
    {
        question: "What’s the benefit of a digital twin in manufacturing? ",
        answer:
            "A digital twin mirrors your line, cell, or plant with live data to simulate changes safely, layout tweaks, scheduling rules, parameter shifts, before you touch the shop floor. Benefits include faster commissioning, fewer defects, energy optimization, and better training for operators.",
    },
    {
        question: "Can AI improve supply chain in manufacturing? ",
        answer:
            "Yes. We apply AI in manufacturing software for demand sensing, supplier risk scoring, lead-time prediction, and NLP for supplier communication (ticket triaging, auto-responses). This tightens MRP accuracy, reduces stock-outs, and improves on-time delivery.  ",
    },
    {
        question: "Do you integrate with PLCs, SCADA, MES, and popular ERPs? ",
        answer:
            "Absolutely. We work across manufacturing IT solutions like PLCs/SCADA (Siemens/Rockwell), OPC UA/MQTT for OT data, MES/MOM suites, and ERPs like SAP, Oracle, and Microsoft. Our connectors and data pipelines ensure bi-directional flow with audit trails. ",
    },

];
export const testimonialsData = [
  {
    id: 1,
    image: "/images/industryUser1-new.png",
    quote: "Seasia’s custom ERP system unlocked predictive maintenance and real-time dashboards across seven global plants, transforming us from reactive to proactive.",
    author: "Digital Transformation Lead, Top 10 Automotive Supplier",
    company: "Horizon Bank Ltd.",
  },
  {
    id: 3,
    image: "/images/industryUser2-new.png",
    quote: "Their digital twin in manufacturing capability let us simulate and optimize an entire line before the first bolt was tightened, saving months of commissioning time.",
    author: "VP Operations, Green-Energy Components Manufacturer",
    company: "",
  },
];