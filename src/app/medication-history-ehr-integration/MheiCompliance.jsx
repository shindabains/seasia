const CARDS = [
  {
    title: "Regulatory scope",
    items: [
      {
        icon: "/images/casestudies/medication-icon14.svg",
        label: "HIPAA – medication history is protected health information, exchanged for treatment purposes",
      },
    ],
  },
  {
    title: "Assurance activities",
    items: [
      {
        icon: "/images/casestudies/medication-icon15.svg",
        label: "Functional, integration, UI, API and performance verification; regression automation embedded in CI/CD",
      },
    ],
  },
  {
    title: "Data handling",
    items: [
      {
        icon: "/images/casestudies/medication-icon16.svg",
        label: "De-identified or synthetic medication data in all test environments",
      },
    ],
  },
  {
    title: "Delivery standards",
    items: [
      {
        icon: "/images/casestudies/medication-icon17.svg",
        label: "ISO 27001",
      },
      {
        icon: "/images/casestudies/medication-icon18.svg",
        label: "CMMI Level 5",
      },
    ],
  },
];

export default function MheiCompliance() {
  return (
    <section
      className="bg-[url('/images/technologyWrapper.webp')] bg-cover bg-no-repeat px-5 py-10 md:px-10 md:py-12 2xl:py-20"
      aria-labelledby="mhei-compliance-title"
    >
      <div className="container mx-auto text-center">
        <h2
          id="mhei-compliance-title"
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

