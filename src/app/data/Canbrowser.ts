import { title } from "process";
import * as LegalIcons from "../enterprise-data-sync-development/ateliersIcons";
export const caseStudiesData = [
  {
    icon: LegalIcons.Legal1, // Placeholder icon - consider updating to a Server/Database icon
    title: "",
    points: [
      "Representing a vast and highly customizable product range, from simple chairs to intricate cabinetry. ",
    ],
  },
  {
    icon: LegalIcons.Legal2, // Placeholder icon - consider updating to a Document/Manual icon
    title: "",
    points: [
      "Enabling clients to customize materials, finishes, upholstery, and dimensions through an intuitive digital experience. ",
    ],
  },
  {
    icon: LegalIcons.Legal3, // Placeholder icon - consider updating to a Settings/Policy icon
    title: "",
    points: [
      "Showcasing craftsmanship through high-end imagery, elegant UI, and luxury-driven visual identity. ",
    ],
  },
  {
    icon: LegalIcons.Legal4, // Placeholder icon - consider updating to a CRM/Growth icon
    title: "",
    points: [
      "Creating a portfolio hub for completed bespoke projects across multiple industries.",
    ],
  },
  {
    icon: LegalIcons.Support, // Placeholder icon - consider updating to a Settings/Policy icon
    title: "",
    points: [
      "Supporting trade-client workflows, including privileged access, pricing tiers, and project-specific inquiries",
    ],
  },
  {
    icon: LegalIcons.Integrating, // Placeholder icon - consider updating to a CRM/Growth icon
    title: "",
    points: [
      "Integrating a CRM system to streamline custom orders, product status updates, and internal workflows.",
    ],
  },
  {
    icon: LegalIcons.Ensuring, // Placeholder icon - consider updating to a CRM/Growth icon
    title: "",
    points: [
      "Ensuring seamless performance across mobile and desktop for a global clientele",
    ],
  },
];

export const chipsData = [
  {
    title: "Product Price Sync (via Jeeves APIs)",
    description: "",
     list: [
      "Implemented robust API integration to fetch and update both web price and list price",
      "Optimized mapping and transformation logic for large-scale product datasets ",
      "Ensured pricing accuracy with improved validation and cross-check mechanisms",
    ]
  },
  {
    title: "Resource Sync (via Kvaser APIs) ",
    list: [
      "Streamlined syncing of products, resources, versions, files, and multi-language descriptions",
      "Improved handling of file data, version histories, relations, and detailed metadata",
      "Ensured smooth compatibility across multiple resource types",
    ],
    desc: "",
    description: "",
  },
  {
    title: "Backend Enhancements Across Modules",
     list: [
      "Added batching to process large data volumes efficiently",
      "Implemented multi-level retry logic to prevent failures in long-running sync jobs",
      "Strengthened exception handling and audit logs for 3-4 hour operations",
      "Enhanced data mapping rules to reduce mismatches significantly",
      "Delivered Admin UI enhancements for better visibility and manual sync triggers",
    ],
    desc: "",
    description: "",
  },
];

export const healthcareData = {
  imageSrc: "/images/canbrowserBullet.png",
  title1: "Results & Achievements ", // Retaining the original title structure
  para: "Seasia’s engineering improvements delivered measurable business and operational impact: ",
  item: "",
  
  points: [
    {
      text: "Highly stable 3-4 hour sync processes with reduced failure rates",
      heading: "",
    },
    {
      text: "Accurate and consistent product pricing across systems",
      heading: "",
    },
    {
      text: "Significant reduction in data mismatches reported by end users",
      heading: "",
    },
    {
      text: "Efficient processing of large datasets with improved performance",
      heading: "",
    },
    {
      text: "Reliable syncing of multi-language descriptions and resource histories",
      heading: "",
    },
    {
      text: "Admin teams gained greater control through enhanced UI and monitoring",
      heading: "",
    },
     {
      text: "Overall improvement in system reliability, maintainability, and scalability",
      heading: "",
    },
  ],
};
