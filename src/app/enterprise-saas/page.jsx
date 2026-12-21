import Evidence from "./Evidence";

export const metadata = {
  title: "Enterprise SaaS | Seasia",
  description:
    "We help enterprises build, modernize and scale intelligent software products with engineering excellence and continuous quality.",
};

const valueItems = [
  {
    icon: "/images/Saas/saas-icon1.svg",
    label: "SaaS product engineering & platform modernization",
  },
  {
    icon: "/images/Saas/saas-icon2.svg",
    label: "Cloud-native architecture & scalable infrastructure",
  },
  {
    icon: "/images/Saas/saas-icon3.svg",
    label: "Connected integrations & product ecosystems",
  },
  {
    icon: "/images/Saas/saas-icon4.svg",
    label: "Continuous delivery & release confidence",
  },
];

const standards = [
  { src: "/images/Saas/saas-logo1.svg", alt: "ISO 27001" },
  { src: "/images/Saas/saas-logo2.svg", alt: "AICPA SOC" },
  { src: "/images/Saas/saas-logo3.svg", alt: "ISO 27017 Certified" },
  { src: "/images/Saas/saas-logo4.svg", alt: "GDPR" },
  { src: "/images/Saas/saas-logo5.svg", alt: "W3C WCAG 2.2 A" },
  { src: "/images/Saas/saas-logo6.svg", alt: "ISO 42001" },
];

const profiles = [
  {
    tab: "Tevio",
    title: "Tevio",
    image: "/images/Saas/saas-casestudy1.jpg",
    summary: "Unifies restaurant, grocery, catering and delivery operations.",
    detail: "Five microservices for orders, inventory, reservations, payouts and real-time coordination.",
    facts: [
      { label: "Delivery model", value: "Agile" },
      { label: "Timeline", value: "10–12 months" },
      { label: "Technologies", value: "React, Node.js, PostgreSQL, Redis, Paystack" },
    ],
    impactLabel: "Customer base growth",
    impact: "50%",
    impactText: "Increase within six months.",
    metrics: [
      { label: "Faster deliveries", value: "30%", text: "Reduction in average delivery time." },
      { label: "App experience rating", value: "4.8/5", text: "Reported user experience and reliability rating." },
      { label: "Business verticals", value: "04", text: "Restaurant, grocery, catering and delivery." },
    ],
  },
  {
    tab: "VeniVibe",
    title: "VeniVibe",
    image: "/images/Saas/saas-casestudy2.jpg",
    summary: "Enables organizers to manage events, ticket sales and attendee experiences.",
    detail: "Modular services for tickets, payments, subscriptions, refunds and analytics.",
    facts: [
      { label: "Delivery model", value: "Agile" },
      { label: "Timeline", value: "10–12 months" },
      { label: "Technologies", value: "Node.js, PostgreSQL, Python, Redis" },
    ],
    impactLabel: "Business impact",
    impact: "25%",
    impactText: "Faster process turnaround",
    metrics: [
      { label: "Delivery predictability", value: "9.7%", text: "Below planned effort" },
      { label: "Engineering efficiency", value: "2.2%", text: "Rework effort" },
      { label: "Quality & reliability", value: "78.6%", text: "Defect removal efficiency (DRE)" },
      { label: "Client experience & ownership", value: "4.9/5", text: "Customer satisfaction (CSAT)" },
    ],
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
          src="/images/Saas/saas-banner.jpg"
          alt="Team reviewing charts on a tablet during a meeting"
          className="mt-hero-photo"
        />
        <div className="mt-hero-copy px-4 py-8 sm:px-6 lg:px-10">
          <div>
            <h1 className="font-bold" style={{ fontSize: "clamp(40px, 4vw, 56px)", lineHeight: 1.05 }}>
              <span style={{ color: "#1A1A1A" }}>Enterprise </span>
              <span style={{ color: "#2F6BFF" }}>SaaS</span>
            </h1>
            <span className="mt-3 block" style={{ width: 56, height: 3, background: "#2F6BFF" }} aria-hidden="true" />
            <p className="mt-4" style={{ maxWidth: 546, fontSize: 22, lineHeight: 1.55, color: "#5C677A" }}>
              We help enterprises build, modernize and scale intelligent software products with engineering excellence and continuous quality.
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
                style={{ minHeight: 56 }}
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="max-w-full object-contain"
                  style={{ width: "auto", height: "auto" }}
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

      <Evidence profiles={profiles} />

    </main>
  );
}
