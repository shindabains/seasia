import Image from "next/image";
import "./ae-healthcare-sections.css";
import "./ae-healthcare-services.css";

const SERVICES = [
  {
    title: "Hospital Management &\nHealthcare ERP Dubai",
    icon: "/images/uae-healthcare/uae-health-icon1.svg",
    points: [
      "Modular inpatient bed allocation and operating theatre scheduling",
      "Integrated digital patient intake, pharmacy POS, and LIS pipelines",
      "Multi-department procurement, asset management, and clinical billing",
      "Enterprise healthcare ERP management for regional hospital networks",
    ],
  },
  {
    title: "Clinic & Patient\nManagement Software UAE",
    icon: "/images/uae-healthcare/uae-health-icon2.svg",
    points: [
      "Specialized outpatient scheduling and dynamic doctor queue systems",
      "Automated patient check-in with native Emirates ID verification",
      "Specialty-specific clinical templates and digital diagnostic reporting",
      "Patient management software for multi-branch polyclinics",
    ],
  },
  {
    title: "NABIDH, Malaffi & Riayati\nIntegration",
    icon: "/images/uae-healthcare/uae-health-icon3.svg",
    points: [
      "HL7 and FHIR data pipelines built to regional minimum data sets",
      "Standardized clinical coding alignment for ICD-10, LOINC, and SNOMED CT",
      "Legacy EMR modernization to pass DHA, DOH, and MOHAP licensing",
      "Unified multi-HIE message routing for cross-emirate facilities",
    ],
  },
  {
    title: "Custom EHR & EMR\nDevelopment",
    icon: "/images/uae-healthcare/uae-health-icon4.svg",
    points: [
      "Electronic health records software designed to eliminate charting fatigue",
      "Specialty-specific charting workflows and longitudinal patient profiles",
      "Automated clinical decision support and prescription interaction checks",
      "Bi-directional clinical data exchange and custom EMR system integration",
    ],
  },
  {
    title: "Telehealth & Virtual Care\nPlatforms",
    icon: "/images/uae-healthcare/uae-health-icon5.svg",
    points: [
      "DHA and DOH-compliant virtual consultation architectures",
      "Secure WebRTC video visits, asynchronous chat, and digital triage",
      "Automated insurance eligibility verification and TPA claims workflows",
      "Integrated electronic prescriptions (e-Rx) and regional payment gateways",
    ],
  },
  {
    title: "Medical & Patient Mobile\nApp Development",
    icon: "/images/uae-healthcare/uae-health-icon6.svg",
    points: [
      "Native iOS and Android healthcare app development with Arabic RTL layouts",
      "Biometric authentication, family health profiles, and records access",
      "WhatsApp Business API integration for appointment alerts and lab updates",
      "Cross-device QA testing on 500+ physical mobile devices",
    ],
  },
  {
    title: "Clinical AI & Smart Hospital\nSystems",
    icon: "/images/uae-healthcare/uae-health-icon7.svg",
    points: [
      "Diagnostic assistance models built to DOH Responsible AI Standards",
      "Real-time patient deterioration alerts and ICU anomaly detection",
      "Arabic and English clinical NLP for encounter note transcription",
      "Predictive clinical risk stratification and bed-occupancy forecasting",
    ],
  },
  {
    title: "Bilingual Patient\nExperience Platforms",
    icon: "/images/uae-healthcare/uae-health-icon8.svg",
    points: [
      "Arabic/English portals with RTL layout support",
      "WhatsApp Business API patient communication flows",
      "Mobile-first booking, reminders, and discharge tools",
      "Medical tourism and international patient portals",
    ],
  },
  {
    title: "PDPL & Regulatory-\nCompliant Architecture",
    icon: "/images/uae-healthcare/uae-health-icon9.svg",
    points: [
      "UAE data residency and cross-border compliance",
      "Consent management and patient data rights flows",
      "Encryption, MFA, and immutable audit logging",
      "DOH Responsible AI Standards alignment",
    ],
  },
  {
    title: "Wellness & Mental Health\nApp Development",
    icon: "/images/uae-healthcare/uae-health-icon10.svg",
    points: [
      "Corporate wellness platforms for UAE-based enterprises",
      "Chronic disease management and home-care apps",
      "Wearable integrations and IoT remote monitoring",
      "Bilingual content delivery and habit-tracking systems",
    ],
  },
];

export default function AeHealthcareHowWeWork() {
  return (
    <section id="how-we-work" className="ae-healthcare-build">
      <div className="ae-healthcare-build-inner">
        {/* <p className="ae-healthcare-build-badge">Solutions &amp; Core Capabilities</p> */}
        <div className="ae-healthcare-build-intro">
          <h2 className="ae-healthcare-build-title">
            Custom Healthcare Software Development Services in the UAE
          </h2>
          <p className="ae-healthcare-build-lead">
            Enterprise-grade engineering services tailored for hospitals, outpatient polyclinics, health tech startups, and integrated medical supply chains across the GCC.
          </p>
        </div>

        <div className="ae-healthcare-build-grid">
          {SERVICES.map((service) => (
            <article key={service.title} className="ae-healthcare-build-card">
              <div className="ae-healthcare-build-card-head">
                <Image
                  src={service.icon}
                  alt=""
                  width={48}
                  height={48}
                  className="ae-healthcare-build-icon"
                  aria-hidden="true"
                />
                <h3 className="ae-healthcare-build-card-title">{service.title}</h3>
              </div>
              <ul className="ae-healthcare-build-points">
                {service.points.map((point) => (
                  <li key={point}>
                    <GoldCheck />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function GoldCheck() {
  return (
    <svg className="ae-healthcare-gold-check" viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="10" fill="#2F6BFF" />
      <path d="M5.8 10.3l2.6 2.5 5.8-6" fill="none" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
