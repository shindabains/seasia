import Image from "next/image";
import "./dubai-uae-sections.css";

const CARDS = [
  {
    quote: `The platform can't handle how we actually sell`,
    body: "Shopify, Salla, Zid, and Magento quickly launch stores, which suits many UAE sellers-until issues arise. Problems appear with pricing flexibility, VAT and instalment handling at checkout, and catalogue limits. Then, you're not customizing but negotiating with the platform. Custom engineering solves this.",
    icon: "/images/dubai/dubai-icon1.svg",
  },
  {
    quote: `Noon has one number for your stock. Your website has another`,
    body: "Selling on Noon, Amazon.ae, Instagram, and your site causes stock and price mismatches quickly. Multiple spreadsheets get updated manually, leading to errors and refunds for out-of-stock items. ERP, POS, and marketplace APIs can sync, but most platforms lack this, so businesses build manual fixes weekly. We build it once, properly, ending the weekly hassle.",
    icon: "/images/dubai/dubai-icon2.svg",
  },
  {
    quote: `You need an engineering bench, not a freelancer.`,
    body: "Dubai has many freelance developers and small dev shops, but few stay responsive six months after payment. UAE agencies bring us projects needing real engineering depth, not silent WhatsApp contacts. We work white-label, stay invisible to clients, and deliver on your schedule.",
    icon: "/images/dubai/dubai-icon3.svg",
  },
];

export default function DubaiUaeChallenge() {
  return (
    <section id="challenge" className="dubai-uae-challenge">
      <div className="dubai-uae-challenge-inner">

        <div className="dubai-uae-challenge-intro">
          <h2 className="dubai-uae-challenge-title">
            Off-the-shelf platforms run
            <br />
            out of runway. Yours won&apos;t.
          </h2>
          <p className="dubai-uae-challenge-lead">
            Three points where commercial platforms stop solving your
            problem, and where custom engineering picks it up.
          </p>
        </div>

        <div className="dubai-uae-challenge-grid">
          {CARDS.map((card) => (
            <article key={card.quote} className="dubai-uae-challenge-card">
              <Image
                src={card.icon}
                alt=""
                width={48}
                height={48}
                className="dubai-uae-quote-mark"
                aria-hidden="true"
              />
              <h3 className="dubai-uae-challenge-quote">{card.quote}</h3>
              <p className="dubai-uae-challenge-body">{card.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
