const CARDS = [
  {
    title: "Regulatory scope",
    items: [
      {
        icon: "/images/casestudies/therapeutic-icon17.svg",
        label: "Class I software as a medical device in Great Britain, UKCA-marked; UK GDPR",
      },
    ],
  },
  {
    title: "Safeguards",
    items: [
      {
        icon: "/images/casestudies/therapeutic-icon18.svg",
        label: "AWS Cognito authentication, secure session and refresh token management with strict expiry, role-based access control and strict session management, API and network hardening, VAPT-verified",
      },
    ],
  },
  {
    title: "Data handling",
    items: [
      {
        icon: "/images/casestudies/therapeutic-icon19.svg",
        label: "Mental health data secured and synced under client-controlled backend; privacy policy and terms consent captured before account activation",
      },
    ],
  },
  {
    title: "Delivery standards",
    items: [
      {
        icon: "/images/casestudies/therapeutic-icon20.svg",
        label: "Program authored by an in-house cognitive psychologist with 20 years in CBT; content reviewed by multiple psychologists; crisis escalation engineered as a persistent safety-critical state",
      },
    ],
  },
];

export default function DtcbtCompliance() {
  return (
    <section
      className="bg-[url('/images/technologyWrapper.webp')] bg-cover bg-no-repeat px-5 py-10 md:px-10 md:py-12 2xl:py-20"
      aria-labelledby="dtcbt-compliance-title"
    >
      <div className="container mx-auto text-center">
        <h2
          id="dtcbt-compliance-title"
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

