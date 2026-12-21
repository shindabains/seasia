import "./usa-ecommerce-sections.css";

const SERVICES = [
  {
    title: "Custom E-Commerce Platform Development",
    icon: "code",
    body: "Custom-built online stores and B2C, B2B, and D2C commerce platforms designed around how your business actually operates.",
    points: [
      "Business logic, pricing rules, and checkout flows built to your spec",
      "Full code ownership from sprint one, no vendor lock-in",
      "Built on your chosen stack: Next.js, React, Node.js, or MERN",
      "QA-tested for peak-season traffic before it goes live",
    ],
  },
  {
    title: "Enterprise & B2B E-Commerce Platforms",
    icon: "layers",
    body: "Large-scale commerce for retailers and B2B sellers: high-SKU catalogs, account-based pricing, bulk ordering, and omnichannel operations built to hold enterprise volume without performance compromise.",
    points: [
      "Account-based pricing engines and buyer-role access controls",
      "Bulk ordering, approval workflows, and quote management",
      "Bidirectional ERP, PIM, and OMS integration (NetSuite, SAP, Salesforce)",
      "Multi-entity catalog management and omnichannel inventory sync",
    ],
  },
  {
    title: "Headless & Composable\nCommerce",
    icon: "nodes",
    body: "API-first storefronts on Next.js, React, and the MERN stack, decoupled from the backend so your team can ship experiences without waiting on a platform’s release cycle.",
    points: [
      "Next.js, React, and MERN stack frontend builds",
      "Decoupled from Shopify, Magento, or custom commerce backends",
      "Sub-second LCP performance targets built into the architecture",
      "Frontend independence without rebuilding your commerce logic",
    ],
  },
  {
    title: "Dedicated E-Commerce\nDev Teams",
    icon: "people",
    body: "A dedicated engineering team that plugs into your sprint cadence, code reviews, and staging environments, so working with an external team feels like extending your own.",
    points: [
      "Plugs into your existing tools: Jira, GitHub, Slack, Figma",
      "Sprint-aligned delivery instead of a separate hand-off process",
      "Senior-only engineers, consistent team, not rotating support",
      "Scales up or down as your roadmap changes",
    ],
  },
  {
    title: "E-Commerce & Shopping\nApp Development",
    icon: "phone",
    body: "Native iOS and Android shopping apps and mobile commerce experiences built for D2C brands and retailers that need mobile to convert, not just exist.",
    points: [
      "Native iOS, Android, and React Native commerce apps",
      "QA-tested on 500+ real physical devices",
      "Push notifications, wishlist, in-app checkout, loyalty flows",
      "App + platform built under one engagement, if needed",
    ],
  },
  
];

export default function UsaEcommerceHowWeWork() {
  return (
    <section id="how-we-work" className="usa-ecommerce-build">
      <div className="usa-ecommerce-build-inner">
        <div className="usa-ecommerce-build-intro !items-center">
          <h2 className="usa-ecommerce-build-title">
            Six ways to work with an engineering-led commerce partner.
          </h2>
          <p className="usa-ecommerce-build-lead">
             Whether you need a platform built from scratch or a team that extends yours, our services are built around your outcomes, not deliverable checklists.
          </p>
        </div>

        <div className="usa-ecommerce-build-grid">
          {SERVICES.map((service) => (
            <article key={service.title} className="usa-ecommerce-build-card">
              <div className="usa-ecommerce-build-card-head">
                <span className="usa-ecommerce-build-icon" aria-hidden="true">
                  <ServiceIcon name={service.icon} />
                </span>
                <h3 className="usa-ecommerce-build-card-title">{service.title}</h3>
              </div>
              <p className="usa-ecommerce-build-card-body">{service.body}</p>
              <ul className="usa-ecommerce-build-points">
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

function ServiceIcon({ name }) {
  if (name === "code") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M9 18l-6-6 6-6M15 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (name === "layers") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 3l9 5-9 5-9-5 9-5z" strokeLinejoin="round" />
        <path d="M3 13l9 5 9-5M3 17l9 5 9-5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (name === "nodes") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    );
  }
  if (name === "people") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="9" cy="8" r="3" />
        <path d="M3.5 19c.6-3 2.8-4.8 5.5-4.8S16.4 16 17 19" strokeLinecap="round" />
        <circle cx="17" cy="8.5" r="2.2" />
        <path d="M16.2 14.4c1.9.3 3.5 1.6 4.3 4.6" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === "phone") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="7" y="2.5" width="10" height="19" rx="2.2" />
        <path d="M10.5 18.5h3" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === "globe") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18" />
        <path d="M12 3c2.6 2.4 4 5.5 4 9s-1.4 6.6-4 9c-2.6-2.4-4-5.5-4-9s1.4-6.6 4-9z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <ellipse cx="12" cy="6" rx="8" ry="3" />
      <path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6" />
      <path d="M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
    </svg>
  );
}

function GoldCheck() {
  return (
    <svg className="usa-ecommerce-gold-check" viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="10" fill="#6E97F2" />
      <path d="M5.8 10.3l2.6 2.5 5.8-6" fill="none" stroke="#141b27" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
