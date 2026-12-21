import Image from "next/image";
import "./usa-ecommerce-sections.css";

const CARDS = [
  {
    quote: `The platform can’t handle how we actually sell`,
    body: "Shopify, Magento, and BigCommerce are built for the average store. Once your pricing logic, catalog structure, or checkout workflow stops being average, the platform enforces its own constraints. You spend development cycles working around them instead of building toward your roadmap. Custom engineering removes the ceiling.0",
    icon: "/images/usa-ecom/usa-icon1.svg",
  },
  {
    quote: `Our integrations almost work, costing us quarterly.`,
    body: "When ERP, CRM, PIM, OMS, and payment data don’t move cleanly between systems, the gap fills with manual reconciliation, duplicate records, and errors that compound at scale. A properly engineered integration layer solves this once. Not with a workaround that needs maintenance every six months.",
    icon: "/images/usa-ecom/usa-icon2.svg",
  },
  {
    quote: `We need an engineering partner, not a subcontractor.`,
    body: "Client deadlines don’t flex because your dev bench isn’t deep enough. Digital agencies and software companies bring us the e-commerce builds that need engineering depth they don’t have in-house. We work white-label, stay invisible, and ship on your timeline, not ours.",
    icon: "/images/usa-ecom/usa-icon3.svg",
  },
];

export default function UsaEcommerceChallenge() {
  return (
    <section className="usa-ecommerce-challenge">
      <div className="usa-ecommerce-challenge-inner">

        <div className="usa-ecommerce-challenge-intro">
          <h2 className="usa-ecommerce-challenge-title">
            Off-the-shelf platforms
            <br />
            run out. Yours doesn’t.
          </h2>
          <p className="usa-ecommerce-challenge-lead">
          Three points where commercial platforms stop solving your problem, and where custom engineering picks it up.
          </p>
        </div>

        <div className="usa-ecommerce-challenge-grid">
          {CARDS.map((card) => (
            <article key={card.quote} className="usa-ecommerce-challenge-card">
              <Image
                src={card.icon}
                alt=""
                width={48}
                height={48}
                className="usa-ecommerce-quote-mark"
                aria-hidden="true"
              />
              <h3 className="usa-ecommerce-challenge-quote">{card.quote}</h3>
              <p className="usa-ecommerce-challenge-body">{card.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
