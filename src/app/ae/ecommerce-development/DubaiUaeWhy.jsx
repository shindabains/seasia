const REASONS = [
  {
    title: "100% Ownership",
    highlight: "You own 100% of the code from sprint one",
    body: "No licensing holdbacks, no 'you'll need us to unlock your own modules if you leave' clause buried on page four of a contract nobody reads. Your code, your repository, your IP, full stop.",
  },
  {
    title: "Custom Engineering",
    highlight: "We write what the platform can't",
    body: "When Shopify Plus, Salla, or Adobe Commerce hits its ceiling on pricing, checkout, or catalogue complexity, we write the code that gets you past it.",
  },
  {
    title: "CMMI 5",
    highlight: "CMMI Level 5 on every build, not just the big contracts",
    body: "CMMI Level 5 is the same certification enterprise clients ask for before they'll take a meeting. We run that process on every project, regardless of size.",
  },
  {
    title: "Gulf Time Zone",
    highlight:
      "A team that works your hours, not a ticket queue in a different time zone",
    body: "Your account lead works Gulf Standard Time, Sunday through Thursday — the same as you. Sprint reviews happen live, in your working day, not asynchronously.",
  },
];

export default function DubaiUaeWhy() {
  return (
    <section
      id="why-seasia"
      className="px-5 py-[4.5rem] sm:px-8 lg:px-12 lg:py-20"
      style={{
        background:
          "radial-gradient(circle at 92% 8%, rgba(245, 214, 150, 0.32), transparent 40%), linear-gradient(180deg, #f7f2e9 0%, #f4efe6 100%)",
      }}
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-10 max-w-[720px]">
         
          <h2 className="mt-4 mb-3 text-[clamp(28px,3.5vw,44px)] font-bold leading-[1.18] text-[#1a140c]">
            Engineering depth behind the commerce experience.
          </h2>
          <p className="m-0 max-w-[640px] text-[15px] leading-[1.7] text-[#6b6560]">
            The storefront is only the visible part. What matters at scale is
            the architecture, business logic, integrations, performance, and
            maintainability underneath it.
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
                style={{ color: "#c49212" }}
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
