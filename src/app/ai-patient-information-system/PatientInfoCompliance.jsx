const CARDS = [
  {
    title: "Regulatory scope",
    items: [
      { icon: "/images/casestudies/ai-patient-icon15.svg", label: "HIPAA Privacy and Security Rules" },
    ],
  },
  {
    title: "Safeguards",
    items: [
      { icon: "/images/casestudies/ai-patient-icon16.svg", label: "Encryption at rest and in transit, role-based access control, multi-factor authentication, immutable audit logs" },
    ],
  },
  {
    title: "Data handling",
    items: [
      { icon: "/images/casestudies/ai-patient-icon17.svg", label: "PHI minimization in model prompts; de-identified data in development and test" },
    ],
  },
  {
    title: "AI governance",
    items: [
      { icon: "/images/casestudies/ai-patient-icon18.svg", label: "Human review of AI output, grounded retrieval, NIST AI RMF-aligned controls" },
    ],
  },
];

export default function PatientInfoCompliance() {
  return (
    <section
      className="bg-[url('/images/technologyWrapper.webp')] bg-cover bg-no-repeat px-5 py-10 md:px-10 md:py-12 2xl:py-20"
      aria-labelledby="apis-compliance-title"
    >
      <div className="container mx-auto text-center">
        <h2
          id="apis-compliance-title"
          className="mb-6 text-3xl font-bold text-black sm:text-4xl"
        >
          Compliance &amp; Security
        </h2>
        {/* <p className="mx-auto mb-10 max-w-3xl text-base text-[#4b5563] md:text-lg">
          The platform was structured with a scalable, secure, and
          integration-ready technology stack suitable for fintech, retail, and
          payment workflows.
        </p> */}

        <div className="grid grid-cols-1 gap-4 text-left sm:grid-cols-2 xl:grid-cols-4">
          {CARDS.map((card) => (
            <article
              key={card.title}
              className="rounded-2xl bg-white px-5 py-6 shadow-[0_10px_30px_rgba(15,23,42,0.06)]"
            >
              <h3 className="mb-4 text-[28px]! leading-[34px]! font-bold text-black">{card.title}</h3>
              <ul className="flex flex-col gap-3">
                {card.items.map((item) => (
                  <li key={item.label} className="flex items-start gap-2.5">
                    <img
                      src={item.icon}
                      alt=""
                      width={32}
                      height={32}
                      className="shrink-0"
                    />
                    <span className="pt-1 text-sm leading-snug text-[#1f2937]">
                      {item.label}
                    </span>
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

