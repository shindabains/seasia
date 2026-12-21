import portfolioWebItems from "./portfolioWeb.json";

// PortfolioMap.js
// Note: category lists are built using `href` so names do not need to match exactly.
export const portfolioItems = portfolioWebItems;

export const portfolioServiceMap = {
  // From "Section 1: Portfolio by Service Type"
  "App Development": [
    "/healthcare-app",
    "/wellness-booking-app",
    "/mindfulness-app-development",
    "/cardio-app-development",
    "/mental-health-app-development",
    "/trackninja-motorsport-app",
    "/bike-riding-app",
    "/virtual-dressing-room-app",
    "/bsa-drone-application",
    "/gifting-app-development",
    "/vocabulary-builder-app",
    "/event-booking-app",
    "/elocations-real-estate-app",
    "/escooter-app-development",
    "/ai-quiz-app-development",
    "/event-ticketing-platform-development",
    "/online-marketplace-development",
    "/truck-parking-management-software",
    "/government-portal-development",
    "/restaurant-management-software-development",
    "/family-health-records-app-development",
    "/real-estate-auction-platform-development",
  ],
  // UI uses "Software Dev"
  "Software Dev": [
    "/health-benefits-management-software",
    "/better-fleet-platform",
    "/online-law-library-software",
    "/election-management-software",
    "/disaster-management-software",
    "/online-gis-mapping-software",
    "/enterprise-tiger",
    "/child-care-management-software",
    "/dmv-software",
    "/real-estate-erp-software",
    "/screen-damage-detection",
    "/lms-development-teachercool",
    "/custom-jdbc-driver-development",
    "/truck-parking-management-software",
    "/government-portal-development",
    "/restaurant-management-software-development",
    "/real-estate-auction-platform-development",
    "/claims-management-platform-modernization",
    "/aesthetic-practice-management-system",
    "/digital-therapeutic-cbt-app-development",
    "/medication-history-ehr-integration",
    "/medical-association-member-platform",
    "/telehealth-consultation-platform-development",
    "/school-mental-health-platform",
    "/ai-powered-decarbonization-platform",
    "/electric-freight-management-platform",
    "/autonomous-truck-platooning-platform",
  ],
  "Web Development": [
    "/rate-my-coach-web-development",
    "/coworking-space-web-development",
    "/online-uniform-builder-tool",
    "/luxury-furniture-website-development-ateliers-london",
    "/swrahan-astrology-numerology-platform",
    "/legal-community-platform-development",
    "/creator-monetization-platform-development",
    "/enterprise-communication-app-development",
    "/enterprise-data-sync-development",
    "/event-ticketing-platform-development",
    "/online-marketplace-development",
    "/truck-parking-management-software",
    "/government-portal-development",
    "/restaurant-management-software-development",
    "/real-estate-auction-platform-development",
  ],
  "AI / ML": [
    "/online-marketplace-development",
    "/ai-quiz-app-development",
    "/ai-powered-journaling-platform-development",
    "/ai-sales-intelligence-platform-development",
    "/ai-powered-video-creation-tool",
    "/realesta-ai-real-estate-investment-platform",
    "/orchestro-ai-llm-chatbot",
    "/ai-legal-document-management-software",
    "/ai-learning-management-system",
    "/virtual-dressing-room-app",
    "/ai-patient-information-system",
    "/ai-powered-decarbonization-platform",
    "/autonomous-truck-platooning-platform",
  ],
  "Testing / QA": [
    "/mesusu-app-security-assessment",
    "/wellness-booking-app",
    "/medication-history-ehr-integration",
  ],
};

export const portfolioIndustryMap = {
  // From "Section 2: Portfolio by Industry"
  Healthcare: [
    "/healthcare-app",
    "/health-benefits-management-software",
    "/wellness-booking-app",
    "/mindfulness-app-development",
    "/cardio-app-development",
    "/mental-health-app-development",
    "/child-care-management-software",
    "/family-health-records-app-development",
    "/claims-management-platform-modernization",
    "/ai-patient-information-system",
    "/aesthetic-practice-management-system",
    "/digital-therapeutic-cbt-app-development",
    "/medication-history-ehr-integration",
    "/medical-association-member-platform",
    "/telehealth-consultation-platform-development",
    "/school-mental-health-platform",
  ],
  "Digital Health": [
    "/family-health-records-app-development",
    "/digital-therapeutic-cbt-app-development",
    "/medication-history-ehr-integration",
    "/medical-association-member-platform",
    "/telehealth-consultation-platform-development",
    "/school-mental-health-platform",
  ],
  HealthTech: [
    "/family-health-records-app-development",
  ],
  "Fintech / BFSI": [
    "/enterprise-tiger",
    "/custom-jdbc-driver-development",
    "/creator-monetization-platform-development",
    "/mesusu-app-security-assessment",
    "/restaurant-management-software-development",
  ],
  Government: [
    "/election-management-software",
    "/disaster-management-software",
    "/dmv-software",
    "/online-gis-mapping-software",
    "/child-care-management-software",
    "/government-portal-development",
  ],
  "Real Estate": [
    "/realesta-ai-real-estate-investment-platform",
    "/real-estate-erp-software",
    "/elocations-real-estate-app",
    "/coworking-space-web-development",
    "/real-estate-auction-platform-development",
  ],
  PropTech: [
    "/real-estate-auction-platform-development",
  ],
  EdTech: [
    "/ai-quiz-app-development",
    "/ai-learning-management-system",
    "/lms-development-teachercool",
    "/vocabulary-builder-app",
    "/online-law-library-software",
    "/government-portal-development",
    "/school-mental-health-platform",
  ],
  Logistics: [
    "/ai-sales-intelligence-platform-development",
    "/orchestro-ai-llm-chatbot",
    "/better-fleet-platform",
    "/bsa-drone-application",
    "/escooter-app-development",
    "/truck-parking-management-software",
    "/restaurant-management-software-development",
    "/electric-freight-management-platform",
    "/ai-powered-decarbonization-platform",
    "/autonomous-truck-platooning-platform",
  ],
  "Food & Beverage": [
    "/restaurant-management-software-development",
  ],
  "Retail / E-commerce": [
    "/virtual-dressing-room-app",
    "/gifting-app-development",
    "/online-uniform-builder-tool",
    "/luxury-furniture-website-development-ateliers-london",
    "/online-marketplace-development",
  ],
  "Electric Vehicle": [
    "/escooter-app-development",
    "/better-fleet-platform",
    "/electric-freight-management-platform",
  ],
  "Comm. & Media": [
    "/enterprise-communication-app-development",
    "/ai-powered-video-creation-tool",
  ],
  Entertainment: [
    "/event-ticketing-platform-development",
  ],
  "Climate Tech": [
    "/ai-powered-decarbonization-platform",
  ],
  Manufacturing: [
    "/online-gis-mapping-software",
    "/enterprise-data-sync-development",
  ],
  Telecom: [
    "/enterprise-communication-app-development",
    "/bsa-drone-application",
  ],
  "Public Sector": [
    "/dmv-software",
    "/child-care-management-software",
    "/election-management-software",
    "/disaster-management-software",
    "/online-gis-mapping-software",
    "/government-portal-development",
  ],
};

const portfolioItemsByHref = {};
portfolioItems.forEach((p) => {
  if (p?.href) portfolioItemsByHref[p.href] = p;
});

export const portfolioMap = {};
[portfolioServiceMap, portfolioIndustryMap].forEach((group) => {
  Object.entries(group).forEach(([key, hrefs]) => {
    portfolioMap[key] = hrefs.map((href) => portfolioItemsByHref[href]).filter(Boolean);
  });
});