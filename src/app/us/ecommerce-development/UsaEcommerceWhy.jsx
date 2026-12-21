const REASONS = [
  {
    title: "100% Ownership",
    highlight: "You own 100% of the code from sprint one",
    body: "No licensing holdbacks. No component ownership clauses. No “we need to unpick our modules if you leave.” Your source code, your architecture, and your IP — governed by California law from our US entity. Your contracts are yours from the first line of code.",
  },
  {
    title: "Custom Code",
    highlight: "We write what the platform can’t",
    body: "When Shopify Plus, Adobe Commerce, or BigCommerce limits your pricing, checkout, or catalog, we write custom code to overcome it. Not fragile workarounds, but real engineering that removes the constraint permanently.",
  },
  {
    title: "CMMI 5",
    highlight: "CMMI Level 5 process on every build, not just contracts ",
    body: "The same delivery process that governs our largest enterprise engagements runs on every project we take on, regardless of size. Sprint cadence, QA gates, deployment pipelines, and escalation paths are documented from kickoff. Not improvised as the build progresses.",
  },
  {
    title: "US Presence",
    highlight:
      "US entity. US business hours. US-law contracts.",
    body: "Our Emeryville, CA office provides legal, operational, and contractual US presence. Your account lead works US hours. Sprint reviews occur in your time zone. Escalation connects to a named individual with a direct number. We engineer out communication delays.",
  },
];

export default function UsaEcommerceWhy() {
  return (
    <section
      id="why-seasia"
      className="px-5 py-[4.5rem] sm:px-8 lg:px-12 lg:py-20"
      style={{
        background:
          "#E4ECFB",
      }}
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-10 max-w-[1100px]">
        
          <h2 className="mt-4 mb-3 text-[clamp(28px,3.5vw,44px)] font-bold leading-[1.18] text-[#1a140c]">
            An engineering company that happens to build e-commerce.
          </h2>
          <p className="m-0 max-w-[640px] text-[15px] leading-[1.7] text-[#6b6560]">
          The difference between a platform built to hold up under your business and a platform built to look good in the demo.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[1.15rem] sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((reason) => (
            <article
              key={reason.title}
              className="rounded-[1.15rem] bg-white px-[1.35rem] pb-[1.65rem] pt-[1.55rem] shadow-[0_10px_28px_rgba(40,30,16,0.06)]"
            >
              <h4
                className="m-0 mb-3 text-lg font-bold leading-snug"
                style={{ color: "#1F53C4" }}
              >
                {reason.title}
              </h4>
              <p
                className="m-0 mb-3 text-base font-bold leading-snug"
                style={{ color: "#1a140c" }}
              >
                {reason.highlight}
              </p>
              <p
                className="m-0 text-sm leading-relaxed"
                style={{ color: "#6b6560" }}
              >
                {reason.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
