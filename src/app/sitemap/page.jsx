"use client";
import SitemapLinkGrid from "../components/SitemapLinkGrid.jsx";

const data = [

  {
    title: "Services",
    grouped: true,
    categories: [
      {
        heading: "AI, Data & Cognitive Technologies",
        headinghref: "/ai-cognitive-technology",
        links: [
          { text: "Artificial Intelligence Consulting ", href: "/artificial-intelligence-consulting" },
          { text: "Machine Learning Model Development ", href: "/machine-learning-model-development" },
          { text: "NLP & Computer Vision", href: "/nlp-and-computer-vision-development" },
          { text: "Generative AI", href: "/generative-ai" },
          { text: "Retrieval-Augmented Generation", href: "/retrieval-augmented-generation" },
          { text: "Large Language Models", href: "/large-language-model-development" },
          { text: "Prompt Engineering", href: "/prompt-engineering-services" },
          { text: "Agentic AI", href: "/agentic-ai" },
          { text: "DataOps & Governance", href: "/dataops-services" },
        ],
      },
      {
        heading: "Cloud & Infrastructure Modernization",
        headinghref: "/cloud-modernization-services",
        links: [
          { text: "Cloud Migration", href: "/cloud-migration-services" },
          { text: "Serverless & Cloud-Native Apps", href: "/cloud-native-applications" },
          { text: "CI/CD & DevOps", href: "/devops-services" },
          { text: "Cloud Security & Compliance", href: "/cloud-security-compliance" },
          { text: "Infrastructure Services", href: "/infrastructure-services" },
          { text: "Cloud Computing", href: "/cloud-computing-solutions" },
        ],
      },
      {
        heading: "Managed IT Services",
        headinghref: "/managed-it-services",
        links: [
          { text: "IT Support", href: "/it-support" },
          { text: "IT Outsourcing", href: "/it-outsourcing" },
          { text: "Sustainable IT", href: "/sustainable-it-solutions" },
        ],
      },
      {
        heading: "Enterprise Cybersecurity",
        headinghref: "/cyber-security-services",
        links: [
          { text: "AI-Based Threat Detection", href: "/ai-threat-detection" },
          { text: "CSPM", href: "/cloud-security-posture-management" },
          { text: "IAM", href: "/iam-solutions" },
          { text: "Pen Testing & Zero Trust", href: "/penetration-testing-services" },
        ],
      },
      {
        heading: "Data Analytics & Business Intelligence",
        headinghref: "/bi-data-analytics",
        links: [
          { text: "Big Data & Real-Time Streaming", href: "/big-data" },
          { text: "Power BI, Tableau Visualizations", href: "/power-bi-tableau-visualization" },
          { text: "Predictive Analytics", href: "/predictive-analytics-services" },
          { text: "Data Warehouse Services", href: "/data-warehouse-services" },
          { text: "DataOps & Governance", href: "/dataops-services" },
        ],
      },
      {
        heading: "Enterprise Application Development",
        headinghref: "/enterprise-application-development",
        links: [
          { text: "API-First Development", href: "/api-first-development-services" },
          { text: "Mobile App Development", href: "/mobile-app-development-services" },
          { text: "Cross-Platform Development", href: "/ios-app-development" },
          { text: "Custom Web Development", href: "/web-development-services" },
          { text: "Software Development", href: "/software-development-services" },
          { text: "Android Development", href: "/android-app-development" },
          { text: "Cross Platform Development", href: "/cross-platform-mobile-app-development" },
          { text: "Game App Development", href: "/gaming-app-development" },
          { text: "IOS Development", href: "/ios-app-development" },
          { text: "System Design & Architecture", href: "/system-design-architecture" },
          { text: "Low-Code/No-Code", href: "/low-code-no-code-development" },
           { text: "Digital Commerce", href: "/digital-commerce-services" },
        ],
      },
      {
        heading: "Digital Transformation & Smart Automation",
        headinghref: "/digital-transformation-services",
        links: [
          { text: "AI-Driven RPA", href: "/rpa-solutions" },
          { text: "BPM Automation", href: "/bpm-automation" },
          { text: "Document Intelligence", href: "/document-processing-services" },
          { text: "IoT for Smart Enterprises", href: "/iot-solutions" },
          { text: "Zoho CRM Automation", href: "/zoho-crm-automation-services" },
        ],
      },
      {
        heading: "Quality Engineering",
        headinghref: "/quality-engineering-services",
        links: [
          { text: "AI-Powered Testing Solutions", href: "/ai-software-testing-services" },
        ],
      },
      {
        heading: "Maintenance Services",
        headinghref: "/maintenance-services",
        links: [
          { text: "IT Consulting Solutions", href: "/it-consulting-services" },
        ],
      },
    ]
  },

  {
    title: "Technologies",
    links: [
      { text: "AWS / Azure / GCP", href: "/amazon-web-services" },
      { text: "Blockchain", href: "/blockchain-application-experts" },
      { text: "Java", href: "/java-development-services" },
      { text: "Microsoft Tech", href: "/microsoft-tech" },
      { text: "AI / ML", href: "/ai-ml-services" },
      { text: "React", href: "/react-native-development-services" },
      { text: "Power BI, Tableau", href: "/power-bi-tableau-visualization" },
      { text: "Cloud", href: "/cloud-computing-solutions" },
      { text: "Python", href: "/python-development-services" },
      { text: "ROR", href: "/ruby-on-rails-ror-development-services" },
      { text: "Web3", href: "/web3-development-services" },
      { text: "PHP", href: "/php-development-services" },
      { text: "Open Source", href: "/open-source" },
      { text: "JavaScript", href: "/javascript-development-services" },
      { text: "Node.js", href: "/node-js-development-services" },
      { text: ".NET", href: "/.net-development-services" },
      { text: "Data Science", href: "/data-science-consulting-services" },
      { text: "Database Development", href: "/database-development-services" },
    ],
  },

  {
    title: "Portfolio ",
    links: [
      { text: "AI-Powered LMS", href: "/ai-learning-management-system" },
      { text: "Healthcare App", href: "/healthcare-app" },
      { text: "Health Benefits Platform", href: "/health-benefits-management-software" },
      { text: "E-Scooter App", href: "/escooter-app-development" },
      { text: "Virtual Dressing Room", href: "/virtual-dressing-room-app" },
      { text: "Artha Wellness App", href: "/wellness-booking-app" },
      { text: "Mindfulness App", href: "/mindfulness-app-development" },
      { text: "TrackNinja", href: "/trackninja-motorsport-app" },
      { text: "Bifoot Bike Riding App", href: "/bike-riding-app" },
      { text: "Spellquiz Vocabulary Builder App", href: "/vocabulary-builder-app" },
      { text: "BSA Drone App", href: "/bsa-drone-application" },
      { text: "Gifting App", href: "/gifting-app-development" },
      { text: "Co-Working Space Web", href: "/coworking-space-web-development" },
      { text: "Uniform Builder Tool", href: "/online-uniform-builder-tool" },
      { text: "AI Legal DMS", href: "/ai-legal-document-management-software" },
      { text: "Cardio App", href: "/cardio-app-development" },
      { text: "Law Library Software", href: "/online-law-library-software" },
      { text: "Disaster Management System", href: "/disaster-management-software" },
      { text: "Orchestro AI Chatbot", href: "/orchestro-ai-llm-chatbot" },
      { text: "BetterFleet Platform", href: "/better-fleet-platform" },
      { text: "Election Management System", href: "/election-management-software" },
      { text: "Screen Damage Detection", href: "/screen-damage-detection" },
      { text: "RealEsta AI", href: "/realesta-ai-real-estate-investment-platform" },
      { text: "Rate My Coach", href: "/rate-my-coach-web-development" },
      { text: "Security Assessment", href: "/mesusu-app-security-assessment" },
      { text: "Real Estate ERP", href: "/real-estate-erp-software" },
      { text: "Mental Health App", href: "/mental-health-app-development" },
      { text: "DMV Software", href: "/dmv-software" },
      { text: "Elocations App", href: "/elocations-real-estate-app" },
      { text: "Event Booking App", href: "/event-booking-app" },
      { text: "Child Care Management", href: "/child-care-management-software" },
      { text: "Enterprise Tiger", href: "/enterprise-tiger" },
      { text: "GIS Mapping Software", href: "/online-gis-mapping-software" },
      { text: "Enterprise-Data-Sync-Development", href: "/enterprise-data-sync-development" },
      { text: "Custom JDBC Driver Development", href: "/custom-jdbc-driver-development" },
      { text: "Luxury Furniture Web - Aterliers London", href: "/luxury-furniture-website-development-ateliers-london" },
      { text: "Enterprise Communication App Development", href: "/enterprise-communication-app-development" },
      { text: "Creator Monetization Platform", href: "/creator-monetization-platform-development" },
      { text: "LegalTech Community Platform", href: "/legal-community-platform-development" },
      { text: "AI Sales Intelligence Platform", href: "/ai-sales-intelligence-platform-development" },
      { text: "Swrahan Astrology Numerology Platform", href: "/swrahan-astrology-numerology-platform" },
      { text: "AI Powered Journaling Platform Development", href: "/ai-powered-journaling-platform-development" },
      { text: "CYGNI Energy - Solar & Battery Management App", href: "/solar-and-battery-management-app-development" },
      { text: "AI Sales Ecosystem Platform", href: "/ai-powered-sales-ecosystem-platform" },
      { text: "AI-Powered Fintech Payment Platform", href: "/ai-powered-fintech-payment-platform" },
      { text: "AI-Powered Quiz & Gamified Learning Platform", href: "/ai-quiz-app-development" },
      { text: "Government Admissions & Regulatory Portal", href: "/government-portal-development" },
      { text: "Multi-Location Truck Parking Management Platform", href: "/truck-parking-management-software" },
      { text: "Multi-Mode Online Marketplace & Auction Platform", href: "/online-marketplace-development" },
      { text: "Multi-Market Event Ticketing Platform", href: "/event-ticketing-platform-development" },
      { text: "Restaurant Management Software Development", href: "/restaurant-management-software-development" },
      { text: "Family Health Records App Development", href: "/family-health-records-app-development" },
      { text: "Real Estate Auction Platform Development", href: "/real-estate-auction-platform-development" },
    ],
  },

  {
    title: "Industries",
    links: [
      { text: "All Industries Overview", href: "/industries" },
      { text: "BFSI", href: "/bfsi" },
      { text: "Healthcare", href: "/healthcare" },
      { text: "Retail & eCommerce", href: "/retail-ecommerce" },
      { text: "EdTech", href: "/edtech" },
      { text: "EV", href: "/electric-vehicle-software" },
      { text: "Logistics", href: "/logistics" },
      { text: "Real Estate", href: "/realestate" },
      { text: "Government & Public Sector", href: "/government-public-sector" },
    ],
  },

  {
    title: "Accelerators",
    links: [
      { text: "AI-Coachx", href: "/ai-coachx" },
      { text: "MoboRaptors", href: "/moboraptor" },
      { text: "RaptorVista", href: "/raptorvista" },
      { text: "BugBot", href: "/bugbot" },
      { text: "DevOpsGenie", href: "/devopsgenie" },
      { text: "Prodacker", href: "/prodacker" },
      { text: "RevizoBoard", href: "/revizoboard" },
      { text: "Infralens", href: "/infralens" },
      { text: "AI-InspectX", href: "/ai-inspectx" },
      { text: "IntelliExtract", href: "/intelliextract" },
      { text: "Leadsportal", href: "/leadsportal" },
      { text: "Inventory Management", href: "/inventory-management" },
      { text: "Real ERP", href: "/real-erp" },
    ],
  },

  {
    title: "COE",
    links: [
      { text: "QA Engineering", href: "/quality-engineering-services" },
      { text: "Cloud Computing", href: "/cloud-computing-solutions" },
      { text: "Solutions Architecture", href: "/system-design-architecture" },
      { text: "UiUx", href: "/ui-ux-design-services" },
      { text: "Artificial Intelligence", href: "/artificial-intelligence-consulting" },
      { text: "Digital Transformation", href: "/digital-transformation-services" },
      { text: "Data Analytics & BI", href: "/bi-data-analytics" },
      { text: "Software Security Testing", href: "/ai-software-testing-services" },
    ],
  },

  {
    title: "Resources",
    links: [
      { text: "Blog", href: "/blog" },
      { text: "Success Stories", href: "/portfolio" },
      { text: "Tech Partnership", href: "/partnership" },
      { text: "Thought Leadership", href: "/thought-leadership" },
      { text: "Client Testimonial", href: "/testimonials" },
    ],
  },
];


export default function Sitemap() {
  return (
    <main className="bg-[#F9F9F9]">
      <section className="bg-[url('/images/sitemap-bannerbg.webp')] py-4 bg-no-repeat bg-center flex items-center bg-cover h-[350px]">
        <div className="container mx-auto text-center">
          <h1 className="font-bold max-w-[60%] text-center mx-auto">Sitemap</h1>
        </div>
      </section>
      <section className="py-5 xl:py-25">
        <div className="container mx-auto">
          <SitemapLinkGrid sections={data} linksCols={3} />
        </div>
      </section>
    </main>
  );
}
