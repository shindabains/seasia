import "./dubai-uae-sections.css";

const AI_FEATURES = [
  "Product Recommendations",
  "Conversational Commerce",
  "AI-Powered Search",
  "Customer Segmentation",
  "Support Automation",
  "Personalisation Engines",
  "Demand Forecasting",
  "Dynamic Pricing",
  "Visual Search",
];

export default function DubaiUaeAi() {
  return (
    <section id="ai-commerce" className="dubai-uae-ai">
      <div className="dubai-uae-ai-inner">
        <div className="dubai-uae-ai-copy">
          <h2 className="dubai-uae-ai-title">
            AI-Powered E-Commerce
            <br />
            Development
          </h2>
          <p className="dubai-uae-ai-body">
            AI is changing how e-commerce platforms get built and what UAE
            shoppers expect from them once they&apos;re live. We treat both as
            engineering problems, not features bolted on after launch.
          </p>
          <a href="#consultation-form" className="dubai-uae-cta-primary">
            Talk to Our AI Commerce Team
          </a>
        </div>

        <div className="dubai-uae-ai-aside">
          <p className="dubai-uae-ai-lead">
            We integrate AI into custom builds from the architecture phase,
            included from day one, not added later.
          </p>
          <ul className="dubai-uae-ai-chips">
            {AI_FEATURES.map((feature) => (
              <li key={feature}>
                <span className="dubai-uae-ai-dot" aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
