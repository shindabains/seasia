import Link from "next/link";
import AOSWrapper from "../../components/AOSWrapper";
import Feature from "../../components/Feature";
import FlexiCard from "../../components/FlexiCard";
import * as Icons from "../../components/icons";
import * as style from "../../components/primitives/common";

const outcomes = [
  {
    title: "Faster time to market",
    description: "Proven delivery frameworks and reusable components get stores live sooner.",
    icon: "/images/shopify/shopify-icon1.svg",
  },
  {
    title: "Enterprise-grade scale",
    description: "Architecture ready for traffic spikes, global storefronts and multi-brand growth.",
    icon: "/images/shopify/shopify-icon2.svg",
  },
  {
    title: "Platform-aligned practices",
    description: "Builds follow Shopify standards, so upgrades and new platform features stay easy.",
    icon: "/images/shopify/shopify-icon3.svg",
  },
  {
    title: "Seamless integrations",
    description: "ERP, CRM, PIM, payments and logistics connected into one commerce stack.",
    icon: "/images/shopify/shopify-icon4.svg",
  },
  {
    title: "Conversion-led experiences",
    description: "UX, speed and checkout tuned to turn more visits into orders.",
    icon: "/images/shopify/shopify-icon5.svg",
  },
  {
    title: "Lower total cost",
    description: "A managed engineering team and a stable platform reduce maintenance overhead.",
    icon: "/images/shopify/shopify-icon6.svg",
  },
];

const services = [
  {
    title: "Custom store and theme development",
    description: "Online Store 2.0 themes and bespoke storefronts built for brand and speed.",
    icon: "/images/shopify/shopify-icon7.svg",
  },
  {
    title: "Shopify Plus solutions",
    description: "Multi-store, B2B, wholesale and advanced checkout for high-volume merchants.",
    icon: "/images/shopify/shopify-icon8.svg",
  },
  {
    title: "Headless commerce",
    description: "Hydrogen and API-driven front ends for fully custom, high-performance experiences.",
    icon: "/images/shopify/shopify-icon9.svg",
  },
  {
    title: "Custom apps and integrations",
    description: "Public and private apps, Shopify Functions and third-party system connectors.",
    icon: "/images/shopify/shopify-icon10.svg",
  },
  {
    title: "Migration and replatforming",
    description: "Safe moves from Magento, WooCommerce, BigCommerce and legacy platforms.",
    icon: "/images/shopify/shopify-icon11.svg",
  },
  {
    title: "Optimization and support",
    description: "Performance audits, CRO, SEO, and managed support after launch.",
    icon: "/images/shopify/shopify-icon12.svg",
  },
];

const stack = [
  {
    title: "Storefront",
    description: "Liquid, Online Store 2.0, Hydrogen, Oxygen, React",
  },
  {
    title: "APIs and extensibility",
    description: "Admin GraphQL API, Storefront API, Shopify Functions, Checkout Extensibility",
  },
  {
    title: "Developer tooling",
    description: "Shopify CLI, Polaris, Node.js, App Bridge",
  },
  {
    title: "Integrations",
    description: "ERP, CRM, PIM, payments, 3PL and logistics",
  },
];

const engagementIcon = (src) => {
  const Icon = () => <img src={src} alt="" width={80} height={80} />;
  return Icon;
};

const partnerPoints = [
  {
    title: "Engineering depth",
    icon: engagementIcon("/images/shopify/shopify-icon13.svg"),
    points: ["20+ years of software engineering, applied to commerce."],
  },
  {
    title: "Dedicated teams",
    icon: engagementIcon("/images/shopify/shopify-icon14.svg"),
    points: ["Flexible engagement models: fixed scope, dedicated team or managed support."],
  },
  {
    title: "Global delivery",
    icon: engagementIcon("/images/shopify/shopify-icon15.svg"),
    points: ["Teams and delivery centers aligned to your time zone and market."],
  },
  {
    title: "Long-term partnership",
    icon: engagementIcon("/images/shopify/shopify-icon16.svg"),
    points: ["Roadmap, support and continuous improvement long after go-live."],
  },
];

export default function ShopifyPartnershipPage() {
  return (
    <main>
      <section className="sh-banner relative overflow-hidden bg-[#EAF3FB] bg-no-repeat">
        <style>{`
          .sh-banner {
            background-image: url("/images/shopify/shopify-banner1.jpg");
            background-size: cover;
            background-position: left center;
          }
          @media (min-width: 64rem) {
            .sh-banner {
              min-height: calc(100vw * 0.85 * 905 / 1738);
              background-image:
                url("/images/shopify/shopify-banner1.jpg"),
                linear-gradient(180deg, #f1f6fc 0%, #e8f2fe 48%, #dae9fe 100%);
              background-size: 85% auto, 100% 100%;
              background-position: right center, center center;
              background-repeat: no-repeat, no-repeat;
            }
            .sh-banner-copy {
              width: 64%;
              display: flex;
              justify-content: center;
              padding-left: 0;
              padding-right: 0;
            }
          }
          .sh-banner-badge {
            display: block;
            width: 261px;
            height: 63px;
          }
          .sh-banner-stack {
            width: min(720px, 100%);
            margin-inline: auto;
          }
          @media (min-width: 64rem) and (max-width: 90rem) {
            .sh-banner-badge {
              width: 208.8px;
              height: 50.4px;
            }
          }
        `}</style>
        <div className="relative z-10 flex flex-col lg:min-h-[inherit] lg:justify-center">
          <div className="sh-banner-copy w-full px-6 py-10 sm:px-10 lg:px-0 lg:py-14">
            <div className="sh-banner-stack">
              <img
                src="/images/shopify/trusted-badge3.svg"
                alt="Shopify Partners"
                width={261}
                height={63}
                className="sh-banner-badge"
              />
              <h1
                className="mt-3 !font-black"
                style={{ fontSize: "clamp(34px, 3.6vw, 56px)", lineHeight: 1.08, color: "#1F2E4D" }}
              >
                Engineering Commerce That Scales with{" "}
                <span style={{ color: "#2F6BFF" }}>Shopify</span>
              </h1>
              <span className="mt-4 block" style={{ width: 56, height: 3, background: "#2F6BFF" }} aria-hidden="true" />
              <p className="mt-5 max-w-[640px] text-[16px] leading-[1.6] text-[#1A1A1A] sm:text-[18px]">
                Seasia helps brands launch, migrate and grow on Shopify, from high-converting storefronts to custom apps and headless builds backed by a dedicated engineering team.
              </p>
              <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap">
                <Link href="/contact" className="btn btn-primary" style={{ borderRadius: 999 }}>
                  Talk to a Shopify expert
                  <Icons.BtnArrow />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <style>{`
          .sh-intro {
            display: grid;
            grid-template-columns: minmax(0, 1fr);
            gap: 32px;
            align-items: center;
          }
          .sh-intro-br { display: none; }
          @media (min-width: 64rem) {
            .sh-intro {
              grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
              gap: 56px;
            }
            .sh-intro-br { display: block; }
          }
        `}</style>
        <div className="container mx-auto px-4">
          <div className="sh-intro">
            <img
              src="/images/shopify/shopify-expertise.jpg"
              alt="Team reviewing a Shopify storefront"
              width={1024}
              height={768}
              className="h-auto w-full rounded-2xl object-cover"
            />
            <div>
              <h2 style={{ fontSize: "clamp(28px, 2.2vw, 40px)", lineHeight: 1.2, fontWeight: 800, color: "#111827" }}>
                Where Shopify Expertise Meets <br className="sh-intro-br" />
                <span style={{ color: "#2F6BFF" }}>Engineering Depth</span>
              </h2>
              <p className="mt-5" style={{ color: "#3A3A3A", lineHeight: 1.6 }}>
                As a Shopify partner, Seasia works alongside merchants and brands to turn commerce ideas into reliable, fast and scalable stores. We combine platform expertise with deep engineering, so growth never outpaces your technology.
              </p>
              <p className="mt-4" style={{ color: "#3A3A3A", lineHeight: 1.6 }}>
                We start with strategy, shaping platform fit, roadmap and architecture around your business goals. Our dedicated Shopify developers then take over the engineering, delivering themes, apps, integrations and headless builds. After launch, we focus on growth, with ongoing optimization, support and new features that keep conversion and retention rising.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[url('/images/feature-bg.webp')] bg-cover">
        <style>{`
          .sh-outcomes > article { border-bottom: 1px solid #e6e6e6; }
          .sh-outcomes > article:last-child { border-bottom: 0; }
          @media (min-width: 768px) {
            .sh-outcomes > article {
              border-right: 1px solid #e6e6e6;
              border-bottom: 1px solid #e6e6e6;
            }
            .sh-outcomes > article:nth-child(2n) { border-right: 0; }
            .sh-outcomes > article:nth-last-child(-n + 2) { border-bottom: 0; }
          }
          @media (min-width: 1024px) {
            .sh-outcomes > article:nth-child(2n) { border-right: 1px solid #e6e6e6; }
            .sh-outcomes > article:nth-child(3n) { border-right: 0; }
            .sh-outcomes > article:nth-last-child(-n + 2) { border-bottom: 1px solid #e6e6e6; }
            .sh-outcomes > article:nth-last-child(-n + 3) { border-bottom: 0; }
            .sh-outcomes > article:last-child { border-right: 0; }
          }
        `}</style>
        <div className="px-4 py-16 lg:px-8 lg:py-20">
          <div className="container mx-auto bg-white px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
            <h2 className="text-center">Powering Modern Commerce with Shopify</h2>
            <p className="mx-auto mt-4 max-w-4xl text-center text-[#5F5F5F]">
              What the Seasia and Shopify partnership means for your store and your team.
            </p>
            <div className="sh-outcomes mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {outcomes.map((item) => (
                <article key={item.title} className="px-5 py-8 sm:px-6">
                  <img src={item.icon} alt="" width={52} height={52} className="mb-4 h-[52px] w-[52px]" />
                  <h3 className="!text-[18px] !font-[700] !leading-snug xl:!text-[20px]">{item.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#5A5A5A] sm:text-[16px]">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[url('/images/scrollbg.webp')] bg-cover bg-fixed bg-no-repeat py-16 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="bg-black/10 px-4 py-10 shadow-2xl backdrop-blur-lg sm:px-8 xl:p-20">
            <h2 className="text-center text-white">Extending What&apos;s Possible with Shopify</h2>
            <p className="mx-auto mt-4 max-w-6xl text-center text-white">
              End-to-end services, from the first storefront to a complex multi-market commerce platform.
            </p>
            <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
              {services.map((service, index) => (
                <div
                  key={service.title}
                  className={`${style.grid.span(4)} text-white legacy-item ${
                    index < 3 ? "border-b border-[#434343]" : ""
                  }`}
                >
                  <FlexiCard
                    title={service.title}
                    description={service.description}
                    icon={<img src={service.icon} alt="" width={60} height={60} />}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="container mx-auto px-4 xl:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <h2 className="text-[#141414]">Engineering Across the Shopify Ecosystem</h2>
              <p className="mt-5 text-[#6A6A6A]">
                Hands-on expertise across the full Shopify stack and the tools around it.
              </p>
            </div>
            <div className="hidden lg:col-span-1 lg:block" aria-hidden="true" />
            <ol className="list-none lg:col-span-6">
              {stack.map((item, index) => (
                <li
                  key={item.title}
                  className="mb-6 flex items-start gap-4 border-b border-gray-200 pb-6 last:mb-0 last:border-0 last:pb-0"
                >
                  <span className="shrink-0 font-bold text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="!m-0 !text-[18px] !font-[700] !leading-snug text-[#141414] xl:!text-[20px]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[#6A6A6A]">{item.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-[url('/images/feature-bg.webp')]">
        <AOSWrapper>
          <div className="bg-[#FFFFFF82] py-20 backdrop-blur-lg lg:mx-auto lg:max-w-[1700px]">
            <h2 className="text-center">Your Engineering Partner for Shopify Commerce Innovation</h2>
            <p className="mx-auto mt-2 max-w-6xl px-4 text-center font-semibold lg:px-0">
              Deep engineering, transparent delivery and a team that stays with you after launch.
            </p>
            <Feature
              title="Shopify partnership"
              linkText=""
              linkHref=""
              caseStudies={partnerPoints}
            />
          </div>
        </AOSWrapper>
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
              <h2 className="mx-auto max-w-4xl text-white">Let&apos;s Build What&apos;s Next with Shopify</h2>
              <p className="mx-auto mt-5 max-w-5xl text-white">
                Tell us about your store, your goals, and your timeline. Our Shopify team will respond with a clear plan.
              </p>
              <Link
                href="/contact"
                className="mt-8 inline-flex items-center justify-center gap-3 rounded-full bg-white px-4 py-3 text-[15px] font-medium text-[#141414] transition-colors hover:bg-[#F4F7FF] sm:text-base"
              >
                Contact our Shopify team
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
