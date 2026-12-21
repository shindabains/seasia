import "./dubai-uae-sections.css";

const SERVICES = [
  {
    title: "Custom E-Commerce Development",
    icon: "code",
    body: "A store built around how you actually sell, not how a theme's settings panel assumes you do. B2B, B2C, or D2C, whatever the pricing and checkout logic looks like, we build it in code, not workarounds.",
    points: [
      "Business logic, pricing rules, and checkout flows built to your spec",
      "Full code ownership from sprint one, no vendor lock-in",
      "Built on your chosen stack: Next.js, React, Node.js, or MERN",
      "QA-tested for peak-season load: Ramadan, EOSS, and National Day sales included",
    ],
  },
  {
    title: "Enterprise & B2B E-Commerce Platforms",
    icon: "layers",
    body: "For UAE retailers and B2B sellers running real volume: account-based pricing, bulk ordering, and inventory that holds up whether you're moving product through Dubai, Abu Dhabi, or a bonded warehouse in Jebel Ali.",
    points: [
      "Account-based pricing engines and buyer-role access controls",
      "Bulk ordering, approval workflows, and quote management",
      "Bidirectional ERP, PIM, and OMS integration (SAP, Oracle NetSuite, Zoho, Salesforce)",
      "Multi-entity catalogue management, AED/USD multi-currency, and omnichannel inventory sync",
    ],
  },
  {
    title: "Headless & Composable Commerce",
    icon: "nodes",
    body: "A storefront that isn't hostage to Shopify's or Magento's release calendar. Built on Next.js, React, and the MERN stack, with Arabic and English treated as core architecture from day one.",
    points: [
      "Next.js, React, and MERN stack frontend builds",
      "Decoupled from Shopify, Magento, or custom commerce backends",
      "Sub-second LCP performance targets, tested against UAE mobile networks",
      "Bilingual Arabic/English front-end architecture with full RTL support from day one",
    ],
  },
  {
    title: "Dedicated E-Commerce Dev Teams",
    icon: "people",
    body: "A team that drops into your sprint board, not one you have to onboard from scratch. Same engineers, same standup, whether you need them for six weeks or eighteen months.",
    points: [
      "Plugs into your existing tools: Jira, GitHub, Slack, Figma",
      "Sprint-aligned delivery instead of a separate hand-off process",
      "Senior-only engineers, consistent team, not rotating support",
      "Scales up or down as your roadmap changes",
    ],
  },
  {
    title: "E-Commerce & Shopping App Development",
    icon: "phone",
    body: "Native iOS and Android apps built for how people actually buy on their phones in the UAE - fast checkout, Arabic and English, and push notifications that don't get muted in the first week.",
    points: [
      "Native iOS, Android, and React Native commerce apps",
      "QA-tested on 500+ real physical devices",
      "Push notifications, wishlist, in-app checkout, loyalty flows",
      "Arabic and English app experiences, RTL-ready from the first build",
    ],
  },
  {
    title: "Marketplace Seller Enablement",
    icon: "globe",
    body: "You're already selling on Noon and Amazon.ae. Good, keep doing that! We build the storefront that runs alongside them, so you're not renting your entire customer list from a marketplace that could change its fee structure tomorrow.",
    points: [
      "Catalogue, pricing, and stock sync across your own site and major UAE marketplaces",
      "Own the customer data marketplaces don't give you",
      "Built to plug into Aramex, Fetchr, and other regional fulfilment providers",
      "Launch your own storefront without pulling focus from marketplace listings",
    ],
  },
];

export default function DubaiUaeHowWeWork() {
  return (
    <section id="how-we-work" className="dubai-uae-build">
      <div className="dubai-uae-build-inner">
        <div className="dubai-uae-build-intro">
          <h2 className="dubai-uae-build-title">
            How we work with UAE
            <br />
            e-commerce businesses.
          </h2>
          <p className="dubai-uae-build-lead">
            Whether you need a platform built from scratch or a team that
            extends yours, our services are built around your outcomes, not a
            deliverables checklist.
          </p>
        </div>

        <div className="dubai-uae-build-grid">
          {SERVICES.map((service) => (
            <article key={service.title} className="dubai-uae-build-card">
              <div className="dubai-uae-build-card-head">
                <span className="dubai-uae-build-icon" aria-hidden="true">
                  <ServiceIcon name={service.icon} />
                </span>
                <h3 className="dubai-uae-build-card-title">{service.title}</h3>
              </div>
              <p className="dubai-uae-build-card-body">{service.body}</p>
              <ul className="dubai-uae-build-points">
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
    <svg className="dubai-uae-gold-check" viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="10" fill="#E8B44A" />
      <path d="M5.8 10.3l2.6 2.5 5.8-6" fill="none" stroke="#141b27" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

