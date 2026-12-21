import Link from "next/link";
import ProvedChips from "../../components/ProvedChips";
import * as Icons from "../../components/icons";
import * as style from "../../components/primitives/common";

const highlights = [
  "Australian Market Expertise",
  "Global Engineering Excellence",
  "AI-Enabled Innovation",
  "End-to-End Technology Delivery",
];

const partnerCards = [
  {
    name: "Supportsoft Technologies",
    title: "Local Expertise. Business-First Approach.",
    summary: "Australian market and business understanding with a client-centric mindset.",
    points: [
      { label: "Technology consulting and strategic guidance", icon: "/images/icons/analytics.svg" },
      { label: "Client engagement and relationship management", icon: "/images/icons/persona.svg" },
      { label: "Digital product development", icon: "/images/icons/modular-design.svg" },
      { label: "Local communication and support", icon: "/images/icons/conversation.svg" },
    ],
  },
  {
    name: "Seasia Infotech",
    title: "Engineering Depth. Global Delivery Excellence.",
    summary: "Enterprise software and product engineering for a scalable future.",
    points: [
      { label: "AI, data, and intelligent automation", icon: "/images/icons/ai-agent.svg" },
      { label: "Cloud engineering and digital modernization", icon: "/images/icons/backend-architecture.svg" },
      { label: "Quality engineering and security", icon: "/images/icons/secure-deployment.svg" },
      { label: "Scalable technology delivery", icon: "/images/icons/performance-tracking.svg" },
    ],
  },
];

const capabilities = [
  { title: "Custom Software & Product Engineering", icon: "/images/salesforce/salesforce-icon1.svg" },
  { title: "Web & Mobile App Development", icon: "/images/salesforce/salesforce-icon2.svg" },
  { title: "AI, Data & Intelligent Automation", icon: "/images/salesforce/salesforce-icon3.svg" },
  { title: "Cloud & DevOps Engineering", icon: "/images/salesforce/salesforce-icon4.svg" },
  { title: "Digital Transformation & Modernization", icon: "/images/salesforce/salesforce-icon5.svg" },
  { title: "UI/UX & Digital Experience Design", icon: "/images/salesforce/salesforce-icon6.svg" },
  { title: "Quality Engineering & Cybersecurity", icon: "/images/salesforce/salesforce-icon7.svg" },
  { title: "Technology Consulting & System Integration", icon: "/images/salesforce/salesforce-icon8.svg" },
];

const advantages = [
  {
    title: "Local Accessibility",
    description: "Direct engagement backed by an understanding of Australian business needs.",
  },
  {
    title: "Accelerated Time to Market",
    description: "Coordinated delivery and agile engineering practices.",
  },
  {
    title: "Multidisciplinary Expertise",
    description: "Access to a diverse technology talent pool.",
  },
  {
    title: "Cost-Efficient Scalability",
    description: "Flexible delivery aligned with evolving business priorities.",
  },
  {
    title: "Engineering Excellence",
    description: "Quality, security, and reliability embedded into every solution.",
  },
  {
    title: "Long-Term Value",
    description: "Continuous innovation and technology enablement.",
  },
];

const deliverySteps = [
  {
    title: "Discover & Align",
    description: "Understand business objectives, challenges, and success criteria.",
    icon: "/images/icons/persona.svg",
  },
  {
    title: "Design & Architect",
    description: "Define the solution architecture, technology stack, and delivery roadmap.",
    icon: "/images/icons/backend-architecture.svg",
  },
  {
    title: "Engineer & Validate",
    description: "Develop, integrate, and test with precision and agility.",
    icon: "/images/icons/modular-design.svg",
  },
  {
    title: "Deploy & Enable",
    description: "Ensure seamless deployment and operational readiness.",
    icon: "/images/icons/secure-deployment.svg",
  },
  {
    title: "Optimize & Scale",
    description: "Continuously enhance performance, capabilities, and business value.",
    icon: "/images/icons/analytics.svg",
  },
];

export const metadata = {
  title: "Supportsoft Technologies Partnership | Seasia",
  description:
    "Seasia Infotech and Supportsoft Technologies combine Australian market expertise with global engineering capabilities to build, modernize, and scale intelligent digital solutions.",
  alternates: {
    canonical: "https://www.seasiainfotech.com/partners/supportsoft-technologies",
  },
  openGraph: {
    title: "Supportsoft Technologies Partnership | Seasia",
    description:
      "Seasia Infotech and Supportsoft Technologies combine Australian market expertise with global engineering capabilities to build, modernize, and scale intelligent digital solutions.",
    url: "https://www.seasiainfotech.com/partners/supportsoft-technologies",
    siteName: "Seasia Infotech",
    type: "website",
  },
};

function SupportsoftMark() {
  return (
    <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
      <rect width="44" height="44" rx="10" fill="#2F6BFF" />
      <path
        d="M29.2 16.2c-.7-2.6-3.2-4.4-6.6-4.4-4.1 0-7 2.3-7 5.6 0 2.4 1.6 3.9 5.2 4.8l2.2.5c2.2.5 3.2 1.1 3.2 2.3 0 1.4-1.5 2.3-3.7 2.3-2.4 0-4.2-.8-5.2-2.2l-2.3 1.8c1.5 2.1 4.2 3.3 7.6 3.3 4.4 0 7.4-2.4 7.4-5.8 0-2.6-1.7-4.1-5.4-5l-2.1-.5c-2-.5-2.9-1.1-2.9-2.1 0-1.2 1.3-2 3.3-2 2 0 3.6.7 4.4 1.8l2.1-1.4c-.2-.2-.4-.4-.6-.6Z"
        fill="white"
      />
    </svg>
  );
}

export default function SupportsoftPartnershipPage() {
  return (
    <main>
      <section className="ss-banner relative overflow-hidden bg-white lg:min-h-[calc(100vh-88px)]">
        <style>{`
          @media (min-width: 64rem) {
            .ss-banner {
              background-image: url('/images/support-soft/support-soft-banner-new.jpg');
              background-repeat: no-repeat;
              background-position: right center;
              background-size: cover;
            }
            .ss-banner-copy { width: 54%; }
            .ss-highlights {
              grid-template-columns: max-content max-content;
              column-gap: 16px;
              row-gap: 6px;
            }
          }
        `}</style>
        <div className="relative z-10 flex flex-col lg:min-h-[calc(100vh-88px)] lg:justify-center">
          <div className="ss-banner-copy w-full px-6 py-12 sm:px-10 lg:py-16 lg:pl-16 lg:pr-10 xl:pl-20">
            <p className="hidden text-sm font-medium uppercase tracking-wide text-primary sm:block">
              Strategic Technology Partnership
            </p>
            <h1 className="mt-5 max-w-[760px] !text-[34px] !leading-[1.12] sm:!text-[44px] lg:!text-[48px]">
              Local Expertise. Global
              <br />
              Engineering. <span className="whitespace-nowrap text-primary">Greater Impact.</span>
            </h1>
            <p className="mt-5 max-w-[640px] text-[16px] leading-relaxed text-[#3A3A3A] sm:text-[18px]">
              Seasia Infotech and Supportsoft Technologies combine Australian market expertise with global engineering capabilities to help businesses build, modernize, and scale intelligent digital solutions.
            </p>
            <ul className="ss-highlights mt-6 grid list-none grid-cols-1 gap-x-4 gap-y-1.5 sm:grid-cols-2">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-3 text-[15px] font-medium text-[#141414] sm:text-[16px]">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap">
              <Link href="/contact" className="btn btn-primary">
                Let&apos;s Build Together
                <Icons.BtnArrow />
              </Link>
              <span className="hidden w-fit sm:block">
                <Link href="/contact" className="btn bg-white btn-outline">
                  Explore Our Capabilities
                  <span className="text-primary">
                    <Icons.BtnArrow />
                  </span>
                </Link>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 lg:px-8 lg:py-20">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2 lg:gap-16 xl:gap-24">
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-[0.06em] text-primary">
                Strategic Technology Partnership
              </p>
              <h2 className="mt-3 text-[#141414]">
                Two Technology Partners.
                One Shared Vision.
              </h2>
            </div>
            <p className="max-w-xl text-[15px] leading-relaxed text-[#5A5A5A] lg:pt-9 lg:text-[16px]">
              The partnership between Seasia Infotech and Supportsoft Technologies bridges local business understanding with global technology expertise. Together, we help organizations navigate complex technology challenges, accelerate digital transformation, and deliver scalable solutions with greater efficiency, agility, and engineering precision.
            </p>
          </div>
          <div className="relative mt-10 lg:mt-14">
            <img
              src="/images/support-soft/supportsoft-img2.jpg"
              alt="Seasia and Supportsoft teams in a technology planning meeting"
              className="h-auto w-full rounded-2xl object-cover lg:rounded-3xl"
            />
            <span
              className="absolute rounded-sm px-1.5 py-1 text-[10px] font-medium leading-none text-white sm:px-2 sm:text-[13px]"
              style={{ right: "13%", bottom: "34%", backgroundColor: "#1FAF4B" }}
            >
              Nitesh Attri
            </span>
          </div>
        </div>
      </section>

      <section className="bg-[url('/images/feature-bg.webp')] bg-cover px-4 py-16 lg:px-8 lg:py-24">
        <div className="container mx-auto">
          <h2 className="text-center">Distinct Strengths. Shared Commitment.</h2>
          <p className="mx-auto mt-3 max-w-3xl text-center text-[#5F5F5F]">
            Two trusted technology partners bringing complementary capabilities to every engagement.
          </p>
          <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-14 lg:grid-cols-2">
            {partnerCards.map((partner) => (
              <article
                key={partner.name}
                className="rounded-2xl bg-white px-6 py-7 sm:px-8 sm:py-8"
                style={{ boxShadow: "0 10px 40px rgba(51, 123, 255, 0.08)" }}
              >
                <div className="flex items-center gap-3">
                  {partner.name === "Seasia Infotech" ? (
                    <img src="/logo.svg" alt="Seasia Infotech" className="h-10 w-auto" />
                  ) : (
                    <>
                      <SupportsoftMark />
                      <p className="text-[13px] font-bold uppercase leading-tight tracking-wide text-[#1E4ED8]">
                        Supportsoft
                        <br />
                        Technologies
                      </p>
                    </>
                  )}
                </div>
                <h3 className="mt-5 !text-[20px] !font-[700] !leading-snug text-[#141414] xl:!text-[22px]">{partner.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#5A5A5A]">{partner.summary}</p>
                <ul className="mt-5 list-none space-y-3">
                  {partner.points.map((point) => (
                    <li key={point.label} className="flex items-center gap-3 text-[15px] text-[#3A3A3A]">
                      <img src={point.icon} alt="" width={22} height={22} className="h-[22px] w-[22px] shrink-0" />
                      {point.label}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="capabilities" className="scroll-mt-24 bg-[#1B1B1B] px-4 py-16 lg:py-20">
        <div className="container mx-auto">
          <h2 className="text-center text-white">Engineering Solutions for an Evolving Digital World</h2>
          <p className="mx-auto mt-4 max-w-3xl text-center text-white">
            End-to-end technology capabilities to address today&apos;s business challenges and tomorrow&apos;s opportunities.
          </p>
          <style>{`
            .ss-capabilities > article { border-bottom: 1px solid #434343; }
            .ss-capabilities > article:last-child { border-bottom: 0; }
            @media (min-width: 640px) {
              .ss-capabilities > article:nth-last-child(-n + 2) { border-bottom: 0; }
            }
            @media (min-width: 1024px) {
              .ss-capabilities > article:nth-last-child(-n + 2) { border-bottom: 1px solid #434343; }
              .ss-capabilities > article:nth-last-child(-n + 4) { border-bottom: 0; }
            }
          `}</style>
          <div className="ss-capabilities mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((item) => (
              <article key={item.title} className="border-[#434343] px-6 py-8 sm:border-r sm:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(4n)]:border-r-0">
                <img src={item.icon} alt="" width={52} height={52} className="mb-4 h-[52px] w-[52px] brightness-0 invert" />
                <h3 className="!m-0 !text-[18px] !font-[700] !leading-snug text-white xl:!text-[20px]">{item.title}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ss-advantages bg-white py-16 lg:py-24">
        <style>{`
          .ss-advantages .counter-item::before { color: #fff; }
          .ss-advantages .counter-wrap > li { border-color: #e6e6e6; }
        `}</style>
        <div className="container mx-auto px-4 xl:px-8">
          <div className={`${style.grid.base} items-start`}>
            <div className={`${style.grid.span(5)} self-stretch`}>
              <div className="sticky top-[200px] max-w-[80%]">
                <h2 className="text-[#141414]">Better Together. Built for Business Impact.</h2>
              </div>
            </div>
            <div className={style.grid.span(7)}>
              <ProvedChips data={advantages} />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[url('/images/feature-bg.webp')] bg-cover px-4 py-16 lg:px-8 lg:py-20">
        <style>{`
          .ss-vision > article { border-bottom: 1px solid #e6e6e6; }
          .ss-vision > article:last-child { border-bottom: 0; }
          @media (min-width: 768px) {
            .ss-vision > article {
              border-right: 1px solid #e6e6e6;
              border-bottom: 1px solid #e6e6e6;
            }
            .ss-vision > article:nth-child(2n) { border-right: 0; }
            .ss-vision > article:nth-last-child(-n + 2) { border-bottom: 0; }
          }
          @media (min-width: 1024px) {
            .ss-vision > article:nth-child(2n) { border-right: 1px solid #e6e6e6; }
            .ss-vision > article:nth-child(3n) { border-right: 0; }
            .ss-vision > article:nth-last-child(-n + 2) { border-bottom: 1px solid #e6e6e6; }
            .ss-vision[data-count="5"] > article:nth-last-child(-n + 2) { border-bottom: 0; }
            .ss-vision > article:last-child { border-right: 0; }
          }
        `}</style>
        <div className="container mx-auto bg-white px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
          <h2 className="text-center">From Vision to Value</h2>
          <p className="mx-auto mt-4 max-w-3xl text-center text-[#5F5F5F]">
            A unified delivery approach built around transparency, accountability, and measurable outcomes.
          </p>
          <div className="ss-vision mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3" data-count={deliverySteps.length}>
            {deliverySteps.map((step) => (
              <article key={step.title} className="px-5 py-8 sm:px-6">
                <img src={step.icon} alt="" width={52} height={52} className="mb-5 h-[52px] w-[52px]" />
                <h3 className="!text-[18px] !font-[700] !leading-snug text-[#141414] xl:!text-[20px]">{step.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#5A5A5A] sm:text-[16px]">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-[#337BFF] px-6 py-14 text-center text-white sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            <img
              src="/images/saleforce-bg.jpg"
              alt=""
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div className="relative">
              <h2 className="mx-auto max-w-4xl text-white">Your Business Ambition. Our Combined Expertise.</h2>
              <p className="mx-auto mt-5 max-w-3xl text-white">
                Build your next digital product, modernize your technology ecosystem, or accelerate innovation with a partnership engineered for long-term success.
              </p>
              <Link
                href="/contact"
                className="mt-8 inline-flex items-center justify-center gap-3 rounded-full bg-white px-6 py-3 text-[15px] font-medium text-[#141414] transition-colors hover:bg-[#F4F7FF] sm:text-base"
              >
                Let&apos;s Discuss Your Project
                <span className="text-primary">
                  <Icons.BtnArrow />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
