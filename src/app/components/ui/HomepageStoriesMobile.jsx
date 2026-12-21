"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Categories with multiple projects each
const caseStudies = [
  {
    id: "ai-transformation",
    name: "AI",
    projects: [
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
      //   title: "Metabull AI Video Tool",
      //   image: "/images/metabull.webp",
      //   features: ["AI Tool"],
      //   description: "Enterprise-grade AI video automation for marketing and media teams.",
      //   link: "/ai-powered-video-creation-tool",
      // },
      {
        id: "ai3",
        title: "RealEsta AI",
        image: "/images/realesta1.webp",
        features: ["AI Platform "],
        description: "AI-enabled real estate intelligence platform with predictive insights.",
        link: "/realesta-ai-real-estate-investment-platform",
      },
      {
        id: "ai4",
        title: "AI Legal DMS",
        image: "/images/legall.webp",
        features: ["Software"],
        description: "AI-powered legal document intelligence for drafting, search, and compliance.",
        link: "/ai-legal-document-management-software",
      },
      {
        id: "ai5",
        title: "Virtual Dressing Room",
        image: "/images/virtual-dressing.webp",
        features: ["Web App"],
        description: "AI-enabled virtual try-on experience with advanced 3D visualization.",
        link: "/virtual-dressing-room-app",
      },
    ],
  },
  {
    id: "government",
    name: "Government",
    projects: [
      {
        id: "gov-portal",
        title: "Government Portal",
        image: "/images/casestudies/homepage-casestudy/govt-category1.webp",
        features: ["Web App"],
        description:
          "Secure e-governance platform digitizing admission scrutiny, regulatory approvals, grievance resolution, and institutional administration.",
        link: "/government-portal-development",
      },
      {
        id: "gov1",
        title: "Election Management Software",
        image: "/images/electionmgmt.webp",
        features: ["Web Platform"],
        description: "Secure election operations platform with end-to-end automation.",
        link: "/election-management-software",
      },
      {
        id: "gov2",
        title: "Disaster Management Software",
        image: "/images/disastermgmt.webp",
        features: ["Web Platform"],
        description: "Mission-critical emergency response platform with real-time coordination.",
        link: "/disaster-management-software",
      },
      {
        id: "gov3",
        title: "DMV Software",
        image: "/images/dmv5.webp",
        features: ["Web Platform"],
        description: "Government-grade workflow automation for licensing and registration.",
        link: "/dmv-software",
      },
      {
        id: "gov4",
        title: "Child Care Management System",
        image: "/images/child1.webp",
        features: ["Web Platform"],
        description: "Enterprise childcare operations platform for administration and billing.",
        link: "/child-care-management-system",
      },
      {
        id: "gov5",
        title: "GIS Mapping Software",
        image: "/images/pipeline.webp",
        features: ["Software"],
        description: "Enterprise GIS platform with advanced geospatial visualization.",
        link: "/online-gis-mapping-software",
      },
    ],
  },
  {
    id: "healthcare",
    name: "Healthcare",
    projects: [
      {
        id: "hc-telehealth",
        title: "Telehealth Platform",
        image: "/images/casestudies/homepage-casestudy/healthcare-category1.webp",
        features: ["Web App"],
        description:
          "Virtual healthcare solution connecting patients and clinicians through video consultations, prescriptions, and diagnostic services.",
        link: "/telehealth-consultation-platform-development",
      },
      {
        id: "hc-therapeutic",
        title: "Digital Therapeutic App",
        image: "/images/casestudies/homepage-casestudy/healthcare-category2.webp",
        features: ["Mobile App"],
        description:
          "Clinically guided CBT application supporting mental health treatment through structured therapy and personalized progress tracking.",
        link: "/digital-therapeutic-cbt-app-development",
      },
      {
        id: "hc-aesthetic",
        title: "Aesthetic Practice Management Software",
        image: "/images/casestudies/homepage-casestudy/healthcare-category3.webp",
        features: ["Software"],
        description:
          "Integrated clinical management system simplifying patient records, appointments, billing, and aesthetic care workflows.",
        link: "/aesthetic-practice-management-system",
      },
      {
        id: "hc-claims",
        title: "Claims Management Platform",
        image: "/images/casestudies/homepage-casestudy/healthcare-category4.webp",
        features: ["Web App"],
        description:
          "Automated insurance claims ecosystem supporting multi-payer adjudication, settlements, and streamlined benefits administration.",
        link: "/claims-management-platform-modernization",
      },
      {
        id: "hc-medication",
        title: "Medication History & EHR Integration Platform",
        image: "/images/casestudies/homepage-casestudy/healthcare-category5.webp",
        features: ["Healthcare Software"],
        description:
          "Interoperable healthcare solution ensuring accurate medication histories, seamless EHR connectivity, and safer prescription reconciliation.",
        link: "/medication-history-ehr-integration",
      },
      {
        id: "hc-patient-info",
        title: "AI Patient Information System",
        image: "/images/casestudies/homepage-casestudy/healthcare-category6.webp",
        features: ["AI Software"],
        description:
          "AI-enabled clinical intelligence solution providing contextual patient insights and instant access to medical records.",
        link: "/ai-patient-information-system",
      },
      {
        id: "hc-mental",
        title: "Mental Health App",
        image: "/images/casestudies/homepage-casestudy/healthcare-category7.webp",
        features: ["Mobile App"],
        description:
          "Bilingual school wellness platform offering guided mindfulness sessions, age-specific learning, and student progress tracking.",
        link: "/school-mental-health-platform",
      },
      {
        id: "hc-device",
        title: "Medical Device Testing Platform",
        image: "/images/casestudies/homepage-casestudy/healthcare-category8.webp",
        features: ["QA Services"],
        description:
          "Specialized quality assurance across medical device software, strengthening clinical reliability, regulatory readiness, and patient safety.",
        link: "/medical-device-software-testing",
      },
      {
        id: "health5",
        title: "Cardio App",
        image: "/images/cardio-app.webp",
        features: ["Mobile App"],
        description: "Digital heart-health platform with continuous monitoring and insights.",
        link: "/cardio-app-development",
      },
    ],
  },
  {
    id: "edtech",
    name: "Edtech",
    projects: [
      {
        id: "ed-quiz",
        title: "AI Quiz App",
        image: "/images/casestudies/homepage-casestudy/edtech-category1.webp",
        features: ["Mobile App"],
        description:
          "Gamified learning application featuring AI-powered assistance, multilingual quizzes, interactive challenges, and personalized rewards.",
        link: "/ai-quiz-app-development",
      },
      {
        id: "ed-teachercool",
        title: "TeacherCool LMS Platform",
        image: "/images/casestudies/homepage-casestudy/edtech-category2.webp",
        features: ["LMS Software"],
        description:
          "Scalable e-learning ecosystem unifying course delivery, student engagement, instructor monetization, assessments, and certifications.",
        link: "/lms-development-teachercool",
      },
      {
        id: "edu1",
        title: "Law Library Software",
        image: "/images/online-law-library.webp",
        features: ["Software"],
        description: "Secure digital law library with advanced search and case intelligence.",
        link: "/online-law-library-software",
      },
      {
        id: "edu2",
        title: "AI Legal DMS",
        image: "/images/learning.webp",
        features: ["Web App"],
        description: "AI-powered legal document intelligence for drafting, search, and compliance.",
        link: "/ai-learning-management-system",
      },
      {
        id: "edu3",
        title: "SpellQuiz",
        image: "/images/spellquiz.webp",
        features: ["Web App"],
        description: "Adaptive learning platform for scalable vocabulary development.",
        link: "/vocabulary-builder-app",
      },
    ],
  },
  {
    id: "ev",
    name: "EV",
    projects: [
      {
        id: "ev1",
        title: "E-Scooter App",
        image: "/images/escooter.webp",
        features: ["Mobile App"],
        description: "Intelligent mobility platform with real-time tracking and IoT integration.",
        link: "/escooter-app-development",
      },
      {
        id: "ev2",
        title: "BetterFleet Platform",
        image: "/images/betterfleet.webp",
        features: ["Web Platform"],
        description: "Intelligent fleet management with telematics and route optimization.",
        link: "/better-fleet-platform",
      },
    ],
  },
  {
    id: "real-estate",
    name: "Real Estate",
    projects: [
      {
        id: "re1",
        title: "Mainstreet - Rental Management ERP",
        image: "/images/mainstreet.webp",
        features: ["ERP System"],
        description: "Enterprise property management ERP for leasing and tenant operations.",
        link: "/real-estate-erp-software",
      },
      {
        id: "re2",
        title: "Elocation Real Estate",
        image: "/images/elocation1.webp",
        features: ["Mobile App"],
        description: "Intelligent real estate discovery with geo-driven insights.",
        link: "/elocations-real-estate-app",
      },
      {
        id: "re3",
        title: "RealEsta AI",
        image: "/images/realesta.webp",
        features: ["AI Platform"],
        description: "AI-enabled real estate intelligence platform with predictive insights.",
        link: "/realesta-ai-real-estate-investment-platform",
      },
    ],
  },
  {
    id: "bfsi",
    name: "BFSI",
    projects: [
      {
        id: "bfsi1",
        title: "Claims Management Platform",
        image: "/images/casestudies/homepage-casestudy/healthcare-category4.webp",
        features: ["Web App"],
        description:
          "Automated insurance claims ecosystem supporting multi-payer adjudication, settlements, and streamlined benefits administration.",
        link: "/claims-management-platform-modernization",
      },
      {
        id: "bfsi2",
        title: "Enterprise Tiger – Debt Recovery",
        image: "/images/sumeru.webp",
        features: ["Web Platform"],
        description: "Debt recovery automation platform with analytics-driven workflows.",
        link: "/enterprise-tiger",
      },
    ],
  },
  {
    id: "mobile",
    name: "Mobile App",
    projects: [
      {
        id: "ma1",
        title: "BSA Drone App",
        image: "/images/bsa-drone.webp",
        features: ["Web App"],
        description: "A secure enterprise mobile app for live drone telemetry, automated mission insights, and control.",
        link: "/bsa-drone-application",
      },
      {
        id: "ma2",
        title: "Bifoot Bike Riding App",
        image: "/images/bifoot.webp", 
        features: ["Mobile App "],
        description: "Connected cycling platform with GPS intelligence and performance metrics.",
        link: "/bike-riding-app",
      },
      {
        id: "ma3",
        title: "Event Booking App",
       image: "/images/event-mgmt.webp",
        features: ["Mobile App"],
        description: "Scalable event management platform with scheduling and ticketing.",
        link: "/event-booking-app",
      },
      {
        id: "ma4",
        title: "Trackninja Motorsport App",
        image: "/images/trackninja.webp",
        features: ["Web App"],
        description: "High-performance motorsport analytics platform with data-driven rider insights.",
        link: "/trackninja-motorsport-app",
      },
      {
        id: "ma5",
        title: "Gifting App Development",
       image: "/images/gifting1.webp",
        features: ["Mobile App"],
        description: "Personalized gifting ecosystem with curated experiences and vendor integration.",
        link: "/gifting-app-development",
      },
      {
        id: "ma6",
        title: "Cardio App Development",
        image: "/images/cardio-app.webp",
        features: ["Mobile App"],
        description: "Digital heart-health platform with continuous monitoring and insights.",
        link: "/cardio-app-development",
      },
    ],
  },
  {
    id: "ui",
    name: "UIUX",
    projects: [
      {
        id: "ui1",
        title: "Rate My Coach Web Development",
       image: "/images/rate-my-coach.webp",
        features: ["Web App"],
        description: "Professional coaching evaluation platform with trusted insights.",
        link: "/rate-my-coach-web-development",
      },
      {
        id: "ui2",
        title: "Co-working Space Web",
       image: "/images/dublin-coworking.webp",
        features: ["Web App"],
        description: "Enterprise workspace management with bookings and membership orchestration.",
        link: "/coworking-space-web-development",
      },
    ],
  },
  {
    id: "logistics",
    name: "Logistics",
    projects: [
      {
        id: "log-platooning",
        title: "Truck Platooning Platform",
        image: "/images/casestudies/homepage-casestudy/logistic-category1.webp",
        features: ["Automotive Software"],
        description:
          "Autonomous freight coordination solution enabling synchronized truck convoys, real-time monitoring, and safer highway operations.",
        link: "/autonomous-truck-platooning-platform",
      },
      {
        id: "log-freight",
        title: "Electric Freight Platform",
        image: "/images/casestudies/homepage-casestudy/logistic-category2.webp",
        features: ["Web Platform"],
        description:
          "Smart electric freight ecosystem optimizing charging reservations, fleet operations, and energy infrastructure coordination.",
        link: "/electric-freight-management-platform",
      },
      {
        id: "log-decarbon",
        title: "AI Decarbonization Platform",
        image: "/images/casestudies/homepage-casestudy/logistic-category3.webp",
        features: ["AI Software"],
        description:
          "AI-powered sustainability platform tracking transport emissions, recommending reduction strategies, and measuring environmental performance.",
        link: "/ai-powered-decarbonization-platform",
      },
      {
        id: "log1",
        title: "Orchestro AI Chatbot",
        image: "/images/orchestro.webp",
        features: ["AI Tool"],
        description: "Enterprise LLM chatbot for intelligent automation and decision support.",
        link: "/orchestro-ai-llm-chatbot",
      },
    ],
  },
  {
    id: "ecommerce",
    name: "E-Commerce",
    projects: [
      {
        id: "ec-marketplace",
        title: "Marketplace & Auction Platform",
        image: "/images/casestudies/homepage-casestudy/ecommerce-category4.webp",
        features: ["Marketplace App"],
        description:
          "C2C marketplace with auctions, location discovery, and secure payments",
        link: "/online-marketplace-development",
      },
      {
        id: "ec-auctions",
        title: "Real Estate Auctions",
        image: "/images/casestudies/homepage-casestudy/ecommerce-category3.webp",
        features: ["Auction Software"],
        description:
          "Enterprise asset auction platform with live bidding and payment automation.",
        link: "/real-estate-auction-platform-development",
      },
      {
        id: "ec-ticketing",
        title: "Event Ticketing Platform",
        image: "/images/casestudies/homepage-casestudy/ecommerce-category2.webp",
        features: ["Mobile App"],
        description:
          "Multi-market event ticketing with payments, digital tickets, and analytics.",
        link: "/event-ticketing-platform-development",
      },
      {
        id: "ec-restaurant",
        title: "Restaurant Operations Hub",
        image: "/images/casestudies/homepage-casestudy/ecommerce-category1.webp",
        features: ["Web App"],
        description:
          "Multi-service restaurant management platform with live orders, inventory, and automated payments.",
        link: "/restaurant-management-software-development",
      },
      {
        id: "ec1",
        title: "Uniform Builder Tool",
         image: "/images/custom-uniform.webp",
        features: ["Web App"],
        description: "Advanced 3D uniform customization and digital ordering experience.",
        link: "/online-uniform-builder-tool",
      },
      {
        id: "ec2",
        title: "Virtual Dressing Room App",
      image: "/images/virtual-dressing.webp",
        features: ["Web App"],
        description: "AI-enabled virtual try-on experience with advanced 3D visualization.",
        link: "/virtual-dressing-room-app",
      },
    ],
  },
  {
    id: "security",
    name: "Security",
    projects: [
      {
        id: "sec1",
        title: "Security Assessment",
         image: "/images/app-sec.webp",
        features: ["Web Platform"],
        description: "Comprehensive application security and vulnerability assessment services.",
        link: "/mesusu-app-security-assessment",
      },
      {
        id: "sec2",
        title: "Artha Wellness App",
         image: "/images/artha-wellness.webp",
        features: ["Mobile App"],
        description: "Integrated wellness platform for bookings, memberships, and consultations.",
        link: "/wellness-booking-app",
      },
      {
        id: "sec3",
        title: "Medication History & EHR Integration Platform",
        image: "/images/casestudies/homepage-casestudy/healthcare-category5.webp",
        features: ["Healthcare Software"],
        description:
          "Interoperable healthcare solution ensuring accurate medication histories, seamless EHR connectivity, and safer prescription reconciliation.",
        link: "/medication-history-ehr-integration",
      },
    ],
  },
  {
    id: "communicationMedia",
    name: "Communication & Media",
    projects: [
      {
        id: "cm1",
        title: "Communication App Development",
        image: "/images/custom-uniform.webp",
        features: ["Web App"],
        description: "Advanced 3D uniform customization and digital ordering experience.",
        link: "/enterprise-communication-app-development",
      },
      {
        id: "cm2",
        title: "Creator Monetization Platform",
        image: "/images/virtual-dressing.webp",
        features: ["Web App"],
        description: "AI-enabled virtual try-on experience with advanced 3D visualization.",
        link: "/creator-monetization-platform-development",
      },
      {
        id: "cm3",
        title: "Swrahan Astrology Numerology Platform",
        image: "/images/virtual-dressing.webp",
        features: ["Web App"],
        description: "AI-enabled virtual try-on experience with advanced 3D visualization.",
        link: "/swrahan-astrology-numerology-platform",
      },
      {
        id: "cm4",
        title: "AI Powered Journaling Platform",
        image: "/images/virtual-dressing.webp",
        features: ["Web App"],
        description: "AI-enabled virtual try-on experience with advanced 3D visualization.",
        link: "/ai-powered-journaling-platform-development",
      },
    ],
  },
];

const removedMobileTitles = new Set([
  "Health Benefits Platform",
  "Health Benefits Management Software",
  "Healthcare App – Dr. First",
  "Healthcare App - Dr. First",
]);

const mobileCaseStudies = caseStudies.map((category) => ({
  ...category,
  projects: category.projects.filter((project) => !removedMobileTitles.has(project.title)),
}));

const RealStoriesMobile = () => {
  const [nav1, setNav1] = useState(null);
  const [nav2, setNav2] = useState(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const slider1Ref = useRef(null);
  const slider2Ref = useRef(null);

  // Track current project index for each category (cycles through projects)
  const [projectIndices, setProjectIndices] = useState(() => {
    const initial = {};
    mobileCaseStudies.forEach((cat, idx) => {
      initial[idx] = 0;
    });
    return initial;
  });

  useEffect(() => {
    setNav1(slider1Ref.current);
    setNav2(slider2Ref.current);
  }, []);

  // Get current project for a category
  const getCurrentProject = (categoryIndex) => {
    const category = mobileCaseStudies[categoryIndex];
    const projectIdx = projectIndices[categoryIndex] || 0;
    return category.projects[projectIdx];
  };

  // Calculate nav slider position to center the active item
  const getNavPosition = (index) => {
    // Offset by -1 so the active slide appears in the center of 3 visible items
    const pos = index - 1;
    return pos < 0 ? mobileCaseStudies.length + pos : pos;
  };

  // Determine if we should go next or prev for smooth infinite loop
  const syncNavSlider = (current, next) => {
    if (!slider2Ref.current) return;

    const totalSlides = mobileCaseStudies.length;

    // Check if going forward (including loop from last to first)
    const isGoingForward =
      (next === current + 1) ||
      (current === totalSlides - 1 && next === 0);

    // Check if going backward (including loop from first to last)
    const isGoingBackward =
      (next === current - 1) ||
      (current === 0 && next === totalSlides - 1);

    if (isGoingForward) {
      slider2Ref.current.slickNext();
    } else if (isGoingBackward) {
      slider2Ref.current.slickPrev();
    } else {
      // For jumps (clicking nav items), use slickGoTo
      slider2Ref.current.slickGoTo(getNavPosition(next));
    }
  };

  // Cycle to next project for a category when leaving it
  const cycleProjectIndex = (categoryIndex) => {
    setProjectIndices((prev) => {
      const category = mobileCaseStudies[categoryIndex];
      const currentIdx = prev[categoryIndex] || 0;
      const nextIdx = (currentIdx + 1) % category.projects.length;
      return { ...prev, [categoryIndex]: nextIdx };
    });
  };

  useEffect(() => {
    if (nav1 && nav2) {
      nav1.slickGoTo(0);
      nav2.slickGoTo(getNavPosition(0));
    }
  }, [nav1, nav2]);

  const handleSlideChange = (index) => {
    setActiveSlideIndex(index);
    if (slider1Ref.current) {
      slider1Ref.current.slickGoTo(index);
    }
    if (slider2Ref.current) {
      slider2Ref.current.slickGoTo(getNavPosition(index));
    }
  };

  // Shared animation settings for both sliders
  const transitionSpeed = 600;
  const transitionEase = 'cubic-bezier(0.45, 0, 0.55, 1)';

  // Main slider settings (slider-for)
  const mainSliderSettings = {
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 3000,
    centerMode: true,
    infinite: true,
    centerPadding: "30px",
    initialSlide: 0,
    speed: transitionSpeed,
    cssEase: transitionEase,
    pauseOnHover: false,
    pauseOnFocus: false,
    beforeChange: (current, next) => {
      // Cycle project for the category we're leaving
      cycleProjectIndex(current);
      setActiveSlideIndex(next);
      // Sync nav slider using next/prev for smooth infinite loop
      syncNavSlider(current, next);
    },
  };

  // Navigation slider settings (slider-nav)
  const navSliderSettings = {
    slidesToShow: 3,
    slidesToScroll: 1,
    dots: false,
    focusOnSelect: false,
    autoplay: false,
    infinite: true,
    initialSlide: getNavPosition(0),
    arrows: false,
    swipe: false,
    speed: transitionSpeed,
    cssEase: transitionEase,
  };

  return (
    <div className="w-full lg:hidden">
      {/* Navigation Slider (slider-nav) - Category Names */}
      <div className="slider-nav mb-4">
        <Slider {...navSliderSettings} ref={slider2Ref}>
          {mobileCaseStudies.map((category, index) => (
            <div key={category.id}>
              <button
                className={`relative py-1 h-[50px] px-4 font-bold w-full text-sm text-center overflow-visible transition-all border-0 duration-500 cursor-pointer mx-auto
                  ${activeSlideIndex === index
                    ? "text-[#337BFF]"
                    : "text-gray-700 hover:text-[#337BFF]"
                  }`}
                role="tab"
                aria-selected={activeSlideIndex === index}
                onClick={() => {
                  handleSlideChange(index);
                }}
              >
                {category.name}
                {activeSlideIndex === index && (
                  <>
                    <div className="absolute inset-x-0 flex justify-center top-[83%]">
                      <div className="h-px w-full bg-[#337BFF]" style={{ animation: 'fadeIn 0.3s ease-out 0.2s both' }}></div>
                    </div>
                    <div className="absolute inset-x-0 flex justify-center bottom-0">
                      <div className="w-0 h-0 border-l-8 border-r-8 border-b-8 border-transparent border-b-[#337BFF] rotate-180" style={{ animation: 'fadeIn 0.3s ease-out 0.2s both' }}></div>
                    </div>
                  </>
                )}
              </button>
            </div>
          ))}
        </Slider>
      </div>

      {/* Main Slider (slider-for) - Project Cards */}
      <div className="slider-for">
        <Slider {...mainSliderSettings} ref={slider1Ref}>
          {mobileCaseStudies.map((category, categoryIndex) => {
            const project = getCurrentProject(categoryIndex);
            return (
              <div key={`${category.id}-${projectIndices[categoryIndex]}`} className="px-2">
                <div className="relative h-[400px] rounded-lg overflow-hidden">
                  {/* Background Image */}
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-in-out transform hover:scale-105"
                    style={{
                      backgroundImage: `url(${project?.image ||
                        "https://placehold.co/1000x800/cccccc/000000?text=No+Image"
                        })`,
                    }}
                  />

                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent" />

                  {/* Content */}
                  <div className="relative z-10 h-full flex flex-col justify-end p-6">
                    <h3 className="text-xl font-bold text-white mb-3 transition-all duration-300 ease-in-out transform hover:translate-x-2">
                      {project?.title || "Untitled Project"}
                    </h3>

                    <div className="flex flex-wrap gap-2 mb-3">
                      {(project?.features || []).map((feature, i) => (
                        <span
                          key={i}
                          className="border-white border text-white rounded-full text-xs font-medium px-3 py-1 transition-all duration-300 ease-in-out hover:bg-white hover:text-blue-600"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>

                    <p className="text-sm text-white/90 mb-4 line-clamp-3">
                      {project?.description || "No description available."}
                    </p>

                    <Link
                      href={project?.link || "/"}
                      className="inline-flex items-center text-white font-bold text-base group"
                    >
                      SEE THE IMPACT
                      <svg
                        aria-hidden="true"
                        className="ml-2 w-4 h-4 transition-transform duration-300 ease-in-out group-hover:translate-x-1"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </Slider>
      </div>
    </div>
  );
};

export default RealStoriesMobile;
