const CARDS = [
  {
    title: "Regulatory scope",
    items: [
      {
        icon: "/images/casestudies/medical-device-icon18.svg",
        label: "FDA-regulated medical device software context; controlled-substance dispensing requirements",
      },
    ],
  },
  {
    title: "Assurance activities",
    items: [
      {
        icon: "/images/casestudies/medical-device-icon19.svg",
        label: "Functional, non-functional, integration, UI, API and database verification; defect-to-requirement traceability",
      },
    ],
  },
  {
    title: "Data handling",
    items: [
      {
        icon: "/images/casestudies/medical-device-icon20.svg",
        label: "De-identified or synthetic test data throughout",
      },
    ],
  },
  {
    title: "Delivery standards",
    items: [
      {
        icon: "/images/casestudies/medical-device-icon21.svg",
        label: "ISO 27001",
      },
      {
        icon: "/images/casestudies/medical-device-icon22.svg",
        label: "CMMI Level 5",
      },
    ],
  },
];

export default function MdstCompliance() {
  return (
    <section
      className="bg-[url('/images/technologyWrapper.webp')] bg-cover bg-no-repeat px-5 py-10 md:px-10 md:py-12 2xl:py-20"
      aria-labelledby="mdst-compliance-title"
    >
      <div className="container mx-auto text-center">
        <h2
          id="mdst-compliance-title"
          className="mb-10 text-3xl font-bold text-black sm:text-4xl"
        >
          Compliance &amp; Security
        </h2>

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

