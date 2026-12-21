"use client"

import React, { useState, useRef, useEffect } from "react";
import PropTypes from "prop-types";
import * as style from "./primitives/common";
import Link from "next/link";

// Mock data for the case studies
const caseStudies = [
  {
    id: "ai-transformation",
    name: "AI",
    subTabs: [
      {
        id: "ai1",
        title: "Screen Damage Detection",
        image: "/images/screendamage.webp",
        features: ["AI Solution"],
        description: "AI-driven visual inspection system for automated defect detection.",
        link: "/screen-damage-detection",
      },
      // {
      //   id: "ai2",
      //   title: "Metabull AI Video Tool ",
      //   image: "/images/metabull.webp",
      //   features: ["Mobile App"],
      //   description: "Enterprise-grade AI video automation for marketing and media teams.",
      //   link: "./ai-powered-video-creation-tool",
      // },
      {
        id: "ai3",
        title: "RealEsta AI",
        image: "/images/realesta1.webp",
        features: ["AI Platform"],
        description: "An online platform to streamline child care management, enrollment, attendance tracking, and parent communication.",
        link: "./realesta-ai-real-estate-investment-platform",
      },
      {
        id: "ai4",
        title: "AI Legal DMS",
        image: "/images/legall.webp",
        features: ["Software"],
        description: "AI-powered legal document intelligence for drafting, search, and compliance.",
        link: "./ai-legal-document-management-software",
      },
      {
        id: "ai6",
        title: "AI-Powered LMS",
        image: "/images/learning.webp",
        features: ["Web App"],
        description: "Enterprise learning platform with AI-driven personalization and performance analytics.",
        link: "./ai-learning-management-system",
      },
      {
        id: "ai5",
        title: "Virtual Dressing Room App",
        image: "/images/virtual-dressing.webp",
        features: ["Web App"],
        description: "AI-enabled virtual try-on experience with advanced 3D visualization.",
        link: "./virtual-dressing-room-app",
      },
    ],
  },
  {
    id: "government",
    name: "Government",
    subTabs: [
      {
        id: "gov-portal",
        title: "Government Portal",
        image: "/images/casestudies/homepage-casestudy/govt-category1.webp",
        features: ["Web App"],
        description:
          "Secure e-governance platform digitizing admission scrutiny, regulatory approvals, grievance resolution, and institutional administration.",
        link: "./government-portal-development",
      },
      {
        id: "government-election-management",
        title: "Election Management System",
        image: "/images/electionmgmt.webp",
        features: ["Web Platform"],
        description: "Secure election operations platform with end-to-end automation.",
        link: "./election-management-software",
      },
      {
        id: "government-disaster-management",
        title: "Disaster Management System",
        image: "/images/disastermgmt.webp",
        features: ["Web Platform"],
        description: "Mission-critical emergency response platform with real-time coordination.",
        link: "./",
      },
      {
        id: "government-dmv-software",
        title: "DMV Software",
        image: "/images/dmv5.webp",
        features: ["Web Platform"],
        description: "Government-grade workflow automation for licensing and registration.",
        link: "./dmv-software",
      },
      {
        id: "government-child-care-management",
        title: "Child Care Management",
        image: "/images/child1.webp",
        features: ["Web Platform"],
        description: "Enterprise childcare operations platform for administration and billing.",
        link: "./child-care-management-software",
      },
      {
        id: "government-gis-mapping",
        title: "Gis Mapping Software ",
        image: "/images/pipeline.webp",
        features: ["Software"],
        description: "Enterprise GIS platform with advanced geospatial visualization.",
        link: "./online-gis-mapping-software",
      },
    ],
  },
  {
    id: "healthcare",
    name: "Healthcare",
    subTabs: [
      {
        id: "hc-telehealth",
        title: "Telehealth Platform",
        image: "/images/casestudies/homepage-casestudy/healthcare-category1.webp",
        features: ["Web App"],
        description:
          "Virtual healthcare solution connecting patients and clinicians through video consultations, prescriptions, and diagnostic services.",
        link: "./telehealth-consultation-platform-development",
      },
      {
        id: "hc-therapeutic",
        title: "Digital Therapeutic App",
        image: "/images/casestudies/homepage-casestudy/healthcare-category2.webp",
        features: ["Mobile App"],
        description:
          "Clinically guided CBT application supporting mental health treatment through structured therapy and personalized progress tracking.",
        link: "./digital-therapeutic-cbt-app-development",
      },
      {
        id: "hc-aesthetic",
        title: "Aesthetic Practice Management Software",
        image: "/images/casestudies/homepage-casestudy/healthcare-category3.webp",
        features: ["Software"],
        description:
          "Integrated clinical management system simplifying patient records, appointments, billing, and aesthetic care workflows.",
        link: "./aesthetic-practice-management-system",
      },
      {
        id: "hc-claims",
        title: "Claims Management Platform",
        image: "/images/casestudies/homepage-casestudy/healthcare-category4.webp",
        features: ["Web App"],
        description:
          "Automated insurance claims ecosystem supporting multi-payer adjudication, settlements, and streamlined benefits administration.",
        link: "./claims-management-platform-modernization",
      },
      {
        id: "hc-medication",
        title: "Medication History & EHR Integration Platform",
        image: "/images/casestudies/homepage-casestudy/healthcare-category5.webp",
        features: ["Healthcare Software"],
        description:
          "Interoperable healthcare solution ensuring accurate medication histories, seamless EHR connectivity, and safer prescription reconciliation.",
        link: "./medication-history-ehr-integration",
      },
      {
        id: "hc-patient-info",
        title: "AI Patient Information System",
        image: "/images/casestudies/homepage-casestudy/healthcare-category6.webp",
        features: ["AI Software"],
        description:
          "AI-enabled clinical intelligence solution providing contextual patient insights and instant access to medical records.",
        link: "./ai-patient-information-system",
      },
      {
        id: "hc-mental",
        title: "Mental Health App",
        image: "/images/casestudies/homepage-casestudy/healthcare-category7.webp",
        features: ["Mobile App"],
        description:
          "Bilingual school wellness platform offering guided mindfulness sessions, age-specific learning, and student progress tracking.",
        link: "./school-mental-health-platform",
      },
      {
        id: "hc-device",
        title: "Medical Device Testing Platform",
        image: "/images/casestudies/homepage-casestudy/healthcare-category8.webp",
        features: ["QA Services"],
        description:
          "Specialized quality assurance across medical device software, strengthening clinical reliability, regulatory readiness, and patient safety.",
        link: "./medical-device-software-testing",
      },
      {
        id: "healthcare5",
        title: "Cardio App",
        image: "/images/cardio-app.webp",
        features: ["Mobile App"],
        description:
          "Digital heart-health platform with continuous monitoring and insights.",
        link: "./cardio-app-development",
      },

    ],
  },
  {
    id: "edtech",
    name: "Edtech",
    subTabs: [
      {
        id: "ed-quiz",
        title: "AI Quiz App",
        image: "/images/casestudies/homepage-casestudy/edtech-category1.webp",
        features: ["Mobile App"],
        description:
          "Gamified learning application featuring AI-powered assistance, multilingual quizzes, interactive challenges, and personalized rewards.",
        link: "./ai-quiz-app-development",
      },
      {
        id: "ed-teachercool",
        title: "TeacherCool LMS Platform",
        image: "/images/casestudies/homepage-casestudy/edtech-category2.webp",
        features: ["LMS Software"],
        description:
          "Scalable e-learning ecosystem unifying course delivery, student engagement, instructor monetization, assessments, and certifications.",
        link: "./lms-development-teachercool",
      },
      {
        id: "edtech1",
        title: "Law Library Software",
        image: "/images/online-law-library.webp",
        features: ["Software"],
        description:
          "Secure digital law library with advanced search and case intelligence.",
        link: "./online-law-library-software",
      },
      {
        id: "edtech2",
        title: "AI-Powered LMS",
        image: "/images/learning.webp",
        features: ["Web App"],
        description:
          "Enterprise learning platform with AI-driven personalization and performance analytics.",
        link: "./ai-learning-management-system",
      },
      {
        id: "edtech3",
        title: "SpellQuiz",
        image: "/images/spellquiz.webp",
        features: ["Web App"],
        description:
          "Adaptive learning platform for scalable vocabulary development.",
        link: "./vocabulary-builder-app",
      },
    ],
  },
  {
    id: "ev",
    name: "EV",
    subTabs: [
      {
        id: "ev1",
        title: "E-Scooter App",
        image: "/images/escooter.webp",
        features: ["Mobile App"],
        description:
          "Intelligent mobility platform with real-time tracking and IoT integration.",
        link: "./escooter-app-development",
      },
      {
        id: "ev2",
        title: "BetterFleet Platform",
        image: "/images/betterfleet.webp",
        features: ["Web Platform"],
        description:
          "Intelligent fleet management with telematics and route optimization.",
        link: "./better-fleet-platform",
      },

    ],
  },
  {
    id: "security-testing",
    name: "Security Testing",
    subTabs: [
      {
        id: "st1",
        title: "Security Assessment",
        image: "/images/app-sec.webp",
        features: ["Web Platform"],
        description:
          "Comprehensive application security and vulnerability assessment services.",
        link: "./mesusu-app-security-assessment",
      },
      {
        id: "st2",
        title: "Artha Wellness App",
        image: "/images/artha-wellness.webp",
        features: ["Mobile App"],
        description:
          "Integrated wellness platform for bookings, memberships, and consultations.",
        link: "./wellness-booking-app",
      },
      {
        id: "st3",
        title: "Medication History & EHR Integration Platform",
        image: "/images/casestudies/homepage-casestudy/healthcare-category5.webp",
        features: ["Healthcare Software"],
        description:
          "Interoperable healthcare solution ensuring accurate medication histories, seamless EHR connectivity, and safer prescription reconciliation.",
        link: "./medication-history-ehr-integration",
      },

    ],
  },
  {
    id: "real-estate",
    name: "Real Estate",
    subTabs: [
      {
        id: "re1",
        title: "Mainstreet - Rental Management ERP",
        image: "/images/mainstreet.webp",
        features: ["ERP System"],
        description:
          "Enterprise property management ERP for leasing and tenant operations.",
        link: "./real-estate-erp-software",
      },
      {
        id: "re2",
        title: "Elocations Real Estate App",
        image: "/images/elocation1.webp",
        features: ["Mobile App"],
        description:
          "Intelligent real estate discovery with geo-driven insights.",
        link: "./elocations-real-estate-app",
      },
      {
        id: "re3",
        title: "RealEsta AI",
        image: "/images/realesta.webp",
        features: ["AI Platform "],
        description:
          "AI-enabled real estate intelligence platform with predictive insights.",
        link: "./realesta-ai-real-estate-investment-platform",
      },

    ],
  },
  {
    id: "bfsi",
    name: "BFSI",
    subTabs: [
      {
        id: "re1",
        title: "Claims Management Platform",
        image: "/images/casestudies/homepage-casestudy/healthcare-category4.webp",
        features: ["Web App"],
        description:
          "Automated insurance claims ecosystem supporting multi-payer adjudication, settlements, and streamlined benefits administration.",
        link: "./claims-management-platform-modernization",
      },
      {
        id: "re2",
        title: "Enterprise Tiger – Debt Recovery",
        image: "/images/sumeru.webp",
        features: ["Web Platform"],
        description:
          "Debt recovery automation platform with analytics-driven workflows.",
        link: "./enterprise-tiger",
      },

    ],
  },
  {
    id: "mobile",
    name: "Mobile App",
    subTabs: [
      {
        id: "ma1",
        title: "BSA Drone App",
        image: "/images/bsa-drone.webp",
        features: ["Web App"],
        description:
          "A secure enterprise mobile app for live drone telemetry, automated mission insights, and control.",
        link: "./bsa-drone-application",
      },
      {
        id: "ma2",
        title: "BiFoot – Bike Riding App",
        image: "/images/bifoot.webp",
        features: ["Mobile App "],
        description:
          "Connected cycling platform with GPS intelligence and performance metrics.",
        link: "./bike-riding-app",
      },
      {
        id: "ma3",
        title: "Event Booking App",
        image: "/images/event-mgmt.webp",
        features: ["Mobile App "],
        description:
          "Scalable event management platform with scheduling and ticketing.",
        link: "./event-booking-app",
      },
      {
        id: "ma4",
        title: "TrackNinja Motorsport",
        image: "/images/trackninja.webp",
        features: ["Web App"],
        description:
          "High-performance motorsport analytics platform with data-driven rider insights.",
        link: "./trackninja-motorsport-app",
      },
      {
        id: "ma5",
        title: "Gifting App",
        image: "/images/gifting1.webp",
        features: ["Mobile App"],
        description:
          "Personalized gifting ecosystem with curated experiences and vendor integration.",
        link: "./gifting-app-development",
      },
      {
        id: "ma6",
        title: "Cardio App",
        image: "/images/cardio-app.webp",
        features: ["Mobile App"],
        description:
          "Digital heart-health platform with continuous monitoring and insights.",
        link: "./cardio-app-development",
      },

    ],
  },
  {
    id: "ui",
    name: "UIUX",
    subTabs: [
      {
        id: "ma1",
        title: "Rate My Coach Web Development",
        image: "/images/rate-my-coach.webp",
        features: ["Web App"],
        description:
          "Professional coaching evaluation platform with trusted insights.",
        link: "./rate-my-coach-web-development",
      },
      {
        id: "ma2",
        title: "Co-Working Space Web",
        image: "/images/dublin-coworking.webp",
        features: ["Web Platform"],
        description:
          "Enterprise workspace management with bookings and membership orchestration.",
        link: "./coworking-space-web-development",
      },

    ],
  },
  {
    id: "logistics",
    name: "Logistics",
    subTabs: [
      {
        id: "log-platooning",
        title: "Truck Platooning Platform",
        image: "/images/casestudies/homepage-casestudy/logistic-category1.webp",
        features: ["Automotive Software"],
        description:
          "Autonomous freight coordination solution enabling synchronized truck convoys, real-time monitoring, and safer highway operations.",
        link: "./autonomous-truck-platooning-platform",
      },
      {
        id: "log-freight",
        title: "Electric Freight Platform",
        image: "/images/casestudies/homepage-casestudy/logistic-category2.webp",
        features: ["Web Platform"],
        description:
          "Smart electric freight ecosystem optimizing charging reservations, fleet operations, and energy infrastructure coordination.",
        link: "./electric-freight-management-platform",
      },
      {
        id: "log-decarbon",
        title: "AI Decarbonization Platform",
        image: "/images/casestudies/homepage-casestudy/logistic-category3.webp",
        features: ["AI Software"],
        description:
          "AI-powered sustainability platform tracking transport emissions, recommending reduction strategies, and measuring environmental performance.",
        link: "./ai-powered-decarbonization-platform",
      },
      {
        id: "ma1",
        title: "Orchestro AI Chatbot",
        image: "/images/orchestro.webp",
        features: ["AI Tool"],
        description:
          "Enterprise LLM chatbot for intelligent automation and decision support.",
        link: "./orchestro-ai-llm-chatbot",
      },

    ],
  },
  {
    id: "ecommerce",
    name: "E-Commerce",
    subTabs: [
      {
        id: "ec1",
        title: "Marketplace & Auction Platform",
        image: "/images/casestudies/homepage-casestudy/ecommerce-category4.webp",
        features: ["Marketplace App"],
        description:
          "C2C marketplace with auctions, location discovery, and secure payments",
        link: "./online-marketplace-development",
      },
      {
        id: "ec2",
        title: "Real Estate Auctions",
        image: "/images/casestudies/homepage-casestudy/ecommerce-category3.webp",
        features: ["Auction Software"],
        description:
          "Enterprise asset auction platform with live bidding and payment automation.",
        link: "./real-estate-auction-platform-development",
      },
      {
        id: "ec3",
        title: "Event Ticketing Platform",
        image: "/images/casestudies/homepage-casestudy/ecommerce-category2.webp",
        features: ["Mobile App"],
        description:
          "Multi-market event ticketing with payments, digital tickets, and analytics.",
        link: "./event-ticketing-platform-development",
      },
      {
        id: "ec4",
        title: "Restaurant Operations Hub",
        image: "/images/casestudies/homepage-casestudy/ecommerce-category1.webp",
        features: ["Web App"],
        description:
          "Multi-service restaurant management platform with live orders, inventory, and automated payments.",
        link: "./restaurant-management-software-development",
      },
      {
        id: "ma1",
        title: "Uniform Builder Tool",
        image: "/images/custom-uniform.webp",
        features: ["Web App"],
        description:
          "Advanced 3D uniform customization and digital ordering experience.",
        link: "./online-uniform-builder-tool",
      },
      {
        id: "ma2",
        title: "Virtual Dressing Room",
        image: "/images/virtual-dressing.webp",
        features: ["Web App"],
        description:
          "AI-enabled virtual try-on experience with advanced 3D visualization.",
        link: "./virtual-dressing-room-app",
      },

    ],
  },
  {
      id: "communicaionMedia",
      name: "Communication & Media",
      subTabs: [
        {
          id: "cm1",
          title: "Communication App Development",
          image: "/images/portfolio/connect.jpg",
          features: ["Web Software"],
          description:
            "Enterprise communication app with real-time messaging, multi-channel engagement, and secure collaboration.",
          link: "./enterprise-communication-app-development",
        },
        {
          id: "cm2",
          title: "Creator Monetization Platform",
          image: "/images/portfolio/fanbucs.jpg",
          features: ["Web Software"],
          description:
            "Creator economy platform with wallet payments, multi-currency support, and subscription monetization.",
          link: "./creator-monetization-platform-development",
        },
         {
          id: "cm3",
          title: "Swrahan Astrology Numerology Platform",
          image: "/images/portfolio/swrahan.jpg",
          features: ["Web Software"],
          description:
            "Spiritual wellness platform for astrology, numerology, and Vastu consultation bookings.",
          link: "./swrahan-astrology-numerology-platform",
        },
         {
          id: "cm4",
          title: "AI Powered Journaling Platform",
          image: "/images/portfolio/driftLens.jpg",
          features: ["AI Tool"],
          description:
            "AI-driven platform transforming personal reflections into cognitive insights and visualization dashboards.",
          link: "./ai-powered-journaling-platform-development",
        },
      ],
    },
];

const HomecaseStudies = () => {
  // "All" tab case studies - curated list
  const allTabSubTabs = [
    {
      id: "all-election-management",
      title: "Election Management Software",
      image: "/images/electionmgmt.webp",
      features: ["Web Platform"],
      description: "Secure election operations platform with end-to-end automation.",
      link: "./election-management-software",
    },
    {
      id: "all-screen-damage",
      title: "Screen Damage Detection Software",
      image: "/images/screendamage.webp",
      features: ["AI Solution"],
      description: "AI-driven visual inspection system for automated defect detection.",
      link: "./screen-damage-detection",
    },
    {
      id: "all-ai-real-estate",
      title: "RealEsta AI",
      image: "/images/realesta.webp",
      features: ["AI Platform"],
      description: "AI-enabled real estate intelligence platform with predictive insights.",
      link: "./realesta-ai-real-estate-investment-platform",
    },
    {
      id: "all-dmv-software",
      title: "DMV Software",
      image: "/images/dmv5.webp",
      features: ["Web Platform"],
      description: "Government-grade workflow automation for licensing and registration.",
      link: "./dmv-software",
    },
    {
      id: "all-bsa-drone",
      title: "BSA Drone App",
      image: "/images/bsa-drone.webp",
      features: ["Web App"],
      description: "A secure enterprise mobile app for live drone telemetry, automated mission insights, and control.",
      link: "./bsa-drone-application",
    },
    {
      id: "all-escooter",
      title: "E-scooter App Development",
      image: "/images/escooter.webp",
      features: ["Mobile App"],
      description: "Intelligent mobility platform with real-time tracking and IoT integration.",
      link: "./escooter-app-development",
    },
    {
      id: "all-betterfleet",
      title: "BetterFleet Platform",
      image: "/images/betterfleet.webp",
      features: ["Web Platform "],
      description: "Intelligent fleet management with telematics and route optimization.",
      link: "./better-fleet-platform",
    },
    {
      id: "all-sumeru",
      title: "Enterprise Tiger – Debt Recovery",
      image: "/images/sumeru.webp",
      features: ["Web Platform"],
      description: "Debt recovery automation platform with analytics-driven workflows.",
      link: "./enterprise-tiger",
    },
    {
      id: "all-gis-mapping",
      title: "Gis Mapping Software ",
      image: "/images/pipeline.webp",
      features: ["Software"],
      description: "Enterprise GIS platform with advanced geospatial visualization.",
      link: "./online-gis-mapping-software",
    }
  ];



  // "All" tab configuration
  const allTab = {
    id: "all",
    name: "All",
    subTabs: allTabSubTabs
  };

  const initialTabId = "all"; // Start with "All" tab
  const initialSubTabId = "all-election-management"; // Start with "Election Management Software" as default

  const [activeTab, setActiveTab] = useState(initialTabId);
  const [activeSubTab, setActiveSubTab] = useState(initialSubTabId);

  // Refs for drag functionality
  const tabsContainerRef = useRef(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  // State for arrow visibility
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const [canScroll, setCanScroll] = useState(false);

  const currentTab = activeTab === "all" ? allTab : caseStudies.find((tab) => tab.id === activeTab);
  const currentSubTab = currentTab?.subTabs.find(
    (subTab) => subTab.id === activeSubTab
  );

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    if (tabId === "all") {
      // Set "Election Management Software" as active by default
      setActiveSubTab("all-election-management");
    } else {
      const newTab = caseStudies.find((tab) => tab.id === tabId);
      if (newTab && newTab.subTabs.length > 0) {
        setActiveSubTab(newTab.subTabs[0].id);
      }
    }
  };

  // Drag functions
  const handleMouseDown = (e) => {
    isDragging.current = true;
    startX.current = e.pageX - tabsContainerRef.current.offsetLeft;
    scrollLeft.current = tabsContainerRef.current.scrollLeft;
    tabsContainerRef.current.style.cursor = 'grabbing';
    tabsContainerRef.current.style.userSelect = 'none';
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    e.preventDefault();
    const x = e.pageX - tabsContainerRef.current.offsetLeft;
    const walk = (x - startX.current) * 2;
    tabsContainerRef.current.scrollLeft = scrollLeft.current - walk;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
    if (tabsContainerRef.current) {
      tabsContainerRef.current.style.cursor = 'grab';
      tabsContainerRef.current.style.userSelect = 'auto';
    }
  };

  const handleMouseLeave = () => {
    isDragging.current = false;
    if (tabsContainerRef.current) {
      tabsContainerRef.current.style.cursor = 'grab';
      tabsContainerRef.current.style.userSelect = 'auto';
    }
  };

  // Check scroll position and update arrow visibility
  const checkScrollPosition = () => {
    requestAnimationFrame(() => {
      const container = tabsContainerRef.current;
      if (!container) return;

      const { scrollLeft, scrollWidth, clientWidth } = container;
      const isScrollable = scrollWidth > clientWidth;
      const isAtStart = scrollLeft <= 0;
      const isAtEnd = scrollLeft + clientWidth >= scrollWidth - 1; // -1 for rounding errors

      setCanScroll(isScrollable);
      setShowLeftArrow(isScrollable && !isAtStart);
      setShowRightArrow(isScrollable && !isAtEnd);
    });
  };

  // Scroll functions
  const scrollLeftHandler = () => {
    const container = tabsContainerRef.current;
    if (container) {
      container.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const scrollRightHandler = () => {
    const container = tabsContainerRef.current;
    if (container) {
      container.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const container = tabsContainerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
      container.addEventListener('mouseup', handleMouseUp);
      container.addEventListener('mouseleave', handleMouseLeave);
      container.addEventListener('scroll', checkScrollPosition);

      // Initial check
      checkScrollPosition();

      // Check on resize
      const resizeObserver = new ResizeObserver(() => {
        checkScrollPosition();
      });
      resizeObserver.observe(container);

      return () => {
        container.removeEventListener('mousemove', handleMouseMove);
        container.removeEventListener('mouseup', handleMouseUp);
        container.removeEventListener('mouseleave', handleMouseLeave);
        container.removeEventListener('scroll', checkScrollPosition);
        resizeObserver.disconnect();
      };
    }
  }, []);

  // Enhanced styles for category tabs (scrollbar removed)
  const scrollbarStyles = `
    .custom-scrollbar::-webkit-scrollbar {
      display: none;
    }
    
    .custom-scrollbar {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
    
    /* Enhanced category tab styles */
    .category-tab {
      transition: all 0.3s ease;
      position: relative;
      overflow: hidden;
    }
    
    .category-tab::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
      transition: all 0.6s ease;
    }
    
    .category-tab:hover::before {
      left: 100%;
    }
  `;

  return (
    <div className="container mx-auto px-4 md:px-0">
      <style>{scrollbarStyles}</style>
      <div className="flex   mb-8">
        {/* Fixed "All" Tab */}
        <button
          onClick={() => handleTabClick("all")}
          className={`2xl:py-4 2xl:px-8 px-2 py-4 font-medium 2xl:text-[22px] text-base whitespace-nowrap transition-all hover:border-[#337bff] border border-transparent rounded-md duration-300 cursor-pointer min-w-[200px] category-tab flex items-center justify-center shrink-0
            ${activeTab === "all"
              ? "bg-[#337BFF] text-white shadow-md"
              : "bg-white text-gray-700 hover:bg-blue-50"
            }`}
        >
          {allTab.name}
        </button>

        {/* Scrollable Container for Other Tabs */}
        <div className="relative flex-1 overflow-hidden px-10">
          {/* Left Arrow */}
          {showLeftArrow && (
            <button
              onClick={scrollLeftHandler}
              className="absolute cursor-pointer left-1 top-1/2 -translate-y-1/2 z-10 bg-white border border-gray-200 rounded-full p-2 shadow-md hover:bg-gray-50 transition-all duration-200 hover:shadow-lg"
              aria-label="Scroll left"
            >
              <svg
                aria-hidden="true"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="#337BFF"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12.5 15L7.5 10L12.5 5"
                  stroke="./337BFF"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          )}

          {/* Right Arrow */}
          {showRightArrow && (
            <button
              onClick={scrollRightHandler}
              className="absolute cursor-pointer right-1 top-1/2 -translate-y-1/2 z-10 bg-white border border-gray-200 rounded-full p-2 shadow-md hover:bg-gray-50 transition-all duration-200 hover:shadow-lg"
              aria-label="Scroll right"
            >
              <svg
                aria-hidden="true"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="#337BFF"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M7.5 5L12.5 10L7.5 15"
                  stroke="./337BFF"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          )}

          <div
            ref={tabsContainerRef}
            className={`flex   overflow-x-auto custom-scrollbar ${canScroll ? 'mx-2' : ''
              }`}
            onMouseDown={handleMouseDown}
            style={{ cursor: 'grab' }}
          >
            {caseStudies.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab.id)}
                className={`2xl:py-4 2xl:px-8 px-2 py-4 font-medium 2xl:text-[22px] text-base whitespace-nowrap hover:border-[#337bff] border border-transparent transition-all mx-1 rounded-md flex-1 duration-300 cursor-pointer min-w-[260px] category-tab flex items-center justify-center
                ${activeTab === tab.id
                    ? "bg-[#337BFF] text-white shadow-md"
                    : "bg-white text-gray-700 hover:bg-blue-50"
                  }`}
              >
                {tab.name}
              </button>
            ))}
          </div>
        </div>
      </div>
      {/* case study section  */}
      <div className="md:gap-8 flex sm:min-h-[500px] justify-between py-5 ">
        <>
          {/* Left column (Sub-tabs) */}
          <div className=" h-auto " >
            <div className="relative w-[350px] p-4 before:content-[''] before:-z-10 before:absolute before:w-[calc(100%-20px)] before:bg-[#337BFF] before:left-0 before:top-0 before:bottom-0">
              <ul className="space-y-2">
                {currentTab?.subTabs.map((subTab) => (
                  <li
                    key={subTab.id}
                    onClick={() => setActiveSubTab(subTab.id)}
                    className={`cursor-pointer w-[360px] px-[14px] py-[15px]  flex items-center justify-between ${activeSubTab === subTab.id
                      ? "backdrop-blur-[17.5px] border border-amber-10 bg-[rgba(51,123,255,0.20)] text-white"
                      : "text-white border border-transparent hover:backdrop-blur-[17.5px]"
                      }`}
                  >
                    {subTab.title}
                    {activeSubTab === subTab.id && (
                      <span className="text-sm">
                        {/* Assuming Icons.btnArrowSmall is defined or replace with actual SVG if not */}
                        <svg aria-hidden="true" width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M0 8.5C0 10.1811 0.498516 11.8245 1.43251 13.2223C2.3665 14.6202 3.69402 15.7096 5.24719 16.353C6.80036 16.9963 8.50943 17.1646 10.1583 16.8367C11.8071 16.5087 13.3217 15.6992 14.5104 14.5104C15.6992 13.3217 16.5087 11.8071 16.8367 10.1583C17.1646 8.50943 16.9963 6.80036 16.353 5.24719C15.7096 3.69402 14.6202 2.3665 13.2223 1.43251C11.8245 0.498516 10.1811 0 8.5 0C6.24641 0.00243743 4.08581 0.898753 2.49228 2.49228C0.898753 4.08581 0.00243743 6.24641 0 8.5ZM10.2956 4.45754L12.8357 6.99762C13.0331 7.19495 13.1896 7.42923 13.2964 7.68707C13.4033 7.94491 13.4582 8.22126 13.4582 8.50035C13.4582 8.77944 13.4033 9.0558 13.2964 9.31364C13.1896 9.57148 13.0331 9.80575 12.8357 10.0031L10.2956 12.5425L10.2779 12.5595C10.2116 12.627 10.1325 12.6805 10.0452 12.717C9.9579 12.7534 9.86417 12.772 9.76957 12.7716C9.67496 12.7712 9.58139 12.7519 9.49438 12.7147C9.40736 12.6776 9.32867 12.6234 9.26294 12.5554C9.19721 12.4873 9.14578 12.4068 9.11169 12.3186C9.07759 12.2303 9.06151 12.1361 9.06441 12.0416C9.06731 11.947 9.08912 11.854 9.12856 11.768C9.168 11.682 9.22427 11.6048 9.29404 11.5409L11.6266 9.20833L4.25 9.21329C4.06214 9.21329 3.88197 9.13866 3.74913 9.00582C3.61629 8.87299 3.54167 8.69282 3.54167 8.50496C3.54167 8.31709 3.61629 8.13693 3.74913 8.00409C3.88197 7.87125 4.06214 7.79662 4.25 7.79662L11.6259 7.79167L9.29404 5.45912C9.22639 5.39378 9.17242 5.31562 9.1353 5.2292C9.09818 5.14278 9.07864 5.04984 9.07782 4.95578C9.077 4.86173 9.09493 4.76846 9.13054 4.68141C9.16616 4.59436 9.21875 4.51527 9.28526 4.44876C9.35177 4.38225 9.43085 4.32966 9.51791 4.29404C9.60496 4.25843 9.69823 4.2405 9.79228 4.24132C9.88633 4.24214 9.97928 4.26168 10.0657 4.2988C10.1521 4.33593 10.2303 4.38989 10.2956 4.45754Z" fill="./337BFF" />
                        </svg>

                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right column (Image and Content) */}
          <div className=" h-auto  2xl:w-[725px] w-[600px]">
            {currentSubTab && (
              <div
                key={currentSubTab.id}
                className=" bg-no-repeat bg-cover md:h-full w-full flex items-center"
                style={{
                  backgroundImage: `url(${currentSubTab.image})`,
                  backgroundPosition: "center",
                }}
              >
                <div>
                  <div className="content-div bg-white/80 shadow-[0_4px_54px_0_rgba(0,0,0,0.05)] -ml-[50%]   backdrop-blur-[10.5px] p-10  w-full md:w-3/2 max-w-full 2xl:max-w-[60%] "
                  >
                    <h4 className="!font-[600] sm:!max-w-[90%] mb-6">{currentSubTab.title}</h4>
                    <div className="my-4">
                      {currentSubTab.features.map((feature, index) => (
                        <span
                          key={index}
                          className="rounded-[100px] border border-[#AEAEAE] p-3 text-[16px] font-medium me-2 "
                        >
                          {feature}
                        </span>
                      ))}
                    </div>

                    <p className="my-5 sm:max-w-[96%]">{currentSubTab.description}</p>

                    <Link href={currentSubTab.link} target="_blank" className="font-[600] text-primary uppercase">
                      Case Study Details
                    </Link>
                  </div>
                  {/* <div className="content-div -ml-[50%] p-5 w-full md:w-3/2 max-w-[300px] 2xl:max-w-[50%] text-end">
                    <Link href="/case-studies" className="inline-flex items-center gap-2 bg-[#337BFF] text-white font-medium px-5 py-3 transition-all">
                      Read More
                      <Icons.BtnArrow />
                    </Link>
                  </div> */}
                </div>
              </div>
            )}
          </div>
        </>
      </div>

    </div>
  );
};

export default HomecaseStudies;
