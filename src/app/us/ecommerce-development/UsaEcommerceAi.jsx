import "./usa-ecommerce-sections.css";

const AI_FEATURES = [
  "Product Recommendations",
  "Personalisation Engines",
  "Conversational Commerce",
  "Demand Forecasting",
  "AI-Powered Search",
  "Dynamic Pricing",
  "Customer Segmentation",
  "Visual Search",
  "Support Automation",
  
];

export default function UsaEcommerceAi() {
  return (
    <section id="ai-commerce" className="usa-ecommerce-ai">
      <div className="usa-ecommerce-ai-inner !items-center">
        <div className="usa-ecommerce-ai-copy">
          <span className="usa-ecommerce-ai-badge bg-white" style={{color:"#2563EB"}}>AI-Powered E-Commerce Development</span>
          <h2 className="usa-ecommerce-ai-title">
              Commerce that gets smarter with every transaction.
          </h2>
          <p className="usa-ecommerce-ai-body">
            AI-generated code is changing how e-commerce platforms are built. AI-driven features are changing what customers expect from them. We engineer both.
          </p>
          <p className="usa-ecommerce-ai-body">
            We integrate AI capabilities into custom e-commerce builds from the architecture phase. From personalization engines and conversational commerce to demand forecasting and AI-powered search, our AI engineering team treats intelligence as a core system, not a feature bolt-on.
          </p>
          <a href="#consultation-form" className="usa-ecommerce-cta-primary">
            Talk to Our AI Commerce Team
          </a>
        </div>

        <div className="usa-ecommerce-ai-aside">
          
          <ul className="usa-ecommerce-ai-chips">
            {AI_FEATURES.map((feature) => (
              <li key={feature}>
                <span className="usa-ecommerce-ai-dot" aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
