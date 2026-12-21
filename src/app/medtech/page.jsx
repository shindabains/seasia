import MedTechEvidence from "./MedTechEvidence";

export const metadata = {
  title: "MedTech | Seasia",
  description:
    "We help healthcare and MedTech enterprises engineer connected, reliable and intelligent software ecosystems while strengthening product quality and release confidence.",
};

const valueItems = [
  {
    icon: "/images/medtech/med-icon5.svg",
    label: "Medical technology platform engineering & modernization",
  },
  {
    icon: "/images/medtech/med-icon6.svg",
    label: "Connected medical systems & healthcare interoperability",
  },
  {
    icon: "/images/medtech/med-icon7.svg",
    label: "Intelligent clinical & operational workflow automation",
  },
  {
    icon: "/images/medtech/med-icon8.svg",
    label: "Continuous quality engineering & software verification",
  },
];

const standards = [
  { src: "/images/medtech/partner1.svg", alt: "ISO" },
  { src: "/images/medtech/partner2.svg", alt: "IEC 62304:2006" },
  { src: "/images/medtech/partner3.svg", alt: "ISO" },
  { src: "/images/medtech/partner5.svg", alt: "FDA" },
  { src: "/images/medtech/partner4.svg", alt: "HIPAA" },
  { src: "/images/medtech/partner6.svg", alt: "HL7 FHIR" },
];

const profileFacts = [
  { label: "Delivery model", value: "Managed services" },
  { label: "Timeline", value: "AEM & Blue Conic since Jul 2023. 41 months" },
  { label: "Technologies", value: "AEM, Java, BlueConic, TrustArc" },
];

const impactMetrics = [
  { label: "Delivery predictability", value: "94%", text: "Sprint commitments on time" },
  { label: "Engineering efficiency", value: "18%", text: "Faster AEM release cycle" },
  { label: "Quality & reliability", value: "30%", text: "Reduction in production defects" },
  { label: "Client experience & ownership", value: "4.8/5", text: "Customer satisfaction (CSAT)" },
];

const hmsFacts = [
  { label: "Engagement", value: "Long-term enhancement partnership" },
  { label: "Technologies", value: "Java, Spring Boot, Angular, Oracle 19c, Selenium" },
];

const hmsMetrics = [
  { label: "Claim turnaround", value: "50%", text: "Faster claim turnaround" },
  { label: "Claims per processor", value: "2X", text: "Claims handled per processor" },
  { label: "Adjudication accuracy", value: "70%", text: "Fewer adjudication errors" },
  { label: "Cardholder experience", value: "4.75/5", text: "Cardholder satisfaction" },
];

const bdFacts = [
  { label: "Engagement", value: "Parallel multi-product delivery" },
  { label: "Technologies", value: "C#, TCP, device integration, mobile compatibility" },
];

const bdMetrics = [
  { label: "Delivery predictability", value: "96%", text: "Release milestones met on schedule" },
  { label: "Engineering efficiency", value: "XrayTransfer", text: "Purpose-built C#/TCP X-ray data-transfer tool" },
  { label: "Quality & reliability", value: "95%", text: "Defect removal efficiency (DRE)" },
  { label: "Client experience & ownership", value: "4.9/5", text: "Customer satisfaction (CSAT)" },
];

const smartPisFacts = [
  { label: "Integration", value: "Integrated into the existing CRM" },
  { label: "Technologies", value: "Microsoft Copilot, Azure, Power BI" },
];

const smartPisMetrics = [
  { label: "Delivery predictability", value: "92%", text: "Milestones delivered on time" },
  { label: "Engineering efficiency", value: "24%", text: "Increase in feature delivery throughput" },
  { label: "Quality & reliability", value: "24/7", text: "Availability" },
  { label: "Client experience & ownership", value: "Second", text: "BD engagement" },
];

const drFirstFacts = [
  { label: "Engagement", value: "15+ year partnership" },
  { label: "Technologies", value: "Oracle GoldenGate, UI/API automation, EHR integration" },
];

const drFirstMetrics = [
  { label: "Delivery predictability", value: "95%", text: "Milestones delivered on time" },
  { label: "Engineering efficiency", value: "50%", text: "Shorter MedHx regression cycle" },
  { label: "Quality & reliability", value: "99.9%", text: "Availability; near-zero failover data loss" },
  { label: "Client experience & ownership", value: "15+ years", text: "Renewed every year" },
];

const profiles = [
  {
    tab: "MMS",
    title: "MMS",
    image: "/images/medtech/med-casestudy1.jpg",
    summary:
      "Digital publishing and audience-engagement stack for the oldest state medical association in the US, founded 1781.",
    detail:
      "AEM content delivery across massmed.org, nejm.org and NEJM Clinician; Blue Conic dialogues, segmentation and consent for NEJM and Journal Watch.",
    facts: profileFacts,
    impact: "42%",
    impactText: "Faster campaign-to-live turnaround",
    metrics: impactMetrics,
  },
  {
    tab: "HMS",
    title: "HMS",
    image: "/images/medtech/med-casestudy2.jpg",
    summary: "Unified claims and benefits processing across payers, provinces and plan types.",
    detail: "Microservices, configurable rules engine, EDI and real-time claims adjudication.",
    facts: hmsFacts,
    impact: "60%",
    impactText: "Faster client onboarding",
    metrics: hmsMetrics,
  },
  {
    tab: "BD",
    title: "BD: Device Software Assurance",
    image: "/images/medtech/med-casestudy3.jpg",
    summary: "Assurance across bedside, pharmacy, imaging and vascular access products.",
    detail: "Functional, non-functional, UI, API, database and device integration testing; built XrayTransfer.",
    facts: bdFacts,
    impact: "4 products",
    impactText: "Clinical and device-connected products assured",
    metrics: bdMetrics,
  },
  {
    tab: "Smart-PIS",
    title: "BD: Smart-PIS",
    image: "/images/medtech/med-casestudy4.jpg",
    summary: "Simplifies access to patient records and medication information held in the existing CRM.",
    detail: "Smart extraction, context sensitive chatbot, reminders and follow-ups.",
    facts: smartPisFacts,
    impact: "60%+",
    impactText: "Faster patient-information retrieval",
    metrics: smartPisMetrics,
  },
  {
    tab: "DrFirst",
    title: "DrFirst",
    image: "/images/medtech/med-casestudy5.jpg",
    summary: "Supports reliable e-prescribing and medication-history products, including Rcopia and MedHx.",
    detail: "Live standby with bi-directional replication; UI/API automation and EHR testing.",
    facts: drFirstFacts,
    impact: "Near-instant",
    impactText: "Failover, down from 30+ minutes",
    metrics: drFirstMetrics,
  },
];

export default function MedTechPage() {
  return (
    <main className="bg-white">
      <div className="relative" style={{ background: "#F5F8F9" }}>
      <section className="mt-hero relative overflow-hidden">
        <style>{`
          .mt-hero { height: 420px; }
          .mt-hero-photo {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
            object-position: center;
          }
          @media (min-width: 64rem) {
            .mt-hero { height: 640px; }
            .mt-hero .mt-hero-copy {
              position: absolute;
              top: 0;
              bottom: 0;
              left: max(2.5rem, calc((100% - 1440px) / 2));
              width: 55%;
              display: flex;
              align-items: center;
              padding-left: 0;
            }
          }
        `}</style>
        <img
          src="/images/medtech/met-img3.jpg"
          alt="Clinician using a patient monitor"
          className="mt-hero-photo"
        />
        <div className="mt-hero-copy px-4 py-8 sm:px-6 lg:px-10">
          <div>
            <h1 className="font-bold" style={{ fontSize: "clamp(40px, 4vw, 56px)", lineHeight: 1.05 }}>
              <span style={{ color: "#1A1A1A" }}>Med</span>
              <span style={{ color: "#2F6BFF" }}>Tech</span>
            </h1>
            <span className="mt-3 block" style={{ width: 56, height: 3, background: "#2F6BFF" }} aria-hidden="true" />
            <p className="mt-4" style={{ maxWidth: 546, fontSize: 22, lineHeight: 1.55, color: "#5C677A" }}>
              We help healthcare and MedTech enterprises engineer connected, reliable and intelligent software ecosystems while strengthening product quality and release confidence.
            </p>
          </div>
        </div>
      </section>

      <section
        className="absolute inset-x-0 bottom-0 z-10 px-4 sm:px-6 lg:px-10"
        style={{ transform: "translateY(50%)" }}
      >
        <style>{`
          @media (min-width: 40rem) {
            .mt-standards-logos { grid-template-columns: repeat(6, minmax(0, 1fr)); }
          }
        `}</style>
        <div
          className="mx-auto flex max-w-[1440px] flex-col gap-4 bg-white px-5 py-4 sm:flex-row sm:items-center sm:gap-2 sm:px-6"
          style={{ borderRadius: 20, boxShadow: "0 12px 36px rgba(22, 46, 83, 0.1)" }}
        >
          <div className="flex shrink-0 items-center gap-3 pr-2">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E8F1FF]">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                <path d="M11 2.8l6.2 2.3v4.8c0 3.6-2.5 6.2-6.2 7.6C7.3 16.1 4.8 13.5 4.8 9.9V5.1L11 2.8z" stroke="#337BFF" strokeWidth="1.6" strokeLinejoin="round" />
                <path d="M8.4 11.1l1.8 1.8 3.6-3.7" stroke="#337BFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <p
              className="font-semibold uppercase tracking-[0.08em] text-primary"
              style={{ fontSize: 11, lineHeight: "15px" }}
            >
              Industry standards &amp;
              <br />
              regulatory expertise
            </p>
          </div>
          <ul className="mt-standards-logos grid min-w-0 flex-1 list-none grid-cols-3">
            {standards.map((logo, index) => (
              <li
                key={logo.src}
                className={`flex items-center justify-center px-2 ${index > 0 ? "sm:border-l sm:border-[#E6EDF5]" : ""}`}
                style={{ minHeight: 72 }}
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="w-auto max-w-full object-contain"
                  style={{ height: "auto", maxHeight: 70 }}
                />
              </li>
            ))}
          </ul>
        </div>
      </section>
      </div>

      <section
        className="px-4 pb-14 pt-28 sm:px-6 lg:px-10 lg:pb-20 lg:pt-16"
        style={{ background: "linear-gradient(100deg, #FFF3DC 0%, #FFF9F1 32%, #F5F9FF 62%, #D9E9FF 100%)" }}
      >
        <div className="mx-auto max-w-[1180px]">
          <h2 className="mt-10 font-bold" style={{ fontSize: 40, lineHeight: 1.15, color: "#141414" }}>
            How We Create <span style={{ color: "#2F6BFF" }}>Value</span>
          </h2>
          <ul className="mt-10 grid list-none grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {valueItems.map((item, index) => {
              const featured = index === 2;
              const last = index === valueItems.length - 1;
              return (
                <li
                  key={item.label}
                  className={`px-6 pb-8 pt-7 ${featured ? "text-white" : "border border-[#E6EDF5] text-[#1A1A1A]"}`}
                  style={
                    featured
                      ? { background: "#1E4ED8", borderRadius: 0 }
                      : { background: last ? "#F2F7FF" : "#fff", boxShadow: "0 10px 28px rgba(22, 46, 83, 0.05)", borderRadius: 0 }
                  }
                >
                  <img src={item.icon} alt="" width={64} height={64} className="h-16 w-16" />
                  <span
                    className="mt-5 block"
                    style={{ width: 28, height: 2, background: featured ? "#FFFFFF" : "#3B7BFF" }}
                    aria-hidden="true"
                  />
                  <p
                    className={`mt-4 font-bold ${featured ? "text-white" : "text-[#1A1A1A]"}`}
                    style={{ fontSize: 16, lineHeight: 1.45, fontWeight: 700 }}
                  >
                    {item.label}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <MedTechEvidence profiles={profiles} />

    </main>
  );
}
