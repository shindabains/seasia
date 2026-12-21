const CARDS = [
  {
    title: "Regulatory scope",
    items: [
      { icon: "/images/casestudies/apms-icon4.svg", label: "HIPAA Privacy, Security and Breach Notification Rules" },
      { icon: "/images/casestudies/apms-icon5.svg", label: "PCI-DSS scope handled through tokenized payments" },
    ],
  },
  {
    title: "Safeguards",
    items: [
      { icon: "/images/casestudies/apms-icon6.svg", label: "Granular role-based access control" },
      { icon: "/images/casestudies/apms-icon7.svg", label: "Audit logging on PHI access and modification" },
      { icon: "/images/casestudies/apms-icon8.svg", label: "Encryption at rest and in transit" },
    ],
  },
  {
    title: "Data handling",
    items: [
      { icon: "/images/casestudies/apms-icon9.svg", label: "BAA-covered delivery" },
      { icon: "/images/casestudies/apms-icon10.svg", label: "De-identified data in development and test environments" },
    ],
  },
  {
    title: "Delivery standards",
    items: [
      { icon: "/images/casestudies/apms-icon11.svg", label: "ISO 27001" },
      { icon: "/images/casestudies/apms-icon12.svg", label: "CMMI Level 5" },
    ],
  },
];

export default function AestheticCompliance() {
  return (
    <section
      className="bg-[url('/images/technologyWrapper.webp')] bg-cover bg-no-repeat px-5 py-10 md:px-10 md:py-12 2xl:py-20"
      aria-labelledby="apms-compliance-title"
    >
      <div className="container mx-auto text-center">
        <h2
          id="apms-compliance-title"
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

