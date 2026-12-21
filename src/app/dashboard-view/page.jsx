"use client"
import { motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";

/**
 * Renders a stylized section header with a title and an action button.
 * It's designed to be fully responsive using flexbox and standard Tailwind utilities.
 *
 * @param {string} title - The main title text (e.g., "Services").
 * @param {string} buttonText - The text displayed on the action button (e.g., "View More").
 * @returns {JSX.Element} The SectionHeader component.
 */
const SectionHeader = ({ title = "Section Title", buttonText = "Action Button" }) => {
  // Simple Arrow SVG component (using lucide-react equivalent since we can't import it)
  const ArrowRightIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0 8C0 9.58225 0.469192 11.129 1.34824 12.4446C2.22729 13.7602 3.47672 14.7855 4.93853 15.391C6.40034 15.9965 8.00887 16.155 9.56072 15.8463C11.1126 15.5376 12.538 14.7757 13.6569 13.6569C14.7757 12.538 15.5376 11.1126 15.8463 9.56072C16.155 8.00887 15.9965 6.40034 15.391 4.93853C14.7855 3.47672 13.7602 2.22729 12.4446 1.34824C11.129 0.469192 9.58225 0 8 0C5.87897 0.00229405 3.84547 0.845885 2.34568 2.34568C0.845885 3.84547 0.00229405 5.87897 0 8ZM9.69 4.19533L12.0807 6.586C12.2664 6.77172 12.4138 6.99221 12.5143 7.23489C12.6148 7.47756 12.6666 7.73766 12.6666 8.00033C12.6666 8.263 12.6148 8.5231 12.5143 8.76578C12.4138 9.00845 12.2664 9.22894 12.0807 9.41467L9.69 11.8047L9.67333 11.8207C9.61096 11.8842 9.53649 11.9346 9.45431 11.9689C9.37214 12.0032 9.28393 12.0207 9.19489 12.0203C9.10585 12.02 9.01778 12.0018 8.93588 11.9668C8.85399 11.9319 8.77992 11.8809 8.71806 11.8168C8.6562 11.7528 8.6078 11.677 8.57571 11.5939C8.54361 11.5109 8.52849 11.4222 8.53121 11.3332C8.53394 11.2442 8.55447 11.1567 8.59159 11.0757C8.62871 10.9948 8.68166 10.9221 8.74733 10.862L10.9427 8.66667L4 8.67133C3.82319 8.67133 3.65362 8.60109 3.52859 8.47607C3.40357 8.35105 3.33333 8.18148 3.33333 8.00467C3.33333 7.82785 3.40357 7.65829 3.52859 7.53326C3.65362 7.40824 3.82319 7.338 4 7.338L10.942 7.33333L8.74733 5.138C8.68366 5.0765 8.63287 5.00294 8.59793 4.9216C8.56299 4.84027 8.5446 4.75279 8.54383 4.66427C8.54306 4.57575 8.55993 4.48796 8.59345 4.40603C8.62697 4.3241 8.67647 4.24966 8.73907 4.18707C8.80166 4.12447 8.8761 4.07497 8.95803 4.04145C9.03996 4.00793 9.12775 3.99106 9.21627 3.99183C9.30479 3.9926 9.39227 4.01099 9.4736 4.04593C9.55494 4.08087 9.6285 4.13166 9.69 4.19533Z" fill="#337BFF" />
    </svg>
  );

  return (
    <div className="flex justify-between items-center w-full mx-auto mb-3">
      {/* Title and Underline Accent */}
      <div className="flex items-center space-x-2">
        <div className="text-xl font-semibold leading-none">
          {title}
        </div>
        {/* The small blue underline/accent */}
        <div className="h-1 bg-[#4284F4] w-12 rounded-[4px]"></div>
      </div>

      {/* Button */}
      <button
        className="
          flex items-center cursor-pointer justify-center
          px-4 py-1.5
          text-xs font-medium
          bg-white
          border border-black rounded-full
          shadow-md hover:shadow-lg
          transition-all duration-200 ease-in-out
          active:scale-[0.98]
          gap-1.5
          whitespace-nowrap
        "
      >
        {buttonText}
        <ArrowRightIcon />
      </button>
    </div>
  );
};

// --- Icon Definitions (Lucide-inspired SVGs) ---
const BriefcaseIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    <rect width="20" height="14" x="2" y="6" rx="2" />
  </svg>
);
const SettingsIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 0-.74 2.8l.17.48a2 2 0 0 1-.41 2.16l-.41.41a2 2 0 0 0 0 2.82l-.41-.41a2 2 0 0 1-.41 2.16l.17.48a2 2 0 0 0 .74 2.8l.43.25a2 2 0 0 1 1 1.73v.18a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 0 .74-2.8l-.17-.48a2 2 0 0 1 .41-2.16l.41-.41a2 2 0 0 0 0-2.82l-.41-.41a2 2 0 0 1-.41-2.16l.17-.48a2 2 0 0 0-.74-2.8l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);
const BrainIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2a2 2 0 0 0-2 2v2H6a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2v4a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-4h2a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-4V4a2 2 0 0 0-2-2z" />
    <path d="M12 2v6" />
    <path d="M8 8v8" />
    <path d="M16 8v8" />
  </svg>
);
const BarChartIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="20" x2="12" y2="10" />
    <line x1="18" y1="20" x2="18" y2="4" />
    <line x1="6" y1="20" x2="6" y2="16" />
    <line x1="3" y1="20" x2="21" y2="20" />
  </svg>
);

// Technology Icons
const RobotIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="10" rx="2" />
    <circle cx="12" cy="16" r="1" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    <path d="M9 7V5a3 3 0 0 1 6 0v2" />
  </svg>
);

const InfinityIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 12c-2-2.67-4-4-6-4a4 4 0 1 0 0 8c2 0 4-1.33 6-4Zm0 0c2 2.67 4 4 6 4a4 4 0 0 0 0-8c-2 0-4 1.33-6 4Z" />
  </svg>
);

const OpenCubeIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
    <line x1="12" y1="22.08" x2="12" y2="12" />
  </svg>
);

const CloudArrowUpIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 16v6" />
    <path d="M17 11l-5-5-5 5" />
    <path d="M4 14.86A7 7 0 0 1 8 4h4a7 7 0 0 1 7 7v1a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-1.14Z" />
  </svg>
);

const VRIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    <circle cx="12" cy="12" r="4" />
    <path d="M12 8v8" />
    <path d="M8 12h8" />
  </svg>
);

const GridIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" />
    <rect x="14" y="3" width="7" height="7" />
    <rect x="14" y="14" width="7" height="7" />
    <rect x="3" y="14" width="7" height="7" />
  </svg>
);

const CodeTagIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>
);

const GlobeIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

const CloudLightningIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 16.9A5 5 0 0 0 18 7h-1.26a8 8 0 1 0-11.62 9" />
    <polyline points="13 11 9 17 15 17 11 23" />
  </svg>
);

const DatabaseIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="12" cy="5" rx="9" ry="3" />
    <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
    <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
  </svg>
);

// Centre of Excellence Icons
const QATestingIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3" />
    <path d="M12 1v6m0 6v6" />
    <path d="M21 12h-6m-6 0H3" />
    <path d="M12 2a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h0a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z" />
  </svg>
);

const CloudComputingIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
    <path d="M12 12v6" />
    <path d="M9 15l3-3 3 3" />
  </svg>
);

const SolutionArchIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" />
    <rect x="14" y="3" width="7" height="7" />
    <rect x="14" y="14" width="7" height="7" />
    <rect x="3" y="14" width="7" height="7" />
    <circle cx="6.5" cy="6.5" r=".5" />
    <circle cx="17.5" cy="6.5" r=".5" />
    <circle cx="17.5" cy="17.5" r=".5" />
    <circle cx="6.5" cy="17.5" r=".5" />
  </svg>
);

const AIIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
    <line x1="12" y1="22.08" x2="12" y2="12" />
  </svg>
);

const SecurityTestingIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    <circle cx="12" cy="12" r="4" />
    <path d="M12 8v8" />
    <path d="M8 12h8" />
  </svg>
);

const DataAnalyticsIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
);

const DigitalTransformationIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3" />
    <path d="M12 1v6m0 6v6" />
    <path d="M21 12h-6m-6 0H3" />
    <path d="M12 2a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h0a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z" />
    <path d="M8 8l-2-2 2-2" />
    <path d="M16 8l2-2-2-2" />
  </svg>
);

const UIUXIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0-6 0z" />
    <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 0 1-2.827 0l-4.244-4.243a8 8 0 1 1 11.314 0z" />
    <path d="M15 11a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" />
  </svg>
);

// Map icon names to their corresponding components
const ICON_MAP = {
  briefcase: BriefcaseIcon,
  settings: SettingsIcon,
  brain: BrainIcon,
  'bar-chart': BarChartIcon,
};

// Technology Icon Map
const TECH_ICON_MAP = {
  'ai-consulting': RobotIcon,
  'devops': InfinityIcon,
  'open-source': OpenCubeIcon,
  'cloud-migration': CloudArrowUpIcon,
  'metaverse': VRIcon,
  'generative-ai': GridIcon,
  'headless-cms': CodeTagIcon,
  'microservices': GlobeIcon,
  'cloud-computing': CloudLightningIcon,
  'js-framework': DatabaseIcon,
};

// --- Data for the Service List ---
const servicesData = [
  { id: 1, title: 'Mobile Development', icon: 'briefcase' },
  { id: 2, title: 'Software Development', icon: 'settings' },
  { id: 3, title: 'AI-Powered Testing Solutions', icon: 'brain' },
  { id: 4, title: 'API Development', icon: 'bar-chart' },
];

// --- Technologies Data ---
const technologiesData = [
  // Column 1 (Left)
  { id: 1, title: 'Artificial Intelligence Consulting', icon: 'ai-consulting', column: 1 },
  { id: 2, title: 'DevOps', icon: 'devops', column: 1 },
  { id: 3, title: 'Open Source Tech', icon: 'open-source', column: 1 },
  { id: 4, title: 'Cloud Migration', icon: 'cloud-migration', column: 1 },
  { id: 5, title: 'Metaverse', icon: 'metaverse', column: 1 },
  // Column 2 (Right)
  { id: 6, title: 'Generative AI', icon: 'generative-ai', column: 2 },
  { id: 7, title: 'Headless CMS', icon: 'headless-cms', column: 2 },
  { id: 8, title: 'Microservices', icon: 'microservices', column: 2 },
  { id: 9, title: 'Cloud Computing', icon: 'cloud-computing', column: 2 },
  { id: 10, title: 'JS framework', icon: 'js-framework', column: 2 },
];

// --- Major Projects Data ---
const majorProjectsData = [
  { id: 1, name: 'Disaster ERP', description: 'Disaster Management Software' },
  { id: 2, name: 'Enterprise Tiger', description: 'Enterprise Workflow System' },
  { id: 3, name: 'Quickard HMS', description: 'Health Benefits System' },
  { id: 4, name: 'Gas Mapping', description: 'Gis Mapping Software' },
  { id: 5, name: 'DMV', description: 'Vehicle Management Software' },
  { id: 6, name: 'Harley', description: 'Bike Riding App' },
  { id: 7, name: 'HAWA', description: 'Election Management Software' },
  { id: 8, name: 'Apexlink', description: 'Real-Estate Management Platform' },
];

// --- About Us Data ---
const aboutUsData = [
  { id: 1, title: 'Portfolio' },
  { id: 2, title: 'Testimonials' },
  { id: 3, title: 'Contact' },
  { id: 4, title: 'Careers' },
  { id: 5, title: 'Privacy Policy' },
  { id: 6, title: 'Partnership Page' },
];

// --- Industries Data ---
const industriesData = [
  { id: 1, name: 'BFSI', column: 1 },
  { id: 2, name: 'Healthcare', column: 1 },
  { id: 3, name: 'Real Estate', column: 1 },
  { id: 4, name: 'EdTech', column: 1 },
  { id: 5, name: 'Telecom', column: 1 },
  { id: 6, name: 'Retail & Ecommerce', column: 2 },
  { id: 7, name: 'Travel & Hospitality', column: 2 },
  { id: 8, name: 'EV / Logistics', column: 2 },
  { id: 9, name: 'FinTech', column: 2 },
];

// --- Products & COE Accelerators Data ---
const productsData = [
  { id: 1, name: 'AI-Inspect X', column: 1 },
  { id: 2, name: 'SAM', column: 1 },
  { id: 3, name: 'Inventory Management', column: 1 },
  { id: 4, name: 'Engagement Model', column: 1 },
  { id: 5, name: 'IntelliExtract', column: 2 },
  { id: 6, name: 'RealERP', column: 2 },
  { id: 7, name: 'LeadsPortal', column: 2 },
  { id: 8, name: 'Skill Metrix', column: 2 },
];

// --- Centre of Excellence Data ---
const coeConnections = [
  { id: 1, title: 'QA Engg/AI powered Testing', icon: QATestingIcon, angle: -135 },
  { id: 2, title: 'Cloud Computing', icon: CloudComputingIcon, angle: -90 },
  { id: 3, title: 'Solution Architecture', icon: SolutionArchIcon, angle: -45 },
  { id: 4, title: 'UI/UX', icon: UIUXIcon, angle: 0 },
  { id: 5, title: 'Artificial Intelligence', icon: AIIcon, angle: 45 },
  { id: 6, title: 'Digital Transformation', icon: DigitalTransformationIcon, angle: 135 },
  { id: 7, title: 'Data Analytics & BI', icon: DataAnalyticsIcon, angle: 180 },
  { id: 8, title: 'Software Security Testing', icon: SecurityTestingIcon, angle: -180 },
];

/**
 * Renders a single service item card (Resized for dashboard box).
 */
const ServiceItem = ({ service }) => {
  const IconComponent = ICON_MAP[service.icon] || BriefcaseIcon;

  return (
    <div className="
      flex items-center
      px-3 py-2.5
      bg-white
      border border-gray-200
      rounded
      shadow-sm
      hover:shadow-md hover:border-blue-400
      transition duration-300 ease-in-out
      cursor-pointer
      w-full
    "
    >

      {/* Blue Circular Icon with White Symbol */}
      <div className="
        flex-shrink-0
        w-9 h-9
        bg-[#4284F4] rounded-full
        flex items-center justify-center
        mr-3
      ">
        <IconComponent className="w-5 h-5 text-white" />
      </div>

      {/* Title */}
      <span className="text-sm font-medium text-gray-800 truncate">
        {service.title}
      </span>
    </div>
  );
};

/**
 * Renders a single About Us item with blue briefcase icon.
 */
const AboutUsItem = ({ item }) => {
  return (
    <div className="
      flex items-center
      px-3 py-2.5
      bg-white
      border border-gray-200
      rounded
      shadow-sm
      hover:shadow-md hover:border-blue-400
      transition duration-300 ease-in-out
      cursor-pointer
      w-full
    "
    >
      {/* Blue Circular Icon with Briefcase */}
      <div className="
        flex-shrink-0
        w-8 h-8
        bg-[#4284F4] rounded-full
        flex items-center justify-center
        mr-3
      ">
        <BriefcaseIcon className="w-4 h-4 text-white" />
      </div>

      {/* Title */}
      <span className="text-sm font-medium text-gray-800 truncate">
        {item.title}
      </span>
    </div>
  );
};

/**
 * Renders a single industry item with blue arrow icon.
 */
const IndustryItem = ({ industry }) => {
  // Blue Arrow Icon SVG
  const ArrowIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
      <path d="M0 8C0 9.58225 0.469192 11.129 1.34824 12.4446C2.22729 13.7602 3.47672 14.7855 4.93853 15.391C6.40034 15.9965 8.00887 16.155 9.56072 15.8463C11.1126 15.5376 12.538 14.7757 13.6569 13.6569C14.7757 12.538 15.5376 11.1126 15.8463 9.56072C16.155 8.00887 15.9965 6.40034 15.391 4.93853C14.7855 3.47672 13.7602 2.22729 12.4446 1.34824C11.129 0.469192 9.58225 0 8 0C5.87897 0.00229405 3.84547 0.845885 2.34568 2.34568C0.845885 3.84547 0.00229405 5.87897 0 8ZM9.69 4.19533L12.0807 6.586C12.2664 6.77172 12.4138 6.99221 12.5143 7.23489C12.6148 7.47756 12.6666 7.73766 12.6666 8.00033C12.6666 8.263 12.6148 8.5231 12.5143 8.76578C12.4138 9.00845 12.2664 9.22894 12.0807 9.41467L9.69 11.8047L9.67333 11.8207C9.61096 11.8842 9.53649 11.9346 9.45431 11.9689C9.37214 12.0032 9.28393 12.0207 9.19489 12.0203C9.10585 12.02 9.01778 12.0018 8.93588 11.9668C8.85399 11.9319 8.77992 11.8809 8.71806 11.8168C8.6562 11.7528 8.6078 11.677 8.57571 11.5939C8.54361 11.5109 8.52849 11.4222 8.53121 11.3332C8.53394 11.2442 8.55447 11.1567 8.59159 11.0757C8.62871 10.9948 8.68166 10.9221 8.74733 10.862L10.9427 8.66667L4 8.67133C3.82319 8.67133 3.65362 8.60109 3.52859 8.47607C3.40357 8.35105 3.33333 8.18148 3.33333 8.00467C3.33333 7.82785 3.40357 7.65829 3.52859 7.53326C3.65362 7.40824 3.82319 7.338 4 7.338L10.942 7.33333L8.74733 5.138C8.68366 5.0765 8.63287 5.00294 8.59793 4.9216C8.56299 4.84027 8.5446 4.75279 8.54383 4.66427C8.54306 4.57575 8.55993 4.48796 8.59345 4.40603C8.62697 4.3241 8.67647 4.24966 8.73907 4.18707C8.80166 4.12447 8.8761 4.07497 8.95803 4.04145C9.03996 4.00793 9.12775 3.99106 9.21627 3.99183C9.30479 3.9926 9.39227 4.01099 9.4736 4.04593C9.55494 4.08087 9.6285 4.13166 9.69 4.19533Z" fill="#337BFF" />
    </svg>
  );

  return (
    <div className="
      flex items-center
      gap-2
      text-sm text-gray-800
      hover:text-blue-600
      transition-colors
      cursor-pointer
      w-full
    "
    >
      <ArrowIcon />
      <span className="font-medium truncate">{industry.name}</span>
    </div>
  );
};

/**
 * Renders a single product/accelerator item with blue arrow icon.
 */
const ProductItem = ({ product }) => {
  // Blue Arrow Icon SVG
  const ArrowIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
      <path d="M0 8C0 9.58225 0.469192 11.129 1.34824 12.4446C2.22729 13.7602 3.47672 14.7855 4.93853 15.391C6.40034 15.9965 8.00887 16.155 9.56072 15.8463C11.1126 15.5376 12.538 14.7757 13.6569 13.6569C14.7757 12.538 15.5376 11.1126 15.8463 9.56072C16.155 8.00887 15.9965 6.40034 15.391 4.93853C14.7855 3.47672 13.7602 2.22729 12.4446 1.34824C11.129 0.469192 9.58225 0 8 0C5.87897 0.00229405 3.84547 0.845885 2.34568 2.34568C0.845885 3.84547 0.00229405 5.87897 0 8ZM9.69 4.19533L12.0807 6.586C12.2664 6.77172 12.4138 6.99221 12.5143 7.23489C12.6148 7.47756 12.6666 7.73766 12.6666 8.00033C12.6666 8.263 12.6148 8.5231 12.5143 8.76578C12.4138 9.00845 12.2664 9.22894 12.0807 9.41467L9.69 11.8047L9.67333 11.8207C9.61096 11.8842 9.53649 11.9346 9.45431 11.9689C9.37214 12.0032 9.28393 12.0207 9.19489 12.0203C9.10585 12.02 9.01778 12.0018 8.93588 11.9668C8.85399 11.9319 8.77992 11.8809 8.71806 11.8168C8.6562 11.7528 8.6078 11.677 8.57571 11.5939C8.54361 11.5109 8.52849 11.4222 8.53121 11.3332C8.53394 11.2442 8.55447 11.1567 8.59159 11.0757C8.62871 10.9948 8.68166 10.9221 8.74733 10.862L10.9427 8.66667L4 8.67133C3.82319 8.67133 3.65362 8.60109 3.52859 8.47607C3.40357 8.35105 3.33333 8.18148 3.33333 8.00467C3.33333 7.82785 3.40357 7.65829 3.52859 7.53326C3.65362 7.40824 3.82319 7.338 4 7.338L10.942 7.33333L8.74733 5.138C8.68366 5.0765 8.63287 5.00294 8.59793 4.9216C8.56299 4.84027 8.5446 4.75279 8.54383 4.66427C8.54306 4.57575 8.55993 4.48796 8.59345 4.40603C8.62697 4.3241 8.67647 4.24966 8.73907 4.18707C8.80166 4.12447 8.8761 4.07497 8.95803 4.04145C9.03996 4.00793 9.12775 3.99106 9.21627 3.99183C9.30479 3.9926 9.39227 4.01099 9.4736 4.04593C9.55494 4.08087 9.6285 4.13166 9.69 4.19533Z" fill="#337BFF" />
    </svg>
  );

  return (
    <div className="
      flex items-center
      gap-2
      text-sm text-gray-800
      hover:text-blue-600
      transition-colors
      cursor-pointer
      w-full
    "
    >
      <ArrowIcon />
      <span className="font-medium truncate">{product.name}</span>
    </div>
  );
};

/**
 * Renders a single technology item with icon, text, and connecting dashed line.
 */
const TechnologyItem = ({ technology, isLast }) => {
  const IconComponent = TECH_ICON_MAP[technology.icon] || RobotIcon;

  return (
    <div className="relative">
      {/* Technology Box */}
      <div className="
        flex items-center
        px-3 py-2.5
        bg-white
        border border-gray-200
        rounded
        cursor-pointer
        hover:border-blue-400
        transition-colors
        w-full
        relative
      "
      >
        {/* Blue Circular Icon */}
        <div className="
          flex-shrink-0
          w-8 h-8
          bg-[#4284F4] rounded-full
          flex items-center justify-center
          mr-3
        ">
          <IconComponent className="w-4 h-4 text-white" />
        </div>

        {/* Title */}
        <span className="text-sm font-medium text-gray-800 truncate">
          {technology.title}
        </span>
      </div>

      {/* Dashed Line Connection (below the box, connecting to next item) */}
      {!isLast && (
        <div className="relative w-full flex justify-center" style={{ height: '16px' }}>
          <svg className="absolute top-0 left-1/2 transform -translate-x-1/2" width="2" height="16">
            <line
              x1="1"
              y1="0"
              x2="1"
              y2="16"
              stroke="#D1D5DB"
              strokeWidth="1.5"
              strokeDasharray="3,3"
            />
          </svg>
        </div>
      )}
    </div>
  );
};

/**
 * Renders a single project card with blue button and description.
 */
const ProjectCard = ({ project }) => {
  return (
    <div className="
      bg-white
      border border-gray-200
      rounded
      shadow-sm
      p-3
      flex flex-col
      cursor-pointer
      hover:shadow-md hover:border-blue-400
      transition-all duration-300
    "
    >
      {/* Blue Button with Project Name */}
      <div className="
        bg-[#4284F4]
        text-white
        font-medium
        text-sm
        px-3 py-2
        rounded
        mb-2
        text-center
      ">
        {project.name}
      </div>

      {/* Description */}
      <p className="text-sm text-gray-800 text-center">
        {project.description}
      </p>
    </div>
  );
};

/**
 * Renders the Centre of Excellence diagram in a 3x3 grid layout.
 */
const CentreOfExcellence = () => {
  // Map connections to grid positions
  // Row 1: [0, 1, 2]
  // Row 2: [3, Centre, 4]
  // Row 3: [5, 6, 7]
  const gridLayout = useMemo(() => [
    [coeConnections[0], coeConnections[1], coeConnections[2]], // Row 1
    [coeConnections[3], null, coeConnections[4]], // Row 2 (null = Centre)
    [coeConnections[5], coeConnections[6], coeConnections[7]], // Row 3
  ], []);

  // Refs for card elements to measure heights
  const cardRefs = useRef({});
  const [rowHeights, setRowHeights] = useState({});

  // Measure and set equal heights for cards in each row
  useEffect(() => {
    const calculateHeights = () => {
      // First, reset all heights to auto to measure natural heights
      Object.keys(cardRefs.current).forEach((key) => {
        const element = cardRefs.current[key];
        if (element) {
          element.style.height = 'auto';
        }
      });

      // Wait for layout to update, then measure
      requestAnimationFrame(() => {
        const heights = {};

        // Calculate max height for each row
        gridLayout.forEach((row, rowIndex) => {
          let maxHeight = 0;
          row.forEach((item, colIndex) => {
            if (item !== null) {
              const key = `${rowIndex}-${colIndex}`;
              const cardElement = cardRefs.current[key];
              if (cardElement) {
                const height = cardElement.offsetHeight;
                maxHeight = Math.max(maxHeight, height);
              }
            }
          });
          if (maxHeight > 0) {
            heights[rowIndex] = maxHeight;
          }
        });

        setRowHeights(heights);
      });
    };

    // Calculate heights after a short delay to ensure DOM is ready
    const timeoutId = setTimeout(calculateHeights, 100);

    // Recalculate on resize
    window.addEventListener('resize', calculateHeights);

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('resize', calculateHeights);
    };
  }, [gridLayout]);

  return (
    <div className="w-full h-full flex items-center justify-center bg-white p-4 relative overflow-hidden">
      {/* SVG for connecting lines */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ zIndex: 1 }}
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        {/* Gradient definition matching the main circle border */}
        <defs>
          <linearGradient id="coeGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#9FAFEA" />
            <stop offset="100%" stopColor="#4284F4" />
          </linearGradient>
        </defs>
        {gridLayout.map((row, rowIndex) => {
          // Skip center row (rowIndex === 1) as it has the Centre of Excellence
          if (rowIndex === 1) return null;

          const centerX = 50; // 50% (middle column)
          const centerY = 50; // 50% (middle row)

          // Calculate midpoint dot position for this row (halfway between center and row)
          const rowCenterY = (rowIndex * 33.33) + 16.67;
          const dotY = (centerY + rowCenterY) / 2;
          const dotX = centerX; // Dot is directly above/below center

          // Get cards in this row (excluding null/centre)
          const rowCards = row.filter(item => item !== null);

          return (
            <g key={`row-${rowIndex}`}>
              {/* Main line from center to dot */}
              <motion.line
                x1={centerX}
                y1={centerY}
                x2={dotX}
                y2={dotY}
                stroke="#6BA3F5"
                strokeWidth=".2"
                strokeDasharray="5,5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{
                  duration: 0.8,
                  delay: 0.3 + rowIndex * 0.2,
                  ease: 'easeOut',
                }}
              />

              {/* Animated circle traveling along the main line with gradient color */}
              <motion.circle
                cx={centerX}
                cy={centerY}
                r="0.6"
                fill="url(#coeGradient)"
                initial={{
                  cx: centerX,
                  cy: centerY,
                  opacity: 0,
                }}
                animate={{
                  cx: [centerX, dotX, centerX],
                  cy: [centerY, dotY, centerY],
                  opacity: [0, 1, 1, 0, 0],
                }}
                transition={{
                  duration: 4,
                  delay: 1.1 + rowIndex * 0.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />

              {/* Small dot at midpoint */}
              <motion.circle
                cx={dotX}
                cy={dotY}
                r="0.6"
                fill="#6BA3F5"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.3,
                  delay: 0.6 + rowIndex * 0.2,
                }}
              />

              {/* Lines from dot to each card in the row */}
              {rowCards.map((item, colIndex) => {
                const actualCol = row.findIndex(cell => cell === item);
                const cellX = (actualCol * 33.33) + 16.67;
                const cellY = rowCenterY;

                // Calculate direction vector from dot to card
                const dx = cellX - dotX;
                const dy = cellY - dotY;
                const distance = Math.sqrt(dx * dx + dy * dy);

                // Calculate 12px offset (assuming container width ~400px, 12px = 3%)
                // More accurate: use 3% of viewBox which approximates 12px
                const offsetPercent = 3; // 3% ≈ 12px in a 400px container
                const offsetRatio = Math.min(offsetPercent / distance, 0.95); // Cap at 95% to avoid going backwards

                // Calculate end point 12px before the card
                const endX = cellX - dx * offsetRatio;
                const endY = cellY - dy * offsetRatio;

                return (
                  <g key={`line-group-${item.id}`}>
                    <motion.line
                      key={`line-${item.id}`}
                      x1={dotX}
                      y1={dotY}
                      x2={endX}
                      y2={endY}
                      stroke="#6BA3F5"
                      strokeWidth=".2"
                      strokeDasharray="5,5"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{
                        duration: 0.6,
                        delay: 0.7 + rowIndex * 0.2 + colIndex * 0.1,
                        ease: 'easeOut',
                      }}
                    />
                    {/* Animated circle traveling along the branch line with gradient color */}
                    <motion.circle
                      cx={dotX}
                      cy={dotY}
                      r="0.6"
                      fill="url(#coeGradient)"
                      initial={{
                        cx: dotX,
                        cy: dotY,
                        opacity: 0,
                      }}
                      animate={{
                        cx: [dotX, endX, dotX],
                        cy: [dotY, endY, dotY],
                        opacity: [0, 1, 1, 0, 0],
                      }}
                      transition={{
                        duration: 4,
                        delay: 1.1 + rowIndex * 0.2 + colIndex * 0.1,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    />
                    {/* Blue dot at end of line */}
                    <motion.circle
                      cx={endX}
                      cy={endY}
                      r="0.6"
                      fill="#3b82f6"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{
                        duration: 0.3,
                        delay: 1.9 + rowIndex * 0.2 + colIndex * 0.1,
                        ease: 'easeOut',
                      }}
                    />
                  </g>
                );
              })}
            </g>
          );
        })}

        {/* Lines for center row side cards - single dot connecting both */}
        {(() => {
          const centerRowCards = gridLayout[1].filter(item => item !== null);
          if (centerRowCards.length === 0) return null;

          const centerX = 50;
          const centerY = 50;
          const rowCenterY = (1 * 33.33) + 16.67;
          const dotY = (centerY + rowCenterY) / 2;
          const dotX = centerX;

          return (
            <g key="center-row-lines">
              {/* Main line from center to dot */}
              <motion.line
                x1={centerX}
                y1={centerY}
                x2={dotX}
                y2={dotY}
                stroke="#6BA3F5"
                strokeWidth=".2"
                strokeDasharray="5,5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{
                  duration: 0.8,
                  delay: 0.3 + 0.4,
                  ease: 'easeOut',
                }}
              />

              {/* Animated circle traveling along the main line with gradient color */}
              <motion.circle
                cx={centerX}
                cy={centerY}
                r="0.6"
                fill="url(#coeGradient)"
                initial={{
                  cx: centerX,
                  cy: centerY,
                  opacity: 0,
                }}
                animate={{
                  cx: [centerX, dotX, centerX],
                  cy: [centerY, dotY, centerY],
                  opacity: [0, 1, 1, 0, 0],
                }}
                transition={{
                  duration: 4,
                  delay: 1.1 + 0.4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />

              {/* Small dot at midpoint */}
              <motion.circle
                cx={dotX}
                cy={dotY}
                r="0.6"
                fill="#6BA3F5"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.3,
                  delay: 0.6 + 0.4,
                }}
              />

              {/* Lines from dot to each side card */}
              {centerRowCards.map((item, idx) => {
                const colIndex = gridLayout[1].findIndex(cell => cell === item);
                const cellX = (colIndex * 33.33) + 16.67;
                const cellY = rowCenterY;

                // Calculate direction vector from dot to card
                const dx = cellX - dotX;
                const dy = cellY - dotY;
                const distance = Math.sqrt(dx * dx + dy * dy);

                // Calculate 12px offset (assuming container width ~400px, 12px = 3%)
                // More accurate: use 3% of viewBox which approximates 12px
                const offsetPercent = 3; // 3% ≈ 12px in a 400px container
                const offsetRatio = Math.min(offsetPercent / distance, 0.95); // Cap at 95% to avoid going backwards

                // Calculate end point 12px before the card
                const endX = cellX - dx * offsetRatio;
                const endY = cellY - dy * offsetRatio;

                return (
                  <g key={`line-group-${item.id}`}>
                    <motion.line
                      key={`line-${item.id}`}
                      x1={dotX}
                      y1={dotY}
                      x2={endX}
                      y2={endY}
                      stroke="#6BA3F5"
                      strokeWidth=".2"
                      strokeDasharray="5,5"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{
                        duration: 0.6,
                        delay: 0.7 + 0.4 + idx * 0.1,
                        ease: 'easeOut',
                      }}
                    />
                    {/* Animated circle traveling along the branch line with gradient color */}
                    <motion.circle
                      cx={dotX}
                      cy={dotY}
                      r="0.6"
                      fill="url(#coeGradient)"
                      initial={{
                        cx: dotX,
                        cy: dotY,
                        opacity: 0,
                      }}
                      animate={{
                        cx: [dotX, endX, dotX],
                        cy: [dotY, endY, dotY],
                        opacity: [0, 1, 1, 0, 0],
                      }}
                      transition={{
                        duration: 4,
                        delay: 1.1 + 0.4 + idx * 0.1,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    />
                    {/* Blue dot at end of line */}
                    <motion.circle
                      cx={endX}
                      cy={endY}
                      r="0.6"
                      fill="#3b82f6"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{
                        duration: 0.3,
                        delay: 1.9 + 0.4 + idx * 0.1,
                        ease: 'easeOut',
                      }}
                    />
                  </g>
                );
              })}
            </g>
          );
        })()}
      </svg>

      <div className="grid grid-cols-3 grid-rows-3 gap-3 w-full h-full max-w-2xl relative z-10 min-h-0 overflow-hidden">
        {gridLayout.map((row, rowIndex) =>
          row.map((item, colIndex) => {
            // Determine vertical alignment based on row
            const verticalAlign =
              rowIndex === 0 ? 'items-start' : // First row: top
                rowIndex === 1 ? 'items-center' : // Center row: middle
                  'items-end'; // Last row: bottom

            // Centre of Excellence in middle cell
            if (item === null) {
              return (
                <motion.div
                  key="centre"
                  className="flex items-center justify-center h-full"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.6 }}
                >
                  <div
                    className="w-32 h-32 rounded-full flex flex-col items-center justify-center relative"
                    style={{
                      background: 'rgba(159, 175, 234, 0.3)',
                      backdropFilter: 'blur(10px)',
                      WebkitBackdropFilter: 'blur(10px)',
                      border: '8px solid rgba(66, 132, 244, 0.4)',
                      boxShadow: '0 8px 32px 0 rgba(66, 132, 244, 0.2)',
                    }}
                  >
                    <span className="text-gray-800 font-semibold text-sm text-center leading-tight">
                      Centre of
                    </span>
                    <span className="text-gray-800 font-semibold text-sm text-center leading-tight">
                      Excellence
                    </span>
                  </div>
                </motion.div>
              );
            }

            const Icon = item.icon;
            const actualIndex = rowIndex === 0
              ? colIndex
              : rowIndex === 1
                ? (colIndex === 0 ? 3 : 4)
                : colIndex + 5;

            // Decrease width for side cards in center row
            const isCenterRowSideCard = rowIndex === 1 && (colIndex === 0 || colIndex === 2);
            const cardWidth = isCenterRowSideCard ? 'w-3/4' : 'w-full';
            // Horizontal alignment for center row side cards
            const horizontalAlign = isCenterRowSideCard
              ? (colIndex === 0 ? 'justify-start' : 'justify-end')
              : 'justify-center';

            const cardKey = `${rowIndex}-${colIndex}`;
            const cardHeight = rowHeights[rowIndex] || 'auto';

            return (
              <motion.div
                key={item.id}
                className={`flex ${verticalAlign} ${horizontalAlign} h-full`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.5,
                  delay: 0.2 + actualIndex * 0.1,
                }}
              >
                <div
                  ref={(el) => {
                    cardRefs.current[cardKey] = el;
                  }}
                  className={`bg-white border border-gray-200 rounded flex flex-col items-center justify-center gap-2 px-2 pt-6 pb-3 shadow-sm relative ${cardWidth}`}
                  style={{
                    minHeight: typeof cardHeight === 'number' ? `${cardHeight}px` : 'auto',
                    height: typeof cardHeight === 'number' ? `${cardHeight}px` : 'auto',
                  }}
                >
                  {/* Icon Circle - positioned half inside, half outside */}
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-9 h-9 bg-[#4284F4] rounded-full flex items-center justify-center z-10">
                    <Icon className="w-4 h-4 text-white" />
                  </div>

                  {/* Text */}
                  <span className="text-xs font-medium text-gray-800 text-center leading-tight mt-2">
                    {item.title}
                  </span>
                </div>
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );
};

/**
 * Renders the three interconnected circles with connecting lines and animations.
 */
const ThreeCirclesSection = () => {
  const circleRadius = 70;
  const circleSpacing = 140;
  const centerY = 100; // Centered in 200px height viewBox
  const startX = 120;

  const circles = [
    { id: 1, text: ["Skill", "Matrix"], x: startX, y: centerY },
    { id: 2, text: ["Delivery", "Engine"], x: startX + circleSpacing, y: centerY },
    { id: 3, text: ["Engagement", "Model"], x: startX + circleSpacing * 2, y: centerY },
  ];

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-white relative overflow-hidden gap-0">
      {/* Heading Section */}
      <motion.div
        className="flex flex-col items-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Text above main title */}
        <motion.p
          className="text-lg font-medium text-gray-700 mb-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Comprehensive
        </motion.p>

        {/* Main Title */}
        <motion.h1
          className="!text-center text-2xl sm:text-5xl font-extrabold text-gray-900 mb-2"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          Software Development
        </motion.h1>

        {/* Text below main title */}
        <motion.p
          className="!text-center text-base sm:text-lg font-medium text-gray-700"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          Services For Your Business Success
        </motion.p>
      </motion.div>

      {/* SVG Container for Circles and Lines */}
      <div className="relative w-[calc(100%+2rem)] -mx-4 sm:w-[calc(100%+3rem)] sm:-mx-6 md:w-full md:mx-0 overflow-visible max-[400px]:w-screen max-[400px]:-mx-4">
        <svg
          width="100%"
          height="auto"
          className="relative w-full h-auto min-h-[150px] sm:min-h-[180px] md:min-h-[200px]"
          style={{ overflow: "visible" }}
          viewBox="0 0 600 200"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Circles with animated borders */}
          {circles.map((circle, index) => {
            return (
              <g key={circle.id}>
                {/* Dashed border circle - thin */}
                <circle
                  cx={circle.x}
                  cy={circle.y}
                  r={circleRadius}
                  fill="none"
                  stroke="#6BA3F5"
                  strokeWidth="1"
                  strokeDasharray="4,4"
                />

                {/* Rotating ring - 1/4 of circle (90 degrees) with 4px width */}
                {/* Center circle rotates opposite direction for snake loop effect */}
                <motion.circle
                  cx={circle.x}
                  cy={circle.y}
                  r={circleRadius}
                  fill="none"
                  stroke="#6BA3F5"
                  strokeWidth="4"
                  strokeDasharray={`${Math.PI * circleRadius / 2},${Math.PI * circleRadius * 3.5}`}
                  initial={{ opacity: 0, strokeDashoffset: 0 }}
                  animate={{
                    opacity: 1,
                    strokeDashoffset: index === 1
                      ? [0, Math.PI * circleRadius * 2] // Center: opposite direction
                      : [0, -Math.PI * circleRadius * 2], // Sides: normal direction
                  }}
                  transition={{
                    opacity: { duration: 0.6, delay: index * 0.2 },
                    strokeDashoffset: {
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear",
                      delay: index * 0.4,
                    },
                  }}
                />

                {/* Inner Circle Background - Light Blue */}
                <circle
                  cx={circle.x}
                  cy={circle.y}
                  r={circleRadius - 8}
                  fill="#9FAFEA"
                  className="drop-shadow-lg"
                />

                {/* Text - Two lines */}
                <text
                  x={circle.x}
                  y={circle.y - 8}
                  textAnchor="middle"
                  className="font-semibold fill-gray-800"
                  style={{ fontSize: "15px", fontWeight: "600" }}
                >
                  {circle.text[0]}
                </text>
                <text
                  x={circle.x}
                  y={circle.y + 12}
                  textAnchor="middle"
                  className="font-semibold fill-gray-800"
                  style={{ fontSize: "15px", fontWeight: "600" }}
                >
                  {circle.text[1]}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};

const App = () => {
  useEffect(() => {
    document.body.classList.add('dashboard-page');

    return () => {
      document.body.classList.remove('dashboard-page');
    };
  }, []);

  return (
    <div className="flex w-full p-4 items-center justify-center bg-[#EBEEF6] overflow-y-auto min-h-screen xl:h-screen xl:overflow-hidden">
      <div className="flex flex-col md:grid md:grid-cols-12 md:auto-rows-auto xl:grid xl:grid-cols-12 xl:grid-rows-12 w-full gap-4 xl:h-full xl:min-h-0">

        {/* Box 1: Centre of Excellence (col-span-3 row-span-8) */}
        <div className="w-full md:col-span-12 xl:col-span-3 xl:row-span-8 bg-white shadow-lg overflow-hidden min-h-[400px] xl:min-h-0 py-6 xl:py-0">
          <CentreOfExcellence />
        </div>

        {/* Box 2: Three Circles Section (col-span-6 row-span-6) */}
        <div className="w-full md:col-span-12 xl:col-span-6 xl:row-span-6 shadow-lg overflow-x-visible overflow-y-hidden max-[400px]:overflow-x-visible md:overflow-hidden sm:min-h-[400px] xl:min-h-0 bg-white py-6 xl:py-0">
          <ThreeCirclesSection />
        </div>

        {/* Box 3: About Us Section (col-span-3 row-span-4) */}
        <div className="w-full md:col-span-4 xl:col-span-3 xl:row-span-4 bg-white px-3 py-6 xl:py-2 flex flex-col shadow-lg overflow-hidden min-h-[300px] xl:min-h-0">
          <div className="xl:hidden flex justify-center mb-4">
            <div className="flex items-center space-x-2">
              <div className="text-xl font-semibold leading-none">About Us</div>
              <div className="h-1 bg-[#4284F4] w-12 rounded-[4px]"></div>
            </div>
          </div>
          <div className="hidden xl:block">
            <SectionHeader title="About Us" buttonText="View More" />
          </div>

          <div className="flex flex-col gap-2 flex-grow min-h-0 overflow-y-auto pr-1">
            {/* Show 4 items below xl */}
            <div className="xl:hidden flex flex-col gap-2">
              {aboutUsData.slice(0, 4).map((item) => (
                <AboutUsItem key={item.id} item={item} />
              ))}
            </div>
            {/* Show all items at xl */}
            <div className="hidden xl:grid xl:grid-cols-2 xl:gap-2">
              {aboutUsData.map((item) => (
                <AboutUsItem key={item.id} item={item} />
              ))}
            </div>
          </div>

          {/* Button at bottom-center below xl */}
          <div className="xl:hidden flex justify-center mt-4">
            <button
              className="flex items-center cursor-pointer justify-center px-4 py-1.5 text-xs font-medium bg-white border border-black rounded-full shadow-md hover:shadow-lg transition-all duration-200 ease-in-out active:scale-[0.98] gap-1.5 whitespace-nowrap"
            >
              View More
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9.69 4.19533L12.0807 6.586C12.2664 6.77172 12.4138 6.99221 12.5143 7.23489C12.6148 7.47756 12.6666 7.73766 12.6666 8.00033C12.6666 8.263 12.6148 8.5231 12.5143 8.76578C12.4138 9.00845 12.2664 9.22894 12.0807 9.41467L9.69 11.8047L8.74733 10.862L10.9427 8.66667L4 8.67133C3.82319 8.67133 3.65362 8.60109 3.52859 8.47607C3.40357 8.35105 3.33333 8.18148 3.33333 8.00467C3.33333 7.82785 3.40357 7.65829 3.52859 7.53326C3.65362 7.40824 3.82319 7.338 4 7.338L10.942 7.33333L8.74733 5.138C8.68366 5.0765 8.63287 5.00294 8.59793 4.9216C8.56299 4.84027 8.5446 4.75279 8.54383 4.66427C8.54306 4.57575 8.55993 4.48796 8.59345 4.40603C8.62697 4.3241 8.67647 4.24966 8.73907 4.18707C8.80166 4.12447 8.8761 4.07497 8.95803 4.04145C9.03996 4.00793 9.12775 3.99106 9.21627 3.99183C9.30479 3.9926 9.39227 4.01099 9.4736 4.04593C9.55494 4.08087 9.6285 4.13166 9.69 4.19533Z" fill="#337BFF" />
              </svg>
            </button>
          </div>
        </div>

        {/* Box 4: Services Section (col-span-3 row-span-4) */}
        <div className="w-full md:col-span-4 xl:col-span-3 xl:row-span-4 bg-white px-3 py-6 xl:py-2 flex flex-col shadow-lg overflow-hidden min-h-[300px] xl:min-h-0">
          <div className="xl:hidden flex justify-center mb-4">
            <div className="flex items-center space-x-2">
              <div className="text-xl font-semibold leading-none">Services</div>
              <div className="h-1 bg-[#4284F4] w-12 rounded-[4px]"></div>
            </div>
          </div>
          <div className="hidden xl:block">
            <SectionHeader title="Services" buttonText="View More" />
          </div>

          <div className="space-y-2 flex-grow min-h-0 overflow-y-auto pr-1">
            {/* Show 4 items below xl */}
            <div className="xl:hidden flex flex-col space-y-2">
              {servicesData.slice(0, 4).map((service) => (
                <ServiceItem key={service.id} service={service} />
              ))}
            </div>
            {/* Show all items at xl */}
            <div className="hidden xl:flex flex-col space-y-2">
              {servicesData.map((service) => (
                <ServiceItem key={service.id} service={service} />
              ))}
            </div>
          </div>

          {/* Button at bottom-center below xl */}
          <div className="xl:hidden flex justify-center mt-4">
            <button
              className="flex items-center cursor-pointer justify-center px-4 py-1.5 text-xs font-medium bg-white border border-black rounded-full shadow-md hover:shadow-lg transition-all duration-200 ease-in-out active:scale-[0.98] gap-1.5 whitespace-nowrap"
            >
              View More
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9.69 4.19533L12.0807 6.586C12.2664 6.77172 12.4138 6.99221 12.5143 7.23489C12.6148 7.47756 12.6666 7.73766 12.6666 8.00033C12.6666 8.263 12.6148 8.5231 12.5143 8.76578C12.4138 9.00845 12.2664 9.22894 12.0807 9.41467L9.69 11.8047L8.74733 10.862L10.9427 8.66667L4 8.67133C3.82319 8.67133 3.65362 8.60109 3.52859 8.47607C3.40357 8.35105 3.33333 8.18148 3.33333 8.00467C3.33333 7.82785 3.40357 7.65829 3.52859 7.53326C3.65362 7.40824 3.82319 7.338 4 7.338L10.942 7.33333L8.74733 5.138C8.68366 5.0765 8.63287 5.00294 8.59793 4.9216C8.56299 4.84027 8.5446 4.75279 8.54383 4.66427C8.54306 4.57575 8.55993 4.48796 8.59345 4.40603C8.62697 4.3241 8.67647 4.24966 8.73907 4.18707C8.80166 4.12447 8.8761 4.07497 8.95803 4.04145C9.03996 4.00793 9.12775 3.99106 9.21627 3.99183C9.30479 3.9926 9.39227 4.01099 9.4736 4.04593C9.55494 4.08087 9.6285 4.13166 9.69 4.19533Z" fill="#337BFF" />
              </svg>
            </button>
          </div>
        </div>

        {/* Box 5: Technologies Section (col-span-3 row-span-6) */}
        <div className="w-full md:col-span-4 xl:col-span-3 xl:row-span-6 bg-white px-3 py-6 xl:py-2 flex flex-col shadow-lg overflow-hidden min-h-[400px] xl:min-h-0">
          <div className="xl:hidden flex justify-center mb-4">
            <div className="flex items-center space-x-2">
              <div className="text-xl font-semibold leading-none">Technologies</div>
              <div className="h-1 bg-[#4284F4] w-12 rounded-[4px]"></div>
            </div>
          </div>
          <div className="hidden xl:block">
            <SectionHeader title="Technologies" buttonText="View More" />
          </div>

          <div className="flex flex-col xl:grid xl:grid-cols-2 gap-x-2 gap-y-0 flex-grow min-h-0 overflow-y-auto pr-1">
            {/* Single column below xl - show 4 items */}
            <div className="flex flex-col xl:hidden min-h-0">
              {technologiesData.slice(0, 4).map((tech, index) => (
                <TechnologyItem
                  key={tech.id}
                  technology={tech}
                  isLast={index === 3}
                />
              ))}
            </div>
            {/* Two columns xl and above */}
            <div className="hidden xl:flex flex-col min-h-0">
              {technologiesData
                .filter(tech => tech.column === 1)
                .map((tech, index, array) => (
                  <TechnologyItem
                    key={tech.id}
                    technology={tech}
                    isLast={index === array.length - 1}
                  />
                ))}
            </div>
            <div className="hidden xl:flex flex-col min-h-0">
              {technologiesData
                .filter(tech => tech.column === 2)
                .map((tech, index, array) => (
                  <TechnologyItem
                    key={tech.id}
                    technology={tech}
                    isLast={index === array.length - 1}
                  />
                ))}
            </div>
          </div>

          {/* Button at bottom-center below xl */}
          <div className="xl:hidden flex justify-center mt-4">
            <button
              className="flex items-center cursor-pointer justify-center px-4 py-1.5 text-xs font-medium bg-white border border-black rounded-full shadow-md hover:shadow-lg transition-all duration-200 ease-in-out active:scale-[0.98] gap-1.5 whitespace-nowrap"
            >
              View More
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9.69 4.19533L12.0807 6.586C12.2664 6.77172 12.4138 6.99221 12.5143 7.23489C12.6148 7.47756 12.6666 7.73766 12.6666 8.00033C12.6666 8.263 12.6148 8.5231 12.5143 8.76578C12.4138 9.00845 12.2664 9.22894 12.0807 9.41467L9.69 11.8047L8.74733 10.862L10.9427 8.66667L4 8.67133C3.82319 8.67133 3.65362 8.60109 3.52859 8.47607C3.40357 8.35105 3.33333 8.18148 3.33333 8.00467C3.33333 7.82785 3.40357 7.65829 3.52859 7.53326C3.65362 7.40824 3.82319 7.338 4 7.338L10.942 7.33333L8.74733 5.138C8.68366 5.0765 8.63287 5.00294 8.59793 4.9216C8.56299 4.84027 8.5446 4.75279 8.54383 4.66427C8.54306 4.57575 8.55993 4.48796 8.59345 4.40603C8.62697 4.3241 8.67647 4.24966 8.73907 4.18707C8.80166 4.12447 8.8761 4.07497 8.95803 4.04145C9.03996 4.00793 9.12775 3.99106 9.21627 3.99183C9.30479 3.9926 9.39227 4.01099 9.4736 4.04593C9.55494 4.08087 9.6285 4.13166 9.69 4.19533Z" fill="#337BFF" />
              </svg>
            </button>
          </div>
        </div>

        {/* Box 6: Major Projects Section (col-span-3 row-span-6) */}
        <div className="w-full md:col-span-12 xl:col-span-3 xl:row-span-6 bg-white px-3 py-6 xl:py-2 flex flex-col shadow-lg overflow-hidden min-h-[400px] xl:min-h-0">
          <div className="xl:hidden flex justify-center mb-4">
            <div className="flex items-center space-x-2">
              <div className="text-xl font-semibold leading-none">Major Projects</div>
              <div className="h-1 bg-[#4284F4] w-12 rounded-[4px]"></div>
            </div>
          </div>
          <div className="hidden xl:block">
            <SectionHeader title="Major Projects" buttonText="View More" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 flex-grow min-h-0 overflow-y-auto pr-1">
            {/* Show 6 items below xl, all items at xl */}
            <div className="xl:hidden contents">
              {majorProjectsData.slice(0, 6).map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
            <div className="hidden xl:contents">
              {majorProjectsData.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>

          {/* Button at bottom-center below xl */}
          <div className="xl:hidden flex justify-center mt-4">
            <button
              className="flex items-center cursor-pointer justify-center px-4 py-1.5 text-xs font-medium bg-white border border-black rounded-full shadow-md hover:shadow-lg transition-all duration-200 ease-in-out active:scale-[0.98] gap-1.5 whitespace-nowrap"
            >
              View More
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9.69 4.19533L12.0807 6.586C12.2664 6.77172 12.4138 6.99221 12.5143 7.23489C12.6148 7.47756 12.6666 7.73766 12.6666 8.00033C12.6666 8.263 12.6148 8.5231 12.5143 8.76578C12.4138 9.00845 12.2664 9.22894 12.0807 9.41467L9.69 11.8047L8.74733 10.862L10.9427 8.66667L4 8.67133C3.82319 8.67133 3.65362 8.60109 3.52859 8.47607C3.40357 8.35105 3.33333 8.18148 3.33333 8.00467C3.33333 7.82785 3.40357 7.65829 3.52859 7.53326C3.65362 7.40824 3.82319 7.338 4 7.338L10.942 7.33333L8.74733 5.138C8.68366 5.0765 8.63287 5.00294 8.59793 4.9216C8.56299 4.84027 8.5446 4.75279 8.54383 4.66427C8.54306 4.57575 8.55993 4.48796 8.59345 4.40603C8.62697 4.3241 8.67647 4.24966 8.73907 4.18707C8.80166 4.12447 8.8761 4.07497 8.95803 4.04145C9.03996 4.00793 9.12775 3.99106 9.21627 3.99183C9.30479 3.9926 9.39227 4.01099 9.4736 4.04593C9.55494 4.08087 9.6285 4.13166 9.69 4.19533Z" fill="#337BFF" />
              </svg>
            </button>
          </div>
        </div>

        {/* Box 7: Products & COE Accelerators Section (col-span-3 row-span-4) */}
        <div className="w-full md:col-span-6 xl:col-span-3 xl:row-span-4 bg-white px-3 py-6 xl:py-2 flex flex-col shadow-lg overflow-hidden min-h-[300px] xl:min-h-0">
          <div className="xl:hidden flex justify-center mb-4">
            <div className="flex items-center space-x-2">
              <div className="text-xl font-semibold leading-none">Products & COe Accelerators</div>
              <div className="h-1 bg-[#4284F4] w-12 rounded-[4px]"></div>
            </div>
          </div>
          <div className="hidden xl:block">
            <SectionHeader title="Products & COe Accelerators" buttonText="View More" />
          </div>

          <div className="flex flex-col xl:grid xl:grid-cols-2 gap-x-2 gap-y-2 flex-grow min-h-0 overflow-y-auto pr-1">
            {/* Single column below xl - show 6 items */}
            <div className="flex flex-col gap-2 xl:hidden min-h-0">
              {productsData.slice(0, 6).map((product) => (
                <ProductItem key={product.id} product={product} />
              ))}
            </div>
            {/* Two columns xl and above */}
            <div className="hidden xl:flex flex-col gap-2 min-h-0">
              {productsData
                .filter(product => product.column === 1)
                .map((product) => (
                  <ProductItem key={product.id} product={product} />
                ))}
            </div>
            <div className="hidden xl:flex flex-col gap-2 min-h-0">
              {productsData
                .filter(product => product.column === 2)
                .map((product) => (
                  <ProductItem key={product.id} product={product} />
                ))}
            </div>
          </div>

          {/* Button at bottom-center below xl */}
          <div className="xl:hidden flex justify-center mt-4">
            <button
              className="flex items-center cursor-pointer justify-center px-4 py-1.5 text-xs font-medium bg-white border border-black rounded-full shadow-md hover:shadow-lg transition-all duration-200 ease-in-out active:scale-[0.98] gap-1.5 whitespace-nowrap"
            >
              View More
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9.69 4.19533L12.0807 6.586C12.2664 6.77172 12.4138 6.99221 12.5143 7.23489C12.6148 7.47756 12.6666 7.73766 12.6666 8.00033C12.6666 8.263 12.6148 8.5231 12.5143 8.76578C12.4138 9.00845 12.2664 9.22894 12.0807 9.41467L9.69 11.8047L8.74733 10.862L10.9427 8.66667L4 8.67133C3.82319 8.67133 3.65362 8.60109 3.52859 8.47607C3.40357 8.35105 3.33333 8.18148 3.33333 8.00467C3.33333 7.82785 3.40357 7.65829 3.52859 7.53326C3.65362 7.40824 3.82319 7.338 4 7.338L10.942 7.33333L8.74733 5.138C8.68366 5.0765 8.63287 5.00294 8.59793 4.9216C8.56299 4.84027 8.5446 4.75279 8.54383 4.66427C8.54306 4.57575 8.55993 4.48796 8.59345 4.40603C8.62697 4.3241 8.67647 4.24966 8.73907 4.18707C8.80166 4.12447 8.8761 4.07497 8.95803 4.04145C9.03996 4.00793 9.12775 3.99106 9.21627 3.99183C9.30479 3.9926 9.39227 4.01099 9.4736 4.04593C9.55494 4.08087 9.6285 4.13166 9.69 4.19533Z" fill="#337BFF" />
              </svg>
            </button>
          </div>
        </div>

        {/* Box 8: Industries We Serve Section (col-span-3 row-span-4) */}
        <div className="w-full md:col-span-6 xl:col-span-3 xl:row-span-4 bg-white px-3 py-6 xl:py-2 flex flex-col shadow-lg overflow-hidden min-h-[300px] xl:min-h-0">
          <div className="xl:hidden flex justify-center mb-4">
            <div className="flex items-center space-x-2">
              <div className="text-xl font-semibold leading-none">Industries We Serve</div>
              <div className="h-1 bg-[#4284F4] w-12 rounded-[4px]"></div>
            </div>
          </div>
          <div className="hidden xl:block">
            <SectionHeader title="Industries We Serve" buttonText="View More" />
          </div>

          <div className="flex flex-col xl:grid xl:grid-cols-2 gap-x-2 gap-y-2 flex-grow min-h-0 overflow-y-auto pr-1">
            {/* Single column below xl - show 6 items */}
            <div className="flex flex-col gap-2 xl:hidden min-h-0">
              {industriesData.slice(0, 6).map((industry) => (
                <IndustryItem key={industry.id} industry={industry} />
              ))}
            </div>
            {/* Two columns xl and above */}
            <div className="hidden xl:flex flex-col gap-2 min-h-0">
              {industriesData
                .filter(industry => industry.column === 1)
                .map((industry) => (
                  <IndustryItem key={industry.id} industry={industry} />
                ))}
            </div>
            <div className="hidden xl:flex flex-col gap-2 min-h-0">
              {industriesData
                .filter(industry => industry.column === 2)
                .map((industry) => (
                  <IndustryItem key={industry.id} industry={industry} />
                ))}
            </div>
          </div>

          {/* Button at bottom-center below xl */}
          <div className="xl:hidden flex justify-center mt-4">
            <button
              className="flex items-center cursor-pointer justify-center px-4 py-1.5 text-xs font-medium bg-white border border-black rounded-full shadow-md hover:shadow-lg transition-all duration-200 ease-in-out active:scale-[0.98] gap-1.5 whitespace-nowrap"
            >
              View More
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9.69 4.19533L12.0807 6.586C12.2664 6.77172 12.4138 6.99221 12.5143 7.23489C12.6148 7.47756 12.6666 7.73766 12.6666 8.00033C12.6666 8.263 12.6148 8.5231 12.5143 8.76578C12.4138 9.00845 12.2664 9.22894 12.0807 9.41467L9.69 11.8047L8.74733 10.862L10.9427 8.66667L4 8.67133C3.82319 8.67133 3.65362 8.60109 3.52859 8.47607C3.40357 8.35105 3.33333 8.18148 3.33333 8.00467C3.33333 7.82785 3.40357 7.65829 3.52859 7.53326C3.65362 7.40824 3.82319 7.338 4 7.338L10.942 7.33333L8.74733 5.138C8.68366 5.0765 8.63287 5.00294 8.59793 4.9216C8.56299 4.84027 8.5446 4.75279 8.54383 4.66427C8.54306 4.57575 8.55993 4.48796 8.59345 4.40603C8.62697 4.3241 8.67647 4.24966 8.73907 4.18707C8.80166 4.12447 8.8761 4.07497 8.95803 4.04145C9.03996 4.00793 9.12775 3.99106 9.21627 3.99183C9.30479 3.9926 9.39227 4.01099 9.4736 4.04593C9.55494 4.08087 9.6285 4.13166 9.69 4.19533Z" fill="#337BFF" />
              </svg>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default App;