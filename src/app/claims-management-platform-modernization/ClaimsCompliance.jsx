const CARDS = [
  {
    title: "Regulatory scope",
    items: [
      {
        icon: "/images/casestudies/claim-icon15.svg",
        label: "PIPEDA · Canada Revenue Agency · Alberta Revenue Agency · province-specific regulatory policies · HIPAA-aligned controls",
      },
    ],
  },
  {
    title: "Safeguards",
    items: [
      {
        icon: "/images/casestudies/claim-icon16.svg",
        label: "JWT authentication, credential-based access control for payer workflows, secure payer data segregation, audit-ready logging of payer actions and decisions, encryption of data",
      },
    ],
  },
  {
    title: "Data handling",
    items: [
      {
        icon: "/images/casestudies/claim-icon17.svg",
        label: "Secure data handling with enterprise-grade controls; role-based access, audit logging and data traceability for regulatory reporting",
      },
    ],
  },
  {
    title: "Delivery standards",
    items: [
      { icon: "/images/casestudies/claim-icon18.svg", label: "ISO 27001" },
      { icon: "/images/casestudies/claim-icon19.svg", label: "CMMI Level 5" },
    ],
  },
];

export default function ClaimsCompliance() {
  return (
    <section
      className="bg-[url('/images/technologyWrapper.webp')] bg-cover bg-no-repeat px-5 py-10 md:px-10 md:py-12 2xl:py-20"
      aria-labelledby="cmpm-compliance-title"
    >
      <div className="container mx-auto text-center">
        <h2
          id="cmpm-compliance-title"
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

