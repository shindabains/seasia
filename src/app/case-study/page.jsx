"use client";

import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import Dropdown from "../components/SelectDropdown.jsx";
import { Search, ArrowRight, ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  portfolioIndustryMap,
  portfolioServiceMap,
} from "../components/PortfolioMap.js";
import { greensightCard } from "./greensightCard";
import { empowerCard } from "./empowerCard";
import { platooningCard } from "./platooningCard";

// Add new case studies at the top of this list so they appear first on the page.
const PROJECTS = [
  platooningCard,
  empowerCard,
  greensightCard,
  {
    title: "Medical Device Software Testing & QA",
    description:
      "Independent software assurance across four BD medical device platforms, backed by 17 years of collaboration and end-to-end testing.",
    image: "/images/casestudies/medical-device-card-img.webp",
    technology: "Medical Devices",
    industry: ["Software Testing"],
    tags: ["C#", "TCP/IP", "API Testing", "Database Testing", "Integration Testing"],
    href: "medical-device-software-testing",
  },
  {
    title: "School Mental Health Platform",
    description:
      "Seasia developed a bilingual mindfulness platform for students from pre-kindergarten through high school, featuring guided sessions, progress tracking, and engagement analytics.",
    image: "/images/casestudies/mental-health-card-img.webp",
    technology: "Mental Health",
    industry: ["Healthcare", "Education"],
    tags: ["React", "React Native", "Node.js", "MongoDB", "PostgreSQL"],
    href: "school-mental-health-platform",
  },
  {
    title: "Telehealth Consultation Platform Development",
    description:
      "Seasia developed a cross-platform telehealth app connecting patients and doctors through chat, audio, and video consultations, with digital prescriptions and integrated lab and pharmacy workflows.",
    image: "/images/casestudies/telehealth-card-img.webp",
    technology: "Healthcare",
    industry: ["Telehealth", "Mobile App Development"],
    tags: ["React Native", "JavaScript", "Agora", "Google Fit"],
    href: "telehealth-consultation-platform-development",
  },
  {
    title: "Medical Association Member Platform",
    description:
      "Supporting a 25,000-member medical association with reliable subscription management, database operations, and digital content delivery for over a decade.",
    image: "/images/casestudies/member-medical-card.webp",
    technology: "Healthcare",
    industry: ["Membership Platform"],
    tags: ["Adobe Experience Manager", "AdvantageCS", "SQL Server"],
    href: "medical-association-member-platform",
  },
  {
    title: "Medication History Integration – DrFirst",
    description:
      "Seasia validated multi-source medication data aggregation, EHR integrations, and automated UI and API testing to improve medication data accuracy and reliability.",
    image: "/images/casestudies/medication-card-image.webp",
    technology: "Healthcare IT",
    industry: ["Medication Management", "EHR Integration"],
    tags: [
      "Selenium",
      "Serenity",
      "Rest Assured",
      "JMeter",
      "Jenkins",
      "Java",
    ],
    href: "medication-history-ehr-integration",
  },
  {
    title: "Digital Therapeutic Development",
    description:
      "Engineered a UKCA-marked digital therapeutic delivering structured CBT for anxiety, with clinical screening, crisis support, and WCAG 2.1 AA accessibility.",
    image: "/images/casestudies/therapeutic-card-img.webp",
    technology: "Digital Therapeutics",
    industry: ["Healthcare IT", "Mental Health", "Regulated Medical Software"],
    tags: [
      "React Native",
      "JavaScript",
      "Node.js",
      "AWS Cognito",
      "Google Dialogflow",
      "Firebase Analytics",
      "Text-to-Speech",
      "iOS",
      "Android",
    ],
    href: "digital-therapeutic-cbt-app-development",
  },
  {
    title: "Aesthetic Practice Management System Development",
    description:
      "Built an integrated healthcare platform with automated EDI claims processing, eClinicalWorks integration, care management, telehealth, and membership billing.",
    image: "/images/casestudies/apms-card-img-new.webp",
    technology: "Healthcare IT",
    industry: ["Practice Management", "Revenue Cycle Management"],
    tags: [
      "Microsoft Azure",
      "Microservices Architecture",
      "X12 EDI",
      "HL7 v2",
      "FHIR",
      "Stripe",
      "eClinicalWorks Integration",
      "Apple HealthKit",
    ],
    href: "aesthetic-practice-management-system",
  },
  {
    title: "AI Patient Information System Development",
    description:
      "Built an AI-powered patient information system using Microsoft Copilot and conversational search to reduce patient record retrieval time by over 60%.",
    image: "/images/casestudies/ai-patient-info.webp",
    technology: "Healthcare IT",
    industry: ["Clinical AI", "Medical Technology"],
    tags: [
      "Microsoft Azure",
      "Microsoft Copilot",
      "AI Chatbot",
      "NLP",
      "Power BI",
      "CRM Integration",
      "SNOMED CT",
      "RxNorm",
      "NDC",
    ],
    href: "ai-patient-information-system",
  },
  {
    title: "Claims Management & Adjudication Platform Modernization",
    description:
      "Modernized Quikcard’s claims platform with microservices, automated adjudication, payments, and AI-assisted fraud detection.",
    image: "/images/casestudies/claim-benefits-card.webp",
    technology: "Healthcare IT",
    industry: [
      "Claims Management",
      "Insurance Technology",
    ],
    tags: [
      "Java",
      "Spring Boot",
      "Microservices",
      "Angular",
      "Oracle 19c",
      "REST APIs",
    ],
    href: "claims-management-platform-modernization",
  },
  {
    title: "Real Estate Auction Platform Development",
    description:
      "Built a real-time auction platform for commercial properties and assets with live bidding, proxy bidding, payments, and auction automation.",
    image: "/images/portfolio/realEstate.jpg",
    technology: "PropTech",
    industry: ["Real Estate"],
    tags: ["React", "Node.js", "TypeScript", "MongoDB", "Socket.io"],
    href: "real-estate-auction-platform-development",
  },
  {
    title: "Family Health Records App Development",
    description:
      "Built a digital health platform for managing family health records, medications, appointments, health tracking, and secure medical information sharing.",
    image: "/images/healthcare.webp",
    technology: "Digital Health",
    industry: ["HealthTech", "Healthcare"],
    tags: ["Swift", "Kotlin", "Node.js", "PostgreSQL", "MongoDB", "AWS"],
    href: "family-health-records-app-development",
  },
  {
    title: "Restaurant Management Software Development",
    description:
      "Built a multi-service restaurant management platform with live order management, inventory, reservations, promotions, and automated payments.",
    image: "/images/casestudies/tevio-casestudy.png",
    technology: "Food & Beverage",
    industry: ["Restaurant Technology", "Logistics", "FinTech"],
    tags: ["React", "Node.js", "TypeScript", "PostgreSQL", "Redis", "Socket.io"],
    href: "restaurant-management-software-development",
  },
  {
    title: "Government Admissions & Regulatory Portal",
    description:
      "Centralized government portal for admissions, document verification, approvals, payments, grievances, and regulatory workflows.",
    image: "/images/casestudies/ara-card.png",
    technology: "GovTech",
    industry: ["E-Governance", "Higher Education"],
    tags: ["React", "Node.js", "TypeScript", "PostgreSQL", "Keycloak", "Google Cloud"],
    href: "government-portal-development",
  },
  {
    title: "Multi-Location Truck Parking Management Platform",
    description:
      "Centralized platform for truck parking bookings, real-time availability, occupancy management, and operations across 60+ locations.",
    image: "/images/casestudies/trucklots-card.png",
    technology: "Logistics",
    industry: ["Transportation", "Truck Parking"],
    tags: ["Angular", ".NET Core", "Swift", "Kotlin", "MS SQL Server"],
    href: "truck-parking-management-software",
  },
  {
    title: "Online Marketplace & Auction Platform",
    description:
      "Cross-platform marketplace for buying, selling, trading, auctions, real-time bidding, location-based discovery, and secure payments.",
    image: "/images/casestudies/bidjone-card.png",
    technology: "Marketplace",
    industry: ["E-commerce", "Auction"],
    tags: ["Angular", "Laravel", "MySQL", "Firebase", "OpenAI API", "PayPal", "AWS"],
    href: "online-marketplace-development",
  },
  {
    title: "AI-Powered Quiz App",
    description:
      "Developed a scalable quiz platform combining AI-powered assistance, gamification, multilingual content, and adaptive learning.",
    image: "/images/casestudies/quizapp-card.png",
    technology: "EdTech",
    industry: "Gamified Learning",
    tags: ["React Native", "Node.js", "TypeScript", "MongoDB", "Google Gemini"],
    href: "ai-quiz-app-development",
  },
  {
    title: "Multi-Market Event Ticketing Platform",
    description:
      "Built a scalable event ticketing platform for event management, multi-market payments, digital tickets, promotions, and analytics.",
    image: "/images/casestudies/venivibe-casestudy.png",
    technology: "EventTech",
    industry: "Entertainment",
    tags: ["React.js", "Node.js", "React Native", "PostgreSQL", "AWS"],
    href: "event-ticketing-platform-development",
  },
  {
    title: "AI-Powered Fintech Payment Platform",
    description:
      "Built an AI-powered fintech platform for product discovery, digital payments, financing, and retailer enablement.",
    image: "/images/portfolio/ai-powered-fintech-payment-platform.jpg",
    technology: "Fintech",
    industry: "RetailTech",
    tags: ["React.js", " Node.js", "TypeScript", "REST APIs", "AWS"],
    href: "ai-powered-fintech-payment-platform",
  },
  {
    title: "AI Sales Ecosystem Platform",
    description:
      "Built an AI-powered sales platform for sales intelligence, proposal automation, partner management, and revenue insights.",
    image: "/images/portfolio/ai-powered-sales-ecosystem-platform.jpg",
    technology: "AI Platform",
    industry: "SalesTech",
    tags: ["React.js", " Node.js", "TypeScript", "Generative AI", "AI Agents", "AWS"],
    href: "ai-powered-sales-ecosystem-platform",
  },
  {
    title: "CYGNI Energy – Solar & Battery App",
    description:
      "Developed a smart renewable energy application for solar installation tracking, battery monitoring, and real-time operational visibility.",
    image: "/images/portfolio/solarBattery.jpg",
    technology: "App Dev",
    industry: "Renewable Energy",
    tags: ["Flutter ", "Kotlin", "BLE", "IoT", "Firebase"],
    href: "solar-and-battery-management-app-development",
  },
  {
    title: "AI Powered Journaling Platform Development",
    description:
      "Built an AI-driven introspection platform that transforms personal reflections into cognitive insights through behavioral pattern analysis, journaling intelligence, and visualization dashboards.",
    image: "/images/portfolio/driftLens.jpg",
    technology: "AI Introspection Technology",
    industry: "",
    tags: ["Node.js", " Express.js", "MongoDB", "Tailwind CSS", "Azure Blob Storage"],
    href: "ai-powered-journaling-platform-development",
  },
  {
    title: "Swrahan Astrology Numerology Platform",
    description:
      "Developed a conversion-focused spiritual wellness platform enabling users to explore astrology, numerology, and Vastu services while booking personalized consultations and purchasing reports online.",
    image: "/images/portfolio/swrahan.jpg",
    technology: "Web Software",
    industry: "Spritual Wellness",
    tags: ["Laravel", "PHP", "MySQL", "Javascript", "Razorpay"],
    href: "swrahan-astrology-numerology-platform",
  },
  {
    title: "AI Sales Intelligence Platform",
    description:
      "Developed a scalable AI-driven sales intelligence platform with predictive analytics, automated email sequences, CRM workflows, and geo-based market heatmaps for route-driven service industries.",
    image: "/images/portfolio/commander.jpg",
    technology: "Software",
    industry: "Logistics",
    tags: ["React Js", "Node Js", "Gmail API", "AWS", "Azure", "GCP"],
    href: "ai-sales-intelligence-platform-development",
  },
  {
    title: "LegalTech Community Platform",
    description:
      "Developed a scalable lawyer collaboration web application with threaded discussions, document sharing, real-time messaging, advanced search, and modular architecture for secure legal networking.",
    image: "/images/portfolio/servist.jpg",
    technology: "Software",
    industry: "LegalTech",
    tags: ["React.js", "TypeScript", "Tailwind Css"],
    href: "legal-community-platform-development",
  },
  {
    title: "Creator Monetization Platform",
    description:
      "Built a scalable creator economy platform with wallet-based payments, multi-currency support, subscription monetization, and compliance-ready payment architecture.",
    image: "/images/portfolio/fanbucs.jpg",
    technology: "Web Software",
    industry: "Fintech",
    tags: ["React.js", "TypeScript", "Node Js", "Express"],
    href: "creator-monetization-platform-development",
  },
  {
    title: "Enterprise Communication App Development",
    description:
      "Built robust enterprise communication solutions with real-time messaging, multi-channel engagement, presence indicators, and secure collaboration features.",
    image: "/images/portfolio/connect.jpg",
    technology: "Web Software",
    industry: "Communication & Media",
    tags: ["Mongo DB", "AWS", "React Js", "Cloud"],
    href: "enterprise-communication-app-development",
  },
  {
    title: "Luxury Furniture Web - Aterliers London",
    description:
      "Developed a premium e-commerce website for Ateliers London with elegant design, rich product showcases, seamless browsing, and optimized shopping experience for high-end furniture patrons.",
    image: "/images/portfolio/alteriesLondon.jpg",
    technology: "Web Dev",
    industry: "Retail & E-commerce",
    tags: ["wordpress", "PHP", "Apache Server", "Mysql"],
    href: "luxury-furniture-website-development-ateliers-london",
  },
  {
    title: "Custom JDBC Driver Development",
    description:
      "Created high-performance custom JDBC drivers enabling seamless connectivity between applications and diverse data sources with optimized query throughput and reliability.",
    image: "/images/portfolio/jdbcDriver.jpg",
    technology: "Software",
    industry: "Fintech",
    tags: ["JDBC", "Java", "Sql"],
    href: "custom-jdbc-driver-development",
  },
  {
    title: "Enterprise-Data-Sync-Development",
    description:
      "Delivered scalable enterprise data synchronization systems with bi-directional syncing, conflict resolution, and consistency across distributed systems.",
    image: "/images/portfolio/canbrowser.jpg",
    technology: "Web App",
    industry: "Automotive",
    tags: ["Mysql", "Spring Boot", "Java"],
    href: "enterprise-data-sync-development",
  },
  {
    title: "LMS Development - Teachercool",
    description:
      "Developed TeacherCool, an interactive learning management platform with course catalogs, assessments, progress tracking, and engaging multimedia delivery.",
    image: "/images/portfolio/knowledger.jpg",
    technology: "Software",
    industry: "EdTech",
    tags: ["MongoDB", "Nodejs", "Microservices", "AWS", "Kubernetes "],
    href: "lms-development-teachercool",
  },

  {
    title: "App Security Assessment",
    description:
      "Developed and implemented comprehensive security testing, including threat scanning and vulnerability assessment for application hardening.",
    image: "/images/portfolio/me-susu.jpg",
    technology: "Testing",
    industry: "Fintech",
    tags: ["Kotlin", "Swift", "Node.js", "MongoDB"],
    href: "mesusu-app-security-assessment",
  },
  // {
  //   title: "Metabull - AI Video Creation Tool",
  //   description:
  //     "Developed an automated AI video creation platform for marketing, scripting, and media generation.",
  //   image: "/images/portfolio/metabull.jpg",
  //   technology: "AI",
  //   industry: ["Entertainment", "Media"],
  //   tags: ["React Js", "Angular"],
  //   href: "ai-powered-video-creation-tool",
  // },
  {
    title: "Rate My Coach Web Development",
    description:
      "Developed a coaching review platform with ratings, profiles, and data-driven recommendations.",
    image: "/images/portfolio/ratemyCoach.jpg",
    technology: "Web Dev",
    industry: "Sports",
    tags: ["React Js", "Laravel", "MYSQL", "MUI"],
    href: "rate-my-coach-web-development",
  },
  {
    title: "AI Real Estate Investment Platform",
    description:
      "Developed an AI-backed real estate investment platform with predictive valuations and portfolio insights.",
    image: "/images/portfolio/smarterReal.jpg",
    technology: "AI",
    industry: "Real Estate",
    tags: ["Mongo DB", "AI/ML framework", "Node js", "React Js"],
    href: "realesta-ai-real-estate-investment-platform",
  },
  {
    title: "Orchestro LLM Chatbot Development",
    description:
      "Developed an enterprise LLM chatbot for automated support, insights, and workflow orchestration.",
    image: "/images/portfolio/orchestro.jpg",
    technology: "Software",
    industry: "Logistics",
    tags: ["Python", "OpenAI GPT", "LLM", "APIs"],
    href: "orchestro-ai-llm-chatbot",
  },
  {
    title: "BetterFleet - Fleet Management Software",
    description:
      "Developed a smart fleet management suite with telematics, routing optimization, and driver insights.",
    image: "/images/portfolio/betterFleet.jpg",
    technology: "Software",
    industry: "EV",
    tags: ["Angular", ".NET", "MS-SQL"],
    href: "better-fleet-platform",
  },
  {
    title: "AI Legal Document Management Software",
    description:
      "Developed an AI-powered legal document system for contract drafting, search, and compliance workflows.",
    image: "/images/portfolio/ai-legal.jpg",
    technology: "AI",
    industry: "Legaltech",
    tags: ["Python", "Pinecone", "Generative AI", "Cloud"],
    href: "ai-legal-document-management-software",
  },
  {
    title: "AI powered Learning Management System",
    description:
      "Developed an intelligent learning platform with AI-driven personalization, assessments, and analytics.",
    image: "/images/portfolio/edtech.jpg",
    technology: "AI",
    industry: "Edtech",
    tags: ["React Native", "Node Js", "AWS"],
    href: "ai-learning-management-system",
  },
  {
    title: "Online Law Library Software",
    description:
      "Developed a digital legal library with advanced search, case repositories, and secure access controls.",
    image: "/images/portfolio/onlineLaw.jpg",
    technology: "Software",
    industry: "Legal",
    tags: ["React Js", "Angular", "Laravel", "Mysql"],
    href: "online-law-library-software",
  },
  {
    title: "Custom Uniform Builder Tool",
    description:
      "Developed an interactive 3D tool for customizing, previewing, and ordering uniforms online.",
    image: "/images/portfolio/uniform.jpg",
    technology: "Web",
    industry: "Ecommerce",
    tags: ["Angular", "PHP", "MySQL"],
    href: "online-uniform-builder-tool",
  },
  {
    title: "Spellquiz Vocabulary Builder App",
    description:
      "Developed a gamified vocabulary-learning platform with adaptive quizzes and progress analytics.",
    image: "/images/portfolio/onlineSpelling.jpg",
    technology: "App Dev",
    industry: "Edtech",
    tags: ["Zend", "Amazon EC2"],
    href: "vocabulary-builder-app",
  },
  {
    title: "Cardio App Development",
    description:
      "Developed a heart-health management app with vitals tracking, reminders, and personalized insights.",
    image: "/images/portfolio/cardio.jpg",
    technology: "App Dev",
    industry: "Healthcare",
    tags: ["React Native", "Flutter", "Node.js", ".NET", "MongoDB", "HIPAA"],
    href: "cardio-app-development",
  },
  {
    title: "Mindfulness App",
    description:
      "Developed a meditation and wellness app offering guided sessions, mood insights, and habit tracking.",
    image: "/images/portfolio/mindfulness.jpg",
    technology: "App Dev",
    industry: "Healthcare",
    tags: ["React Native", "Flutter", "NodeJs", ".NET Core", "Mongo DB"],
    href: "mindfulness-app-development",
    hidden: true,
  },
  {
    title: "Trackninja Motorsport App",
    description:
      "Developed a motorsport performance app with lap analytics, rider metrics, and video-based insights.",
    image: "/images/portfolio/trackninja.jpg",
    technology: "App Dev",
    industry: "SportsTech",
    tags: ["React Native", "Flutter", "Node.js", ".NET", "MongoDB"],
    href: "trackninja-motorsport-app",
  },
  {
    title: "Artha Wellness Booking App",
    description:
      "Developed a holistic wellness booking platform for therapist sessions, memberships, and consultations.",
    image: "/images/portfolio/artha.jpg",
    technology: "App Dev ",
    industry: "Healthcare",
    tags: ["React (Web)", "Swift", "Kotlin", "Nodejs", "MongoDB"],
    href: "wellness-booking-app",
  },
  {
    title: "Virtual Dressing Room App",
    description:
      "Developed an AI-based virtual try-on experience using 3D fitting and realistic product visualization.",
    image: "/images/portfolio/virtual.jpg",
    technology: "AI",
    industry: "Ecomerce",
    tags: ["React Js", "Python", "Three Js"],
    href: "virtual-dressing-room-app",
  },
  {
    title: " Bifoot Bike Riding App",
    description:
      "Developed a bike-riding assistant app featuring GPS routes, performance metrics, and ride communities.",
    image: "/images/portfolio/bikeRiding.jpg",
    technology: "App Dev",
    industry: "Automotive",
    tags: ["Kotlin", "IOS", "Node.js", "MYSQL"],
    href: "bike-riding-app",
  },
  {
    title: "BSA Drone App",
    description:
      "Developed a drone fleet management solution enabling automated flights, media capture, and monitoring.",
    image: "/images/portfolio/droneApp.jpg",
    technology: "App Dev",
    industry: "Drone & IoT ",
    tags: ["C++", "QML"],
    href: "bsa-drone-application",
  },
  {
    title: "Gifting App Development",
    description:
      "Developed a personalized gifting platform with curated recommendations and multi-vendor integration.",
    image: "/images/portfolio/gifting.jpg",
    technology: "App Dev",
    industry: ["Ecommerce", "Retail"],
    tags: ["React Native", "Flutter", "Node.js", "Laravel", "MYSQL", "MongoDB"],
    href: "gifting-app-development",
  },
  {
    title: "Healthcare App",
    description:
      "Developed a comprehensive mobile healthcare solution enabling patient engagement and remote tracking.",
    image: "/images/portfolio/drFirst.jpg",
    technology: "App Dev ",
    industry: "Healthcare",
    tags: ["Selenium", "JUnit Framework", "Jenkins Framework"],
    href: "healthcare-app",
    hidden: true,
  },
  {
    title: "Dublin Co-working Space Web",
    description:
      "Developed a workspace management website with booking, membership plans, and space availability.",
    image: "/images/portfolio/coworking.jpg",
    technology: "Web Dev ",
    industry: "Real Estate",
    tags: ["React Native", "Angular", "Node.js", "Laravel", "MYSQL"],
    href: "coworking-space-web-development",
  },
  {
    title: "Health Benefits Management Software",
    description:
      "Developed a digital benefits administration system with automated claims and employer–employee workflows.",
    image: "/images/portfolio/quickcard.jpg",
    technology: "Software Dev",
    industry: " Healthcare",
    tags: ["Angular", "Java", "Spring", "Oracle", "SQL"],
    href: "health-benefits-management-software",
    hidden: true,
  },
  {
    title: "Election Management Software",
    description:
      "Developed a secure election automation platform for candidate, polling, and results management.",
    image: "/images/portfolio/election.jpg",
    technology: "Software",
    industry: "Government",
    tags: [".Net Framework", "SQL Database"],
    href: "election-management-software",
  },
  {
    title: "Disaster Management Software",
    description:
      "Developed an emergency response platform with risk mapping, alerts, and resource coordination.",
    image: "/images/portfolio/disaster.jpg",
    technology: "AI",
    industry: "Government",
    tags: ["Azure", "ASP.Net", "AJAX", "C#", "jQuery", "SQL"],
    href: "disaster-management-software",
  },
  {
    title: "GIS Mapping Software",
    description:
      "Developed an online GIS mapping solution with layered visualization, geospatial analytics, and reporting.",
    image: "/images/portfolio/gasPipline.jpg",
    technology: "Software",
    industry: "Gas & Petroleum",
    tags: ["Node Js", "Laravel", "Tableu", "Mysql"],
    href: "online-gis-mapping-software",
  },
  {
    title: "Enterprise Tiger",
    description:
      "Developed a debt recovery automation suite with workflows, analytics, and collection insights.",
    image: "/images/portfolio/enterpriseTiger.jpg",
    technology: "Software",
    industry: "BFSI",
    tags: ["React Js", "AngularJava", "Flutter", "MS SQL"],
    href: "enterprise-tiger",
  },
  {
    title: "Child Care Management Software",
    description:
      "Developed a childcare center management system for attendance, billing, and parent communication.",
    image: "/images/portfolio/childCare.jpg",
    technology: "Software",
    industry: "Public Sector",
    tags: ["Laravel PHP", ".Net Core", "Mysql", "React Js", "Angular"],
    href: "child-care-management-software",
  },
  {
    title: "Event Booking App",
    description:
      "Developed an event booking solution with scheduling, ticketing, and vendor management features.",
    image: "/images/portfolio/event-management.jpg",
    technology: "App Dev",
    industry: ["Entertainment", "Communication Media"],
    tags: ["AWS", "Azure", "React Native", "Flutter", "Node.js", ".NET", "MongoDB"],
    href: "event-booking-app",
  },
  {
    title: "Elocations Real Estate App",
    description:
      "Developed a real estate platform with smart property listings, search filters, and geo-based discovery.",
    image: "/images/portfolio/realEstate-ERP.jpg",
    technology: "App Dev",
    industry: "Real Estate",
    tags: ["React", "Angular", "Node.Js", "Python"],
    href: "elocations-real-estate-app",
  },
  {
    title: "DMV Software",
    description:
      "Developed a DMV workflow automation system for licensing, registrations, and document verification.",
    image: "/images/portfolio/dmv.jpg",
    technology: "Software",
    industry: "Public Sector",
    tags: ["ReactJs", "Angular", "Node Js", ".Net Core"],
    href: "dmv-software",
  },
  {
    title: "Mental Health Management App",
    description:
      "Developed a mental health platform with therapy sessions, mood insights, and self-care tools.",
    image: "/images/portfolio/cerina.jpg",
    technology: "App Dev",
    industry: "Healthcare",
    tags: ["Javascript", "XCode", "Visual Studio"],
    href: "mental-health-app-development",
    hidden: true,
  },
  {
    title: "Real Estate – Rental Management ERP",
    description:
      "Developed a complete rental and property management ERP with leasing, finance, and tenant workflows.",
    image: "/images/portfolio/realEstate.jpg",
    technology: "Software",
    industry: "Real Estate",
    tags: ["C#", ".NET", "jQuery", "ADO.Net", "HTML5"],
    href: "real-estate-erp-software",
  },
  {
    title: "Screen Damage Detection Software",
    description:
      "Developed an AI-based image analysis system to detect cracks and display defects automatically.",
    image: "/images/portfolio/screenDamage.jpg",
    technology: "Software",
    industry: "Insurance",
    tags: ["Deep Learning", "Computer Vision"],
    href: "screen-damage-detection",
  },
  {
    title: "E-scooter App Development",
    description:
      "Developed an e-scooter mobility app with real-time tracking, ride analytics, and IoT device integration.",
    image: "/images/portfolio/eScooter.jpg",
    technology: "App Dev",
    industry: "EV",
    tags: ["React Native", "Flutter", "Django", "Spring Boot"],
    href: "escooter-app-development",
  },
];
const TECHNOLOGIES = [
  "All Technologies",
  "React",
  "React Native",
  "Angular",
  "Flutter",
  "Node.js",
  "TypeScript",
  "Socket.io",
  ".NET Core",
  "Java",
  "Spring Boot",
  "Python",
  "Django",
  "Laravel",
  "PHP",
  "Swift",
  "Kotlin",
  "iOS",
  "Android",
  "AWS",
  "Azure",
  "MongoDB",
  "PostgreSQL",
  "Redis",
  "MySQL",
  "Oracle",
  "MS SQL",
  "SQL",
  "JavaScript",
  "Three.js",
  "QML",
  "Selenium",
  "Jenkins",
  "JUnit",
  "Zend",
  "Tableau",
  "AI / ML",
];

const INDUSTRIES = [
  "All Industries",
  ...Object.keys(portfolioIndustryMap),
];

const SERVICES = [
  "All Services",
  ...Object.keys(portfolioServiceMap),
];

function BottomChips({ tags }) {
  const rowRef = useRef(null);

  useLayoutEffect(() => {
    const row = rowRef.current;
    if (!row) return;

    const fit = () => {
      const chips = [...row.children];
      const mobile = window.matchMedia("(max-width: 767px)").matches;

      if (!mobile) {
        chips.forEach((el) => {
          el.style.display = "";
        });
        return;
      }

      const max = Math.min(4, chips.length);
      chips.forEach((el, i) => {
        el.style.display = i < max ? "" : "none";
      });

      const limit = row.getBoundingClientRect().right;
      let visible = 0;
      for (let i = 0; i < max; i++) {
        const right = chips[i].getBoundingClientRect().right;
        if (right <= limit + 1) visible = i + 1;
        else break;
      }
      if (visible === 0 && max > 0) visible = 1;

      chips.forEach((el, i) => {
        el.style.display = i < visible ? "" : "none";
      });
    };

    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(row);
    window.addEventListener("resize", fit);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, [tags]);

  return (
    <div
      ref={rowRef}
      className="case-study-tag-row mt-1 flex flex-nowrap gap-2 overflow-hidden md:flex-wrap"
    >
      {tags.map((tag) => (
        <span
          key={tag}
          className="shrink-0 rounded-full px-3 py-2 text-[12px] font-semibold text-[#363636]"
          style={{ boxShadow: "0px 0px 18px 0px #00000014" }}
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

function toPath(href) {
  if (!href) return "";
  return href.startsWith("/") ? href : `/${href}`;
}

export default function ArtificialIntelligenceConsulting() {
  const [techFilter, setTechFilter] = useState("All Technologies");
  const [industryFilter, setIndustryFilter] = useState("All Industries");
  const [serviceFilter, setServiceFilter] = useState("All Services");
  const [searchQuery, setSearchQuery] = useState("");
  const [openDropdown, setOpenDropdown] = useState(null);
  const [activeCategoryGroup, setActiveCategoryGroup] = useState(null); // "services" | "industries" | null
  const categoryDropdownRef = useRef(null);

  useEffect(() => {
    if (openDropdown !== "category") return;

    const handleOutside = (e) => {
      if (
        categoryDropdownRef.current &&
        !categoryDropdownRef.current.contains(e.target)
      ) {
        setOpenDropdown(null);
        setActiveCategoryGroup(null);
      }
    };

    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [openDropdown]);

  /* ================= FILTER LOGIC ================= */

  const filteredProjects = useMemo(() => {
    const serviceSet =
      serviceFilter === "All Services"
        ? null
        : new Set(portfolioServiceMap[serviceFilter] || []);

    const industrySet =
      industryFilter === "All Industries"
        ? null
        : new Set(portfolioIndustryMap[industryFilter] || []);

    return PROJECTS.filter((project) => {
      if (project.hidden) return false;

      // Technology filter
      const matchTech =
        techFilter === "All Technologies" ||
        project.tags.some((tag) =>
          tag.toLowerCase().includes(techFilter.toLowerCase()),
        );

      // Service filter (manual map in `PortfolioMap.js`)
      const matchService =
        !serviceSet || serviceSet.has(toPath(project.href));

      // Industry filter (manual map in `PortfolioMap.js`)
      const matchIndustry =
        !industrySet || industrySet.has(toPath(project.href));

      // Search filter
      const matchSearch =
        searchQuery.trim() === "" ||
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase());

      return matchTech && matchService && matchIndustry && matchSearch;
    });
  }, [techFilter, serviceFilter, industryFilter, searchQuery]);

  return (
    <main>
      {/* -------------------- Banner Section ------------------------- */}
      <section
        className={`bg-[url('/images/portfolio/portfolio-bannerimg.jpg')] min-h-[30vh] bg-cover bg-center bg-no-repeat 2xl:py-20 xl:py-16 py-12 flex items-center justify-center`}
      >
        <div className="container mx-auto text-center px-4 mb-5">
          <h1 className="text-3xl md:text-5xl font-bold text-black mb-4">
            Delivering Digital Excellence
          </h1>
          <h6 className="text-black 2xl:text-xl text-lg">
            Our portfolio highlights successful partnerships where technology
            meets business outcomes—
            <br />
            demonstrating our commitment to quality, performance, and long-term
            value creation
          </h6>
        </div>
      </section>

      {/* -------------------- Portfolio Section ------------------------- */}
      <section className="pb-16 pt-8  bg-[url('/images/portfolio-card-bg.webp')] bg-no-repeat px-4">
        <div className="container mx-auto">
          <div className="p-0 lg:px-13 lg:pt-13 lg:pb-16">
            {/* Filter Bar */}
            <div className="mx-auto mb-8 lg:mb-5 lg:max-w-[89%] rounded-xl bg-[#2C74FF] px-10 py-5 lg:-mt-[7%] lg:-translate-y-[30%] shadow-xl shadow-blue-500/20 relative z-1 overflow-visible">

              <div className="flex items-center gap-4 flex-wrap justify-between">

                {/* Left Filters */}
                <div className="flex items-center gap-3 flex-wrap">
                  <h3 className="text-white !text-base !font-normal">Filter By :</h3>

                  {/* Category dropdown (By Services / By Industries) */}
                  <div ref={categoryDropdownRef} className="relative">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenDropdown(
                          openDropdown === "category" ? null : "category",
                        )
                      }
                      className="flex items-center justify-between gap-3 py-1.5 min-w-[100px] rounded-md border border-white px-2 text-sm text-white"
                    >
                      <span className="truncate">
                        {serviceFilter !== "All Services"
                          ? serviceFilter
                          : industryFilter !== "All Industries"
                            ? industryFilter
                            : "Services & Industries"}
                      </span>
                      <span
                       
                      >
                       <ChevronDown
                    className={`h-4 w-4 transition-transform ${openDropdown === "category" ? "rotate-180" : ""}`}
                />
                      </span>
                    </button>

                    {openDropdown === "category" && (
                      <div className="absolute left-0 top-full mt-2 !w-[700px] border border-gray-200  rounded-xl bg-white shadow-lg z-[9999] overflow-hidden">
                        <div className="grid grid-cols-3">
                          {/* By Services */}
                          <div className="p-3 col-span-1 lg:hidden">
                            <button
                              type="button"
                              onClick={() =>
                                setActiveCategoryGroup((prev) =>
                                  prev === "services" ? null : "services",
                                )
                              }
                              className="w-full flex items-center justify-between text-left font-semibold text-[#101828] px-2 py-2 rounded-md hover:bg-gray-50"
                            >
                              <span>By Services</span>
                              <span
                                className={`transition-transform ${activeCategoryGroup === "services" ? "rotate-90" : ""}`}
                              >
                                ›
                              </span>
                            </button>

                            {activeCategoryGroup === "services" && (
                              <ul className="mt-1 max-h-[320px] overflow-y-auto">
                                {SERVICES.filter(
                                  (s) => s !== "All Services",
                                ).map((service) => (
                                  <li key={service}>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setServiceFilter(service);
                                        setIndustryFilter("All Industries");
                                        setOpenDropdown(null);
                                        setActiveCategoryGroup(null);
                                      }}
                                      className={`w-full text-left px-2 py-2 text-sm rounded-md transition-colors ${serviceFilter === service
                                        ? "bg-blue-500 text-white font-medium"
                                        : "text-gray-700 hover:bg-gray-100"
                                        }`}
                                    >
                                      {service}
                                    </button>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>

                          <div className="p-3 col-span-1 hidden lg:block">

                            {/* Title */}
                            <div className="w-full flex items-center justify-between text-left font-semibold text-[#101828] px-2 py-2 !cursor-pointer border-b border-gray-100">
                              <span>By Services</span>
                            </div>

                            {/* Always Visible List */}
                            <ul className="mt-2 max-h-[320px] overflow-y-auto space-y-1">
                              {SERVICES.filter((s) => s !== "All Services").map((service) => (
                                <li key={service}>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setServiceFilter(service);
                                      setIndustryFilter("All Industries");
                                      setOpenDropdown(null);
                                    }}
                                    className={`w-full text-left px-2 py-2 text-sm flex gap-2 items-center cursor-pointer  rounded-md transition-colors ${serviceFilter === service
                                      ? "bg-blue-500 text-white font-medium"
                                      : "text-gray-700 hover:bg-gray-100"
                                      }`}
                                  >
                                    <ArrowRight className="w-4 h-4 text-blue-500" />
                                    {service}
                                  </button>
                                </li>
                              ))}
                            </ul>

                          </div>

                          {/* By Industries */}
                          <div className="p-3 border-l border-gray-100 col-span-2 lg:hidden">
                            <button
                              type="button"
                              onClick={() =>
                                setActiveCategoryGroup((prev) =>
                                  prev === "industries" ? null : "industries",
                                )
                              }
                              className="w-full flex items-center justify-between text-left font-semibold text-[#101828] px-2 py-2 rounded-md hover:bg-gray-50"
                            >
                              <span>By Industries</span>
                              <span
                                className={`transition-transform ${activeCategoryGroup === "industries" ? "rotate-90" : ""}`}
                              >
                                ›
                              </span>
                            </button>

                            {activeCategoryGroup === "industries" && (
                              <ul className="mt-1 max-h-[320px] grid grid-cols-2 gap-2 overflow-y-auto">
                                {INDUSTRIES.filter(
                                  (i) => i !== "All Industries",
                                ).map((industry) => (
                                  <li key={industry}>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setIndustryFilter(industry);
                                        setServiceFilter("All Services");
                                        setOpenDropdown(null);
                                        setActiveCategoryGroup(null);
                                      }}
                                      className={`w-full text-left px-2 py-2 text-sm flex gap-1 items-center rounded-md transition-colors ${industryFilter === industry
                                        ? "bg-blue-500 text-white font-medium"
                                        : "text-gray-700 hover:bg-gray-100"
                                        }`}
                                    >
                                      <span className="flex items-center gap-2"> <ArrowRight className="w-4 h-4 text-blue-500" /> {industry} </span>
                                    </button>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>

                          <div className="p-3 border-l border-gray-100 col-span-2 hidden lg:block">

                            {/* Title */}
                            <div className="w-full flex items-center justify-between text-left font-semibold text-[#101828] px-2 py-2 !cursor-pointer border-b border-gray-100  ">
                              <span>By Industries</span>
                            </div>

                            {/* Always Visible List */}
                            <ul className="mt-2 max-h-[320px] grid grid-cols-2 gap-2 overflow-y-auto">
                              {INDUSTRIES.filter((i) => i !== "All Industries").map((industry) => (
                                <li key={industry}>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setIndustryFilter(industry);
                                      setServiceFilter("All Services");
                                      setOpenDropdown(null);
                                    }}
                                    className={`w-full text-left px-2 py-2 text-sm !cursor-pointer flex gap-2 items-center rounded-md transition-colors ${industryFilter === industry
                                      ? "bg-blue-500 text-white font-medium"
                                      : "text-gray-700 hover:bg-gray-100"
                                      }`}
                                  >
                                    <ArrowRight className="w-4 h-4 text-blue-500" />
                                    {industry}
                                  </button>
                                </li>
                              ))}
                            </ul>

                          </div>
                        </div>

                        <div className="border-t border-gray-100 p-3 flex items-center justify-between">
                          <button
                            type="button"
                            onClick={() => {
                              setServiceFilter("All Services");
                              setIndustryFilter("All Industries");
                              setOpenDropdown(null);
                              setActiveCategoryGroup(null);
                            }}
                            className="text-sm font-semibold text-blue-600 hover:underline !cursor-pointer"
                          >
                            Clear category filter
                          </button>
                          <span className="text-xs text-gray-500">
                            Select a subcategory to filter
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                  <Dropdown
                    label="Technologies"
                    options={TECHNOLOGIES}
                    value={techFilter}
                    onChange={setTechFilter}
                    open={openDropdown === "tech"}
                    setOpen={() =>
                      setOpenDropdown(openDropdown === "tech" ? null : "tech")
                    }
                  />

                  <button
                    type="button"
                    onClick={() => {
                      setServiceFilter("All Services");
                      setIndustryFilter("All Industries");
                      setTechFilter("All Technologies"); // make sure this exists
                      setSearchQuery("");
                      setOpenDropdown(null);
                      setActiveCategoryGroup(null);
                    }}
                    className="py-1.5 px-3 cursor-pointer rounded border border-white text-white text-sm font-medium hover:bg-white hover:text-[#2C74FF] transition-colors"
                  >
                    Clear All
                  </button>


                </div>

                {/* Search Input (RIGHT END) */}
                <div className="relative  ">
                  <input
                    type="text"
                    placeholder="Search Projects..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="py-1.5 w-full rounded-md text-sm pl-10 pr-4 placeholder:text-[#FFFFFF66] text-white outline-none border border-white bg-transparent"
                  />

                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2">
                    <Search className="w-5 h-5 text-white" />


                  </span>
                </div>

              </div>
            </div>

            {/* Cards Grid */}
            <style>{`
              @media (max-width: 767px) {
                h3.case-study-card-title {
                  font-size: 20px !important;
                  line-height: 26px !important;
                  -webkit-line-clamp: 2;
                  line-clamp: 2;
                }
                .case-study-chip-row {
                  flex-wrap: nowrap;
                  overflow: hidden;
                }
                .case-study-chip-row > :nth-child(n + 3) {
                  display: none !important;
                }
                .case-study-chip-row > * {
                  min-width: 0;
                  overflow: hidden;
                  text-overflow: ellipsis;
                  white-space: nowrap;
                }
                .case-study-tag-row > :nth-child(n + 5) {
                  display: none;
                }
              }
            `}</style>
            <div className="grid min-w-0 gap-7 grid-cols-1 max-w-full mx-auto md:max-w-[88%] md:grid-cols-2 lg:grid-cols-2">
              {filteredProjects.map((project) => (
                <Link
                  key={project.href}
                  href={toPath(project.href)}
                  className="block h-full min-w-0 max-w-full focus:outline-none focus:ring-2 focus:ring-[#337BFF]"
                >
                  <article
                    key={project.href}
                    className="h-full min-w-0 max-w-full overflow-hidden bg-white shadow-xl shadow-[rgba(0, 0, 0, 0.12)] "
                  >
                    <div className="relative overflow-hidden">
                      <Image
                        src={project.image}
                        alt={project.title}
                        width={705}
                        height={336}
                        className="w-full object-cover min-h-[180px] max-h-[180px] md:min-h-95 md:max-h-95 lg:min-h-66.5 lg:max-h-66.5 2xl:min-h-95 2xl:max-h-95 transition-transform duration-500 hover:scale-105"
                      />
                    </div>

                    <div className="flex min-w-0 flex-col gap-3 p-5">
                      {/* Top chips */}
                      <div className="case-study-chip-row flex flex-wrap gap-2">
                        {project.technology ? (
                          <span className="rounded-full border border-[#337BFF] bg-[#337BFF] px-4 py-2 text-xs font-medium text-white">
                            {project.technology}
                          </span>
                        ) : null}
                        {Array.isArray(project.industry)
                          ? project.industry
                            .filter((ind) => ind && ind.trim() !== "")
                            .map((ind) => (
                              <span
                                key={ind}
                                className="rounded-full border border-[#2D67D3] bg-[#2D67D3] px-4 py-2 text-xs font-medium text-white"
                              >
                                {ind}
                              </span>
                            ))
                          : project.industry && project.industry.trim() !== "" && (
                            <span className="rounded-full border border-[#2D67D3] bg-[#2D67D3] px-4 py-2 text-xs font-medium text-white">
                              {project.industry}
                            </span>
                          )}
                      </div>

                      {/* Title + arrow */}
                      <div className="flex min-w-0 items-start justify-between gap-2">
                        <h3 className="case-study-card-title min-w-0 line-clamp-2 text-[20px]! font-semibold !leading-[26px] text-[#101828] md:line-clamp-1 md:text-2xl! md:!leading-[52px]">
                          {project.title}
                        </h3>
                        {/* <a
                          href={project.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex items-center justify-center text-[#101828]"
                        >
                          <ArrowUpRight className="h-10 w-10" />
                        </a> */}
                      </div>

                      {/* Description */}
                      <p className="line-clamp-2 min-w-0 break-words text-normal text-[#667085]">
                        {project.description}
                      </p>

                      <BottomChips tags={project.tags} />
                    </div>
                  </article>
                </Link>
              ))}

              {filteredProjects.length === 0 && (
                <p className="col-span-full text-center text-sm text-slate-400">
                  No projects found. Try changing filters or search keyword.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
