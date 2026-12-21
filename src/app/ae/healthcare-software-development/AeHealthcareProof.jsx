"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import "./ae-healthcare-proof.css";
import "./ae-healthcare-outcomes-fill.css";

const STATS = [
  {
    value: "40%",
    label: "Fewer patient no-shows after HIPAA telehealth rollout",
  },
  {
    value: "< 6 Months",
    label: "Kickoff to production-ready platform",
  },
  {
    value: "35%",
    label: "Better chronic-care treatment compliance via remote monitoring",
  },
  {
    value: "150+",
    label: "Healthcare and wellness software projects delivered",
  },
];

const PROJECTS = [
  {
    title: "MedHx",
    category: "Medication History & EHR Integration",
    description:
      "Delivered automated quality engineering for medication history aggregation, validating multi-source data accuracy, EHR interoperability, drug identity normalization, and reliable medication reconciliation.",
    image: "/images/usa-healthcare/usa-healthcare-img1.png",
    href: "/medication-history-ehr-integration",
  },
  {
    title: "Claims Management Platform",
    category: "Health Benefits Administration",
    description:
      "Engineered a cloud-ready, multi-payer claims platform with configurable adjudication rules, automated settlement, payer management, and AI-assisted claims triage.",
    image: "/images/usa-healthcare/usa-healthcare-img2.png",
    href: "/claims-management-platform-modernization",
  },
  {
    title: "Digital Therapeutic CBT App",
    category: "Mental Health & Digital Therapeutics",
    description:
      "Engineered a UKCA-marked digital therapeutic platform featuring structured CBT programs, clinical screening, AI-assisted support, mood tracking, crisis escalation, and secure patient engagement.",
    image: "/images/usa-healthcare/usa-healthcare-img3.png",
    href: "/digital-therapeutic-cbt-app-development",
  },
  {
    title: "Bloom",
    category: "Family Health Records",
    description:
      "Engineered a centralized, multi-dependent mobile health platform with QR health cards, medication scheduling, and secure document sharing.",
    image: "/images/usa-healthcare/usa-healthcare-img4.png",
    href: "/family-health-records-app-development",
  },
  {
    title: "Aesthetic Practice Management System",
    category: "Clinical & Revenue Cycle Management",
    description:
      "Built an integrated practice management platform connecting EHR, scheduling, telehealth, clinical documentation, care management, billing, memberships, and automated revenue-cycle workflows.",
    image: "/images/usa-healthcare/usa-healthcare-img5.png",
    href: "/aesthetic-practice-management-system",
  },
  {
    title: "Smart-PIS",
    category: "AI Patient Information System",
    description:
      "Developed an AI-powered clinical information layer enabling natural-language patient record retrieval, contextual data extraction, automated follow-ups, and traceable access to governed healthcare data.",
    image: "/images/usa-healthcare/usa-healthcare-img6.png",
    href: "/ai-patient-information-system",
  },
  {
    title: "Massachusetts Medical Society",
    category: "Healthcare Membership & Digital Experience Management",
    description:
      "Managed and enhanced membership, subscription, and content delivery platforms for 25,000 members, enabling personalized digital experiences and scalable platform operations.",
    image: "/images/usa-healthcare/usa-healthcare-img7.png",
    href: "/medical-association-member-platform",
    inset: true,
  },
  {
    title: "BD Medical Device Platforms",
    category: "Medical Device Software Testing & Assurance",
    description:
      "Delivered risk-based quality engineering across four medical device platforms, validating medication alerts, controlled-substance dispensing, imaging data transfers, and clinical workflows.",
    image: "/images/usa-healthcare/usa-healthcare-img8.png",
    href: "/medical-device-software-testing",
    inset: true,
  },
  {
    title: "Inner Explorer",
    category: "School Mental Health & Mindfulness Platform",
    description:
      "Developed a bilingual mindfulness platform with age-based programs, guided sessions, AI-assisted personalization, engagement analytics, and progress tracking across iOS and Android.",
    image: "/images/usa-healthcare/usa-healthcare-img9.png",
    href: "/school-mental-health-platform",
    inset: true,
  },
  {
    title: "Afyanet",
    category: "Telehealth & Virtual Care Management",
    description:
      "Engineered a cross-platform telehealth solution integrating chat, audio/video consultations, clinician discovery, digital prescriptions, diagnostic test orders, and connected pharmacy and laboratory services.",
    image: "/images/usa-healthcare/usa-healthcare-img10.png",
    href: "/telehealth-consultation-platform-development",
    inset: true,
  },
  {
    title: "Artha",
    category: "Wellness Studio Booking",
    description:
      "Architected a multi-location scheduling application featuring real-time class booking, calendar synchronization, and digital membership payment flows.",
    image: "/images/usa-healthcare/usa-healthcare-img11.png",
    href: "/wellness-booking-app",
    inset: true,
  },
  {
    title: "Cardio App",
    category: "Connected Cardiac Telemetry",
    description:
      "Developed an IoT/BLE mobile application streaming real-time vitals from wearable monitors with automated clinical anomaly alerts.",
    image: "/images/usa-healthcare/usa-healthcare-img13.png",
    href: "/cardio-app-development",
    inset: true,
  },
];

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d="M3.5 10.5L10.5 3.5M10.5 3.5H5.25M10.5 3.5V8.75"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const INITIAL_COUNT = 6;

export default function AeHealthcareProof() {
  const [showAll, setShowAll] = useState(false);
  const visibleProjects = showAll ? PROJECTS : PROJECTS.slice(0, INITIAL_COUNT);

  return (
    <section id="proof-of-work" className="ae-healthcare-outcomes">
      <style>{`
        .ae-healthcare-outcomes {
          background: linear-gradient(180deg, #e7f1fc 0%, #f6f9fd 38%, #eef4fb 100%) !important;
        }
        .ae-healthcare-outcomes-intro {
          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          justify-content: center !important;
          text-align: center !important;
          gap: 0.55rem !important;
        }
        .ae-healthcare-outcomes-badge {
          display: inline-flex !important;
          margin: 0 0 0.35rem !important;
          border: 1px solid #d5e4f8 !important;
          border-radius: 999px !important;
          background: #fff !important;
          padding: 0.28rem 0.8rem !important;
          color: #2F6BFF !important;
          font-size: 11px !important;
          font-weight: 700 !important;
          letter-spacing: 0.08em !important;
          line-height: 1.3 !important;
          text-transform: uppercase !important;
          white-space: nowrap !important;
        }
        .ae-healthcare-outcomes-title {
          max-width: 1100px !important;
          color: #0B1224 !important;
          font-size: clamp(30px, 2.7vw, 40px) !important;
          text-align: center !important;
        }
        .ae-healthcare-outcomes-lead {
          flex: none !important;
          max-width: 920px !important;
          margin: 0.1rem auto 0 !important;
          text-align: center !important;
        }
        .ae-healthcare-outcomes-stat-value {
          color: #2F6BFF !important;
          font-size: 30px !important;
        }
        @media (max-width: 900px) {
          .ae-healthcare-outcomes-badge { white-space: normal !important; }
          .ae-healthcare-outcomes-title,
          .ae-healthcare-outcomes-lead { max-width: 640px !important; }
        }
      `}</style>
      <div className="ae-healthcare-outcomes-inner">
        <div className="ae-healthcare-outcomes-intro">
          {/* <p className="ae-healthcare-outcomes-badge">Verified Proof &amp; Case Studies</p> */}
          <h2 className="ae-healthcare-outcomes-title">
            Clinical Outcomes Our Clients Can Point To
          </h2>
          <p className="ae-healthcare-outcomes-lead">
            Not outcomes we would like to have. Outcomes our engineering teams have delivered on signed client engagements.
          </p>
        </div>

        <div className="ae-healthcare-outcomes-stats">
          {STATS.map((stat) => (
            <article key={stat.value} className="ae-healthcare-outcomes-stat">
              <p className="ae-healthcare-outcomes-stat-value">{stat.value}</p>
              <p className="ae-healthcare-outcomes-stat-label">{stat.label}</p>
            </article>
          ))}
        </div>

        <div className="ae-healthcare-outcomes-grid">
          {visibleProjects.map((project) => (
            <Link
              key={project.title}
              href={project.href}
              className="ae-healthcare-outcomes-card"
              aria-label={`View ${project.title} case study`}
            >
              <Image
                src={project.image}
                alt=""
                fill
                sizes="(max-width: 767px) 100vw, 50vw"
                className={
                  project.inset
                    ? "object-cover object-center ae-healthcare-outcomes-photo-inset"
                    : "object-cover object-center"
                }
              />
              <span className="ae-healthcare-outcomes-arrow" aria-hidden="true">
                <ArrowIcon />
              </span>
              <div className="ae-healthcare-outcomes-copy">
                <h3 className="ae-healthcare-outcomes-card-title">{project.title}</h3>
                <p className="ae-healthcare-outcomes-category">{project.category}</p>
                <p className="ae-healthcare-outcomes-body">{project.description}</p>
              </div>
            </Link>
          ))}
        </div>

        {showAll ? null : (
          <div className="ae-healthcare-outcomes-more">
            <button
              type="button"
              className="ae-healthcare-outcomes-more-btn"
              onClick={() => setShowAll(true)}
            >
              View More
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
