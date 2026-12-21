"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import { BtnArrow } from "./icons/home";
import DropdownMobile from "../components/DropdownMobile";

const ServicesDropdown = dynamic(() => import("./ServicesDropdown"), {
  ssr: false,
});
import portfolioWebItems from "./portfolioWeb.json";
const logo = {
  base: "w-[152px] h-[60px] flex items-center ml-3 md:ml-0",
};

const serviceItems = {
  categories: [
    {
      title: "AI, Data & Cognitive Technologies",
      hrefLink: "/ai-cognitive-technology",
      items: [
       
        {
          name: "Artificial Intelligence Consulting",
          href: "/artificial-intelligence-consulting",
        },
        {
          name: "Machine Learning Model Development",
          href: "/machine-learning-model-development",
        },
        {
          name: "NLP & Computer Vision",
          href: "/nlp-and-computer-vision-development",
        },
        {
          name: "Generative AI",
          href: "/generative-ai",
        },
        {
          name: "Retrieval-Augmented Generation (RAG)",
          href: "/retrieval-augmented-generation",
        },
        {
          name: "Large Language Models (LLMs)",
          href: "/large-language-model-development",
        },
        {
          name: "Prompt Engineering",
          href: "/prompt-engineering-services",
        },
        {
          name: "Agentic AI",
          href: "/agentic-ai",
        },
      
        {
          name: "Intelligent RPA",
          href: "/rpa-solutions",
        },
        {
          name: "AI Chatbot Development",
          href: "/ai-chatbot-development-experts",
        },

      ]
    },
    {
      title: "Cloud & Infrastructure Modernization",
      hrefLink: "/cloud-modernization-services",
      items: [
      
        {
          name: "Cloud Migration (AWS, Azure, GCP)",
          href: "/cloud-migration-services",
        },
        {
          name: "Serverless & Cloud-Native Apps",
          href: "/cloud-native-applications",
        },
        {
          name: "CI/CD & DevOps",
          href: "/devops-services",
        },
        {
          name: "Cloud Security & Compliance",
          href: "/cloud-security-compliance",
        },
        {
          name: "Infrastructure Services",
          href: "/infrastructure-services",
        },
        {
          name: "Cloud Computing",
          href: "/cloud-computing-solutions",
        },
        
      ]
    },
    {
      title: "Managed IT Services",
      hrefLink: "/managed-it-services",
      items: [
        {
          name: "IT Support",
          href: "/it-support",
        },
        {
          name: "IT Outsourcing",
          href: "/it-outsourcing-services",
        },
        {
          name: "Sustainable IT ",
          href: "/sustainable-it-solutions",
        },

      ]
    },
    {
      title: "Enterprise Cybersecurity",
      hrefLink: "/cyber-security-services",
      items: [
        {
          name: "AI-Based Threat Detection",
          href: "/ai-threat-detection",
        },
        {
          name: "CSPM",
          href: "/cloud-security-posture-management",
        },
        {
          name: "IAM",
          href: "/iam-solutions",
        },
        {
          name: "Pen Testing & Zero Trust",
          href: "/penetration-testing-services",
        },
        // {
        //   name: "Cybersecurity",
        //   href: "/cybersecurity",
        // },
      ]
    },
    {
      title: "Data Analytics & Business Intelligence",
      hrefLink: "/bi-data-analytics",
      items: [
        // {
        //   name: "Data Analytics & Business Intelligence",
        //   href: "/bi-data-analytics",
        // },
        {
          name: "Big Data & Real-Time Streaming",
          href: "/big-data",
        },
        {
          name: "Power BI, Tableau Visualizations",
          href: "/power-bi-tableau-visualization",
        },
        {
          name: "Predictive Analytics",
          href: "/predictive-analytics-services",
        },
        {
          name: "Data Warehouse Services",
          href: "/data-warehouse-services",
        },
        {
          name: "DataOps & Governance",
          href: "/dataops-services",
        },
      ]
    },
    {
      title: "Digital Transformation & Smart Automation",
      hrefLink: "/digital-transformation-services",
      items: [
        // {
        //   name: "Digital Transformation & Smart Automation",
        //   href: "/digital-transformation-services",
        // },

        {
          name: "AI-Driven RPA",
          href: "/rpa-solutions",
        },
        {
          name: "BPM Automation",
          href: "/bpm-automation",
        },
        {
          name: "Document Intelligence",
          href: "/document-processing-services",
        },
        {
          name: "IoT for Smart Enterprises",
          href: "/iot-solutions",
        },
        {
          name: "System Design &  Architecture",
          href: "/system-design-architecture",
        },
        {
          name: "ZOHO CRM Automation",
          href: "/zoho-crm-automation-services",
        },
      ]
    },
    {
      title: "Enterprise Application Development",
      hrefLink: "/enterprise-application-development",
      items: [
        // {
        //   name: "Enterprise Application Development",
        //   href: "/enterprise-application-development",
        // },
        {
          name: "API-First Development",
          href: "/api-first-development-services",
        },
        {
          name: "Mobile App Development",
          href: "/mobile-app-development-services",
        },
        {
          name: "iOS Development",
          href: "/ios-app-development",
        },
        {
          name: "Android Development",
          href: "/android-app-development",
        },
        {
          name: "Cross-Platform Development",
          href: "/cross-platform-mobile-app-development",
        },
        {
          name: "Gaming App Development",
          href: "/gaming-app-development",
        },
        {
          name: "Custom Web Development",
          href: "/web-development-services",
        },
        {
          name: "Software Development",
          href: "/software-development-services",
        },
        {
          name: "Microservices & Headless CMS",
          href: "/microservices-headless-cms-development",
        },
        {
          name: "Low-Code/No-Code",
          href: "/low-code-no-code-development",
        },
        {
          name: "Digital Commerce",
          href: "/digital-commerce-services",
        },
       
      ]
    },
    {
      title: "Quality Engineering",
      hrefLink: "/quality-engineering-services",
      items: [
        // {
        //   name: "Quality Engineering & AI-Powered Testing",
        //   href: "/quality-engineering-services",
        // },
        {
          name: "AI-Powered Testing Solutions",
          href: "/ai-software-testing-services",
        },
      ]
    },
    {
      title: "Maintaining services",
      hrefLink: "/maintenance-services",
      items: [
        {
          name: "IT Consulting",
          href: "/it-consulting-services",
        },
        // {
        //   name: "Maintaining services",
        //   href: "/managed-it-services",
        // },
      ]
    },
   

  ]
};

// Web-only portfolio projects (used by the mobile Portfolio dropdown)
const hiddenMobileCaseStudyHrefs = new Set([
  "/healthcare-app",
  "/health-benefits-management-software",
  "/mindfulness-app-development",
  "/mental-health-app-development",
]);
const portfolioItems = portfolioWebItems.filter(
  (item) => !hiddenMobileCaseStudyHrefs.has(item.href)
);


const industriesItems = [
  {
    name: "Manufacturing",
    href: "/manufacturing-software-development",
  },
  {
    name: "Edtech",
    href: "/education-software-development",
  },
  {
    name: "Telecom",
    href: "/telecom-software-development",
  },
  {
    name: "BFSI",
    href: "/bfsi-software-development",
  },
  {
    name: "Healthcare",
    href: "/healthcare-software-development",
  },
  {
    name: "Retail & E-commerce",
    href: "/ecommerce-software-development",
  },
  {
    name: "Government & Public Sector",
    href: "/government-public-sector",
  },


  {
    name: "Real Estate",
    href: "/real-estate-software-solutions",
  },
  {
    name: "Communication & Media",
    href: "/communication-media-technology",
  },
  {
    name: "Travel & Hospitality",
    href: "/travel-hospitality-software-development",
  },
  {
    name: "Logistics",
    href: "/logistics-software-development",
  },
  {
    name: "Electric Vehicle",
    href: "/electric-vehicle-software-development",
  },
  {
    name: "Fintech",
    href: "/fintech-software-development",
  },
];

const techItems = [

  {
    name: "AWS / Azure / GCP",
    href: "/amazon-web-services",
  },
  {
    name: "Blockchain",
    href: "/blockchain-application-experts",
  },

  {
    name: "Java",
    href: "/java-development-services",
  },
  {
    name: "Microsoft Tech",
    href: "/microsoft-tech",
  },
  {
    name: "AI/ML",
    href: "/ai-ml-services",
  },
  {
    name: "React ",
    href: "/react-native-development-services",
  },
  {
    name: "Power BI, Tableau",
    href: "/power-bi-tableau-visualization",
  },
  {
    name: "Cloud",
    href: "/cloud-computing-solutions",
  },
  {
    name: "Python",
    href: "/python-development-services",
  },
  {
    name: "ROR",
    href: "/ruby-on-rails-ror-development-services",
  },

  {
    name: "Web3",
    href: "/web3-development-services",
  },
  {
    name: "PHP",
    href: "/php-development-services",
  },
  {
    name: "Open Source",
    href: "/open-source",
  },
  {
    name: "JavaScript",
    href: "/javascript-development-services",
  },
  {
    name: "Node js",
    href: "/node-js-development-services",
  },
  {
    name: ".NET",
    href: "/.net-development-services",
  },
  {
    name: "Data Science",
    href: "/data-science-consulting-services",
  },
  {
    name: "Database Development",
    href: "/database-development-services",
  },


];

const orphanPagesItems = [
  {
    name: "Software Development Company Newyork",
    href: "/software-development-company-newyork",
  },
  {
    name: "Software Development Company California",
    href: "/software-development-company-california",
  },
  {
    name: "Software Development Company Dubai",
    href: "/custom-software-development-company-dubai",
  },

];

const aboutItems = [
    {
    name: "Platform Engineering",
    href: "/platform-engineering",
  },
  {
    name: "Industries",
    href: "/industries",
  },
  {
    name: "Partnership",
    href: "/partnership",
  },

];

const leadershipItem = [
  {
    name: "Leadership",
    href: "/leadership",
  },

];

const acceleratorItems = [
  {
    name: "AI-CoachX",
    href: "/ai-coachx",
  },
  {
    name: "MoboRaptor",
    href: "/moboraptor",
  },
  {
    name: "RaptorVista",
    href: "/raptorvista",
  },
  {
    name: "Bugbot",
    href: "/bugbot",
  },
  {
    name: "Devopsgenie",
    href: "/devopsgenie",
  },
  {
    name: "Prodacker",
    href: "/prodacker",
  },
  {
    name: "RevizoBoard",
    href: "/revizoboard",
  },
  {
    name: "InfraLens",
    href: "/infralens",
  },
  {
    name: "AI-InspectX",
    href: "/ai-inspectx",
  },
  {
    name: "IntelliExtract",
    href: "/intelliextract",
  },
  {
    name: "Leads Portal",
    href: "/leadsportal",
  },
  {
    name: "Inventory Management",
    href: "/inventory-management",
  },
  {
    name: "Real ERP",
    href: "/real-erp",
  },
  {
    name: "Infrasecure",
    href: "/infrasecure",
  }
];

const segmentItems = [
  {
    name: "MedTech",
    href: "/medtech",
  },
  {
    name: "Construction",
    href: "/construction",
  },
  {
    name: "BFSI",
    href: "/bfsi",
  },
  {
    name: "Logistics",
    href: "/logistics",
  },
  {
    name: "Enterprise SaaS",
    href: "/enterprise-saas",
    children: industriesItems.filter(
      (item) =>
        item.href !== "/bfsi-software-development" &&
        item.href !== "/logistics-software-development" &&
        item.href !== "/fintech-software-development"
    ),
  },
];

const resourceItems = [
  {
    name: "Tech Partnership",
    href: "/partnership",
  },
  {
    name: "News",
    href: "/news",
  },
  {
    name: "Blog",
    href: "/blog",
  },
  {
    name: "Thought Leadership",
    href: "/thought-leadership",
  },
  {
    name: "Client Testimonial",
    href: "/testimonials",
  },
]

const coeItems = [
  {
    name: "QA Engineering",
    href: "/quality-engineering-services",
  },
  {
    name: "Cloud Computing",
    href: "/cloud-computing-solutions",
  },
  {
    name: "Solutions Architecture ",
    href: "/system-design-architecture",
  },
  {
    name: "UI/UX Design",
    href: "/ui-ux-design-services",
  },
  {
    name: "Artificial Intelligence",
    href: "/artificial-intelligence-consulting",
  },
  {
    name: "Digital Transformation  ",
    href: "/digital-transformation-services",
  },
  {
    name: "Data Analytics & BI",
    href: "/bi-data-analytics",
  },
  {
    name: "Software Security Testing ",
    href: "/ai-software-testing-services",
  },
]
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Mobile dropdown states
  const [portfolioOpen, setPortfolioOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [technologiesOpen, setTechnologiesOpen] = useState(false);
  const [industriesOpen, setIndustriesOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [orphanOpen, setOrphanOpen] = useState(false);
  const [acceleratorOpen, setAcceleratorOpen] = useState(false);
  const [coeOpen, setCoeOpen] = useState(false);
  const [segmentsOpen, setSegmentsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobileMenu = () => {
    setMenuOpen(false);
    setPortfolioOpen(false);
    setServicesOpen(false);
    setTechnologiesOpen(false);
    setAcceleratorOpen(false);
    setIndustriesOpen(false);
    setAboutOpen(false)
    setResourcesOpen(false);
    setCoeOpen(false);
    setSegmentsOpen(false);
  };

  // Create a wrapper function for navigation links to close menu after click
  const handleNavigationClick = (callback) => {
    closeMobileMenu();
    if (callback) callback();
  };

  // Ensure only one dropdown is open at a time
  const toggleDropdown = (dropdown) => {
    setPortfolioOpen(dropdown === "portfolio" ? !portfolioOpen : false);
    setAboutOpen(dropdown === "about" ? !aboutOpen : false);
    setIndustriesOpen(dropdown === "industries" ? !industriesOpen : false);
    setServicesOpen(dropdown === "services" ? !servicesOpen : false);
    setTechnologiesOpen(dropdown === "technologies" ? !technologiesOpen : false);
    setAcceleratorOpen(dropdown === "accelerator" ? !acceleratorOpen : false);
    setResourcesOpen(dropdown === "resources" ? !resourcesOpen : false);
    setCoeOpen(dropdown === "coe" ? !coeOpen : false);
    setSegmentsOpen(dropdown === "segments" ? !segmentsOpen : false);
  };
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden"; // lock scroll
      document.body.classList.add("mobile-nav-open");
    } else {
      document.body.style.overflow = "auto"; // unlock scroll
      document.body.classList.remove("mobile-nav-open");
    }

    return () => {
      document.body.style.overflow = "auto"; // cleanup
      document.body.classList.remove("mobile-nav-open");
    };
  }, [menuOpen]);

  return (
    <div className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled ? "bg-white/80 backdrop-blur-md" : "bg-white"}`}>
      {/* Navbar */}
      <div className="navbar sm:px-5 sm:py-5 bg-transparent relative">
        <div className="navbar-start w-full lg:w-auto flex justify-between">
          {/* Logo */}
          <Link href="/" className="2xl:w-[152px] w-[130px] h-[60px] flex items-center ml-3 md:ml-0">
            <Image src="/logo.svg" alt="Seasia Infotech" width={152} height={100} style={{ objectFit: "contain" }} priority />
          </Link>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="btn btn-ghost lg:mr-2 lg:hidden"
            aria-label="Toggle Menu"
          >
            {menuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16m-7 6h7"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Desktop Nav */}

        {/* Desktop Contact */}
        <div className="navbar-end hidden lg:flex ml-auto min-h-[60px] items-center">
          <div className="hidden lg:flex relative 2xl:mr-20 mr-10">
            <ul className="main-nav flex items-center 2xl:gap-16 xl:gap-8 gap-6 px-0">
              {/* <ServicesDropdown title="Our Segments" items={segmentItems} /> */}
              <Link href="/case-study" className="cursor-pointer 2xl:text-[17px] text-[14px] font-semibold hover:scale-105 hover:text-blue-500 transition-all duration-300 whitespace-nowrap  "
              >Case Studies</Link>
              {/* <ServicesDropdown title="Portfolio" items={portfolioItems} titleHref="/portfolio" /> */}
              <ServicesDropdown title="Services" items={serviceItems} />
              <ServicesDropdown title="Technologies" items={techItems} />
              <ServicesDropdown title="COE" items={coeItems} />
              <ServicesDropdown title="Accelerators" items={acceleratorItems} />
              <ServicesDropdown title="Industries" items={industriesItems} titleHref="/industries" />
              <ServicesDropdown title="Resources" items={resourceItems} />
            </ul>
          </div>
          <Link href="/contact" className="btn btn-primary 2xl:px-5 px-2 2xl:text-lg text-sm">
            <span aria-hidden="true">
              <BtnArrow />
            </span>
            Contact us
          </Link>
        </div>
      </div>

      {/* Mobile Menu Backdrop */}
      {menuOpen && <div className="fixed inset-0 lg:hidden z-40" onClick={closeMobileMenu} />}

      {/* Mobile Menu */}
      <div className={`absolute top-full left-0 w-full bg-linear-to-b from-white to-gray-50/80 backdrop-blur-xl shadow-2xl overflow-hidden transition-all duration-500 ease-in-out lg:hidden border-t-2 border-blue-100 z-50 ${menuOpen ? "h-[100vh] opacity-100 visible" : "max-h-0 opacity-0 invisible"}`}>
        <div className="p-5 flex flex-col gap-3 h-[90vh] overflow-y-auto scrollbar-thin scrollbar-thumb-blue-300 scrollbar-track-gray-100">
          {/* <DropdownMobile title="Our Segments" isOpen={segmentsOpen} setIsOpen={() => toggleDropdown("segments")} items={segmentItems} closeMenu={closeMobileMenu} /> */}
          <DropdownMobile title="Case Studies" isOpen={portfolioOpen} setIsOpen={() => toggleDropdown("portfolio")} items={portfolioItems} closeMenu={closeMobileMenu} />
          <DropdownMobile title="Services" isOpen={servicesOpen} setIsOpen={() => toggleDropdown("services")} categories={serviceItems.categories} closeMenu={closeMobileMenu} />
          <DropdownMobile title="Technologies" isOpen={technologiesOpen} setIsOpen={() => toggleDropdown("technologies")} items={techItems} closeMenu={closeMobileMenu} />
          <DropdownMobile title="COE" isOpen={coeOpen} setIsOpen={() => toggleDropdown("coe")} items={coeItems} closeMenu={closeMobileMenu} />
          <DropdownMobile title="Accelerators" isOpen={acceleratorOpen} setIsOpen={() => toggleDropdown("accelerator")} items={acceleratorItems} closeMenu={closeMobileMenu} />
          <DropdownMobile title="Industries" isOpen={industriesOpen} setIsOpen={() => toggleDropdown("industries")} items={industriesItems} buttonHref="/industries" closeMenu={closeMobileMenu} />
          <DropdownMobile title="Resources" isOpen={resourcesOpen} setIsOpen={() => toggleDropdown("resources")} items={resourceItems} closeMenu={closeMobileMenu} />

          {/* Mobile Contact Button */}

        </div>
      </div>
    </div>
  );
}
