import Image from "next/image";
import "./usa-healthcare-sections.css";
import "./usa-healthcare-services.css";

const SERVICES = [
  {
    title: "Custom EHR & EMR Development",
    icon: "/images/usa-healthcare/usa-health-icon7.svg",
    points: [
      "Build compliant, certified electronic health records platforms from scratch, or modernize legacy systems for cloud performance",
      "Bi-directional integrations using SMART-on-FHIR and HL7 v2/v3 protocols for Epic, Cerner, Allscripts, and Athenahealth",
      "ONC certification alignment, ICD-10, LOINC, and SNOMED CT coding standards",
      "Database architecture designed for PHI — not retrofitted after schema is built",
    ],
  },
  {
    title: "Telehealth & Virtual Care Platforms",
    icon: "/images/usa-healthcare/usa-health-icon8.svg",
    points: [
      "High-availability telemedicine software with WebRTC video, encrypted asynchronous messaging, and e-prescriptions (e-Rx)",
      "Automated appointment scheduling, clinical billing integration, and insurance claims workflows",
      "HIPAA-compliant architecture from infrastructure through data layer - BAA executed before development starts",
      "EHR-integrated provider and patient portals with role-based access and audit logging",
    ],
  },
  {
    title: "Medical & Patient Mobile Apps",
    icon: "/images/usa-healthcare/usa-health-icon9.svg",
    points: [
      "Native iOS and Android health applications with clinical UI/UX designed for actual care workflows",
      "Chronic condition management, digital intake, remote monitoring, and care-coordination apps",
      "Every build is QA-tested on 500+ real physical devices - not emulators",
      "HIPAA-compliant data storage, biometric authentication, and PHI handling from the first sprint",
    ],
  },
  {
    title: "Remote Patient Monitoring (RPM) & IoT",
    icon: "/images/usa-healthcare/usa-health-icon10.svg",
    points: [
      "Bluetooth Low Energy (BLE) connectivity for bedside monitors, wearables, and medical-grade devices",
      "Real-time biometric data feeds with configurable clinical alert thresholds and escalation logic",
      "FDA SaMD-aware development process for software functioning as a medical device",
      "Secure cloud data pipelines with real-time analytics and clinician-facing dashboards",
    ],
  },
  {
    title: "AI-Assisted Clinical Tools",
    icon: "/images/usa-healthcare/usa-health-icon11.svg",
    points: [
      "NLP transcription for clinical encounter notes - reduces documentation fatigue for clinical staff",
      "Diagnostic-support models and clinical decision algorithms with explainability built in",
      "Machine learning-driven risk stratification and predictive patient deterioration alerts",
      "AI tooling built to the same HIPAA, audit, and access-control standards as the rest of the platform",
    ],
  },
  {
    title: "Wellness & Behavioral Health Platforms",
    icon: "/images/usa-healthcare/usa-health-icon12.svg",
    points: [
      "Digital mental health and wellness applications with PHQ-9 / GAD-7 self-assessments built in",
      "Habit-tracking algorithms, secure session scheduling, and therapist-patient communication flows",
      "Corporate wellness platforms with HR system integration and population-health reporting",
      "Consumer wellness apps built mobile-first and tested on 500+ real devices",
    ],
  },
];

export default function UsaHealthcareHowWeWork() {
  return (
    <section id="how-we-work" className="usa-healthcare-build">
      <div className="usa-healthcare-build-inner">
        <div className="usa-healthcare-build-intro">
          <h2 className="usa-healthcare-build-title">
            Full-Lifecycle Custom Healthcare Software Development
          </h2>
          <p className="usa-healthcare-build-lead">
            From early-stage digital health startups to enterprise hospital networks, six capability areas, matched to where healthcare technology projects actually get stuck.
          </p>
        </div>

        <div className="usa-healthcare-build-grid">
          {SERVICES.map((service) => (
            <article key={service.title} className="usa-healthcare-build-card">
              <div className="usa-healthcare-build-card-head">
                <Image
                  src={service.icon}
                  alt=""
                  width={48}
                  height={48}
                  className="usa-healthcare-build-icon"
                  aria-hidden="true"
                />
                <h3 className="usa-healthcare-build-card-title">{service.title}</h3>
              </div>
              <ul className="usa-healthcare-build-points">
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
    <svg className="usa-healthcare-gold-check" viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="10" fill="#0d9488" />
      <path d="M5.8 10.3l2.6 2.5 5.8-6" fill="none" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
