import * as teachercoolicons from "../custom-jdbc-driver-development/simba";
export const caseStudiesData = [
    {
        icon: teachercoolicons.Legal1, // Placeholder icon - consider updating to a Server/Database icon
        title: "",
        points: ["APIs return JSON, not relational tables, making it impossible for BI tools to interpret data directly. "],
    },
    {
        icon: teachercoolicons.Legal2, // Placeholder icon - consider updating to a Document/Manual icon
        title: "",
        points: ["Mapping complex & nested JSON structures into schema → tables → columns required custom logic.  "],
    },
    {
        icon: teachercoolicons.Legal3, // Placeholder icon - consider updating to a Settings/Policy icon
        title: "",
        points: ["Performance bottlenecks emerged due to large API payloads and inefficient full-response loading.  "],
    },
    {
        icon: teachercoolicons.Legal4, // Placeholder icon - consider updating to a CRM/Growth icon
        title: "",
        points: ["Lack of query pushdown led to excessive data transfer and slow analytics workflows. "],
    },
];
export const chipsData = [
    {
        title: "Unified LMS & Centralized Marketplace",
        description: "A single platform that enables: ",
        lists: [
            "Students to browse courses, bundles, notes, and books",
            "Educators to upload/manage content, set pricing, and track revenue",
            "Admins to manage operations, commissions, payouts, content lifecycle, and analytics",
        ],
    },
    {
        title: "User-Specific Dashboards",
        lists: [
            "Student Dashboard: Learning progress, enrolled modules, certificates, upcoming sessions",
            "Educator Dashboard: Earnings, course performance, content management, student insights",
            "Admin Dashboard: End-to-end control of users, courses, financial settings, approvals, and reports",
        ],
    },
    {
        title: "Integrated Payment Gateway & Wallet System",
        lists: [
            "Automated commission calculations",
            "Secure transactions with Razorpay/Stripe",
            "Detailed invoices, transaction summaries, and educator withdrawals",
        ],
    },
    {
        title: "Real-Time Communication & Engagement",
        lists: [
            "Live tutor-student chat",
            "Course-level notifications",
            "Announcements and query support",
        ],
    },
    {
        title: "Modular, Scalable LMS Architecture",
        lists: [
            "Microservices + micro-frontend approach",
            "Independent content modules",
            "Dedicated video processing service",
            "CDN-based streaming for seamless performance",
        ],
    },
    {
        title: "Improved UI/UX & Branding",
        lists: [
            "Modern UI components for enhanced usability",
            "Streamlined user journeys for smoother navigation",
            "Stronger visual identity with consistent branding",
        ],
    },
    {
        title: "Enriched Learning Experience",
        lists: [
            "MCQs and assessments",
            "Certificates of completion",
            "Real datasets for practice",
            "Projects and submission workflows",
        ],
    },
];

export const healthcareData = {
    imageSrc: "/images/simbasec-new.jpg",
    title1: "Results & Achievements ", // Retaining the original title structure

    points: [
        {
           text:"Enabled BI tools to query API data as if it were a normal SQL database.  ",
            heading: "",
        },
        {
           text:"Reduced data retrieval times significantly with intelligent, on-demand loading.  ",
            heading: "",
        },
        {
           text:"Improved BI performance and scalability even with large and nested JSON structures.  ",
            heading: "",
        },
        {
           text:"Delivered a stable, low-memory driver ideal for enterprise workloads.  ",
            heading: "",
        },
         {
           text:"Unlocked real-time analytics on API-driven data sources. ",
            heading: "",
        },
        {
            text:"Empowered seamless Tableau connectivity without requiring any backend database restructuring. ",
             heading: "",
         },
    ]
};
