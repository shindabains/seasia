import Link from "next/link";
import GccFaq from "./GccFaq";

export const metadata = {
  title: "Global Capability Center India | Seasia",
  description:
    "Your Global Capability Center in India, live in 90 days. We handle setup, space, hiring support and daily operations. You keep your roadmap, releases and IP.",
};

const stats = [
  { value: "90 days", label: "From blueprint to a working pod" },
  { value: "4 models", label: "Start lean or build toward ownership" },
  { value: "~25% lower", label: "Tri-city team cost vs. India Tier-1 midpoint" },
];

const highlights = [
  "Currently at IT City, Mohali",
  "No-entity option",
  "QA-first entry",
  "You keep your IP",
];

const compareRows = [
  {
    icon: "/images/gcc/gcc-icon7.svg",
    feature: "Roadmap & Releases",
    inHouse: "Full internal control",
    partner: "Vendor-managed to fixed scope",
    gcc: "You own roadmap, priorities, and release sign-off",
  },
  {
    icon: "/images/gcc/gcc-icon8.svg",
    feature: "Entity & Operations",
    inHouse: "Setup, space, and compliances managed in-house.",
    partner: "Vendor runs its own facilities",
    gcc: "Seasia handles setup (if needed), workspace, and daily ops",
  },
  {
    icon: "/images/gcc/gcc-icon9.svg",
    feature: "Hiring & Continuity",
    inHouse: "Slow ramp; full retention burden",
    partner: "Fast bench access; vendor attrition risk",
    gcc: "Seasia vets; you approve; planned POD continuity",
  },
  {
    icon: "/images/gcc/gcc-icon10.svg",
    feature: "Contracts & Scope",
    inHouse: "High flexibility, high management effort",
    partner: "Rigid change requests",
    gcc: "Built-in scope, staffing, and delivery flexibility",
  },
  {
    icon: "/images/gcc/gcc-icon11.svg",
    feature: "IP & Handover",
    inHouse: "Internal by default",
    partner: "Requires strict handover carve-outs",
    gcc: "100% client IP defined contractually from day one",
  },
  {
    icon: "/images/gcc/gcc-icon12.svg",
    feature: "QA Bottlenecks",
    inHouse: "Depends on internal QA maturity",
    partner: "Manual or siloed QA slows releases",
    gcc: "Automated CI/CD checks and optional EQIP evidence",
  },
  {
    icon: "/images/gcc/gcc-icon13.svg",
    feature: "Best When",
    inHouse: "You have bandwidth to operate locally",
    partner: "You need bounded, short-term specialist skills",
    gcc: "You want an empowered hub without setup friction",
  },
];

const models = [
  {
    title: "BOT",
    path: "Build → Operate → Transfer",
    body: "We incorporate, hire and run your center for an indicative 12-24 months. Agreed staff and assets then move to you.",
    best: "Best for: full ownership later.",
  },
  {
    title: "BOTT",
    path: "Build → Operate → Transform → Transfer",
    body: "BOT, plus modernized workflows, CI/CD and test automation before handover against agreed outcomes.",
    best: "Best for: ownership and transformation together.",
  },
  {
    title: "Dedicated Managed Pod (Virtual GCC)",
    path: "You steer → We manage → You scale",
    body: "No Indian entity needed. We cover workspace, HR, IT security and compliance support.",
    best: "Best for: fast scaling without entity setup.",
    featured: true,
  },
  {
    title: "QA-First Land and Expand",
    path: "10-person CoE → Measure ROI → Full-stack R&D",
    body: "Start with test automation. Assess ROI against your baseline at 90 days, then decide.",
    best: "Best for: lower-risk entry with measured results.",
  },
];

const costRows = [
  {
    place: "United States",
    cost: "US$2.0M–2.5M",
    share: "100%",
    bar: 100,
    tone: "base",
  },
  {
    place: "India Tier-1",
    cost: "US$425K–565K",
    share: "~22%",
    bar: 22,
    tone: "soft",
  },
  {
    place: "Chandigarh–Mohali",
    cost: "US$330K–425K",
    share: "~17%",
    bar: 17,
    tone: "featured",
  },
];

const mohaliStats = [
  { value: "125,000+", label: "tech professionals" },
  { value: "3M+", label: "Tri-city residents" },
  { value: "4,000+", label: "active startups" },
  { value: "~2×", label: "projected Mohali IT/GCC jobs by 2030" },
];

const mohaliFacts = [
  {
    title: "Talent",
    body: "IIT, IIM, PEC, UIET, ISB Mohali, Thapar, Chitkara, CGC and more.",
  },
  {
    title: "Retention and lifestyle",
    body: "Lowest attrition in the region, planned-city infrastructure and a high quality of life.",
  },
  {
    title: "Access",
    body: "The international airport is within 20 minutes of Mohali and serves 4.5M+ passengers a year.",
  },
  {
    title: "Neighbors",
    body: "Infosys, Tech Mahindra, Microsoft, Zscaler, Emerson and Quark.",
  },
];

const incentives = [
  {
    title: "Employment subsidy",
    figure: "~US$81",
    detail: "per employee per month, 5 years",
    condition: "First 10 GCC units, subject to availability",
  },
  {
    title: "Rental reimbursement",
    figure: "~US$0.11",
    detail: "per sq. ft., 5 years",
    condition: "Leased premises, at least 100 seats",
  },
  {
    title: "Capital subsidy",
    figure: "Up to 20%",
    detail: "of fixed capital investment, max ~US$1.08M",
    condition: "GCCs developing their own premises",
  },
];

const pods = [
  {
    name: "BFSI",
    image: "/images/gcc/gcc-img4.jpg",
    alt: "Hand holding a payment card over a contactless reader",
    buildLabel: "What your pod can build",
    build: "Core migration, risk engines, payments",
    done: [
      { text: "Payment orchestration with token vaults", strong: true },
      { text: "; multi-payer claims platform" },
    ],
  },
  {
    name: "MedTech",
    image: "/images/gcc/gcc-img5.jpg",
    alt: "Clinician reviewing a patient monitor",
    buildLabel: "What your POD can build",
    build: "Device QA, HL7/FHIR integration, HIPAA-ready cloud infrastructure, clinical AI",
    done: [
      { text: "17 years", strong: true },
      { text: " testing four BD device platforms; AI patient search cutting retrieval time by " },
      { text: "60%+", strong: true },
    ],
  },
  {
    name: "Logistics",
    image: "/images/gcc/gcc-img6.jpg",
    alt: "Trucks staged at a warehouse loading dock",
    buildLabel: "What your pod can build",
    build: "TMS/WMS, EV routing, telematics",
    done: [
      { text: "Empower EV freight;", strong: true },
      { text: " truck platooning coordination" },
    ],
  },
  {
    name: "Sustainability",
    image: "/images/gcc/gcc-img7.png",
    alt: "Solar farm with wind turbines on the horizon",
    buildLabel: "What your pod can build",
    build: "Emissions analytics, GHG Protocol and CDP reporting",
    done: [{ text: "GreenSight: 1.2M lanes, 1,487 fuel stops, 84,298 tCO2e reduced", strong: true }],
  },
  {
    name: "Construction",
    image: "/images/gcc/gcc-img8.jpg",
    alt: "Building under construction beside a tower crane",
    buildLabel: "What your pod can build",
    build: "BIM, digital twins, smart-building IoT, ERP",
    done: [
      { text: "Rental ERP;", strong: true },
      { text: " live property auction platforms" },
    ],
  },
];

const phases = [
  {
    label: "Days 1-30: Blueprint",
    happens: "Scope, roles, KPIs, secure workspace, access, CI/CD",
    signoff: "Scope, environment, access",
  },
  {
    label: "Days 31-60: Build the team",
    happens: "Joint hiring, knowledge transfer, baseline tests",
    signoff: "Team and initial coverage",
  },
  {
    label: "Days 61-90: Deliver",
    happens: "A full sprint, approved agent pilots, scale review",
    signoff: "Whether to scale",
  },
];

const ways = [
  {
    icon: "/images/gcc/gcc-icon1.svg",
    title: "Spend Smarter",
    text: "A Tri-city Scrum team costs about 25% less than the Tier-1 midpoint in our planning model.",
  },
  {
    icon: "/images/gcc/gcc-icon2.svg",
    title: "Enter Your Way",
    text: "Four models, from an entity-free pod to full transfer.",
  },
  {
    icon: "/images/gcc/gcc-icon3.svg",
    title: "Release With Evidence",
    text: "Optional EGIP connects code, requirements and tests, so your team sees what a change may affect.",
  },
];

export default function GlobalCapabilityCenterPage() {
  return (
    <main className="bg-white">
      <section className="gcc-hero relative overflow-hidden bg-[#f4f8fd]">
        <style>{`
          .gcc-hero-photo {
            display: block;
            width: 100%;
            height: 260px;
            object-fit: cover;
            object-position: right center;
          }
          .gcc-hero-shade { display: none; }
          .gcc-hero-copy { position: relative; z-index: 2; }
          .gcc-stats { margin-top: 1.75rem; }
          @media (min-width: 64rem) {
            .gcc-hero { height: 700px; }
            .gcc-hero-photo {
              position: absolute;
              inset: 0;
              height: 100%;
              object-position: right top;
            }
            .gcc-hero-shade {
              display: block;
              position: absolute;
              inset: 0;
              z-index: 1;
              background: linear-gradient(90deg, #ffffff 0%, rgba(255,255,255,0.96) 30%, rgba(255,255,255,0.72) 44%, rgba(255,255,255,0) 62%);
              pointer-events: none;
            }
            .gcc-hero-copy {
              position: absolute;
              inset: 0;
              display: flex;
              align-items: center;
              padding-bottom: 5.5rem;
            }
            .gcc-stats { margin-top: -4.75rem; }
          }
          @media (min-width: 80rem) {
            .gcc-hero { height: 760px; }
          }
        `}</style>

        <img
          src="/images/gcc/gcc-hero.jpg"
          alt="Upcoming Global Capability Center campus in IT City"
          className="gcc-hero-photo"
        />
        <div className="gcc-hero-shade" aria-hidden="true" />

        <div className="gcc-hero-copy mx-auto w-full max-w-[1180px] px-6 py-10 sm:px-8 lg:py-0">
          <div className="max-w-[540px]">
            <p className="font-semibold" style={{ color: "#2F6BFF", fontSize: 15, lineHeight: 1.3 }}>
              Global Capability Center India
            </p>
            <h1
              className="mt-3"
              style={{
                color: "#121826",
                fontSize: "clamp(34px, 3.4vw, 52px)",
                fontWeight: 700,
                lineHeight: 1.08,
                letterSpacing: "-0.025em",
              }}
            >
              Your Global Capability
              <br />
              Center In India,
              <span className="block" style={{ color: "#2F6BFF" }}>
                Live In 90 Days
              </span>
            </h1>
            <span className="mt-5 block" style={{ width: 52, height: 3, background: "#2F6BFF" }} aria-hidden="true" />
            <p className="mt-4" style={{ maxWidth: 400, color: "#5C677A", fontSize: 16, lineHeight: 1.55 }}>
              Your roadmap. Your releases. Your IP. We handle setup, space, hiring support and daily operations.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 rounded-full px-5 py-3 font-medium text-white transition-colors hover:bg-[#2458e6]"
                style={{ background: "#2F6BFF", fontSize: 15, lineHeight: 1.2 }}
              >
                Book My 45-Minute Workshop
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <path
                    d="M3.25 9h11M10 4.75L14.25 9 10 13.25"
                    stroke="white"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
              <Link
                href="#four-ways"
                className="inline-flex items-center rounded-full bg-white px-5 py-3 font-medium transition-colors hover:bg-[#f3f7ff]"
                style={{ border: "1.5px solid #C5D8FF", color: "#1C2B45", fontSize: 15, lineHeight: 1.2 }}
              >
                Compare the 4 Models
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="gcc-stats relative z-10 px-4 sm:px-6 lg:px-8" aria-label="Engagement snapshot">
        <div
          className="mx-auto flex max-w-[1100px] flex-col bg-white sm:flex-row sm:items-stretch"
          style={{ borderRadius: 28, boxShadow: "0 16px 48px rgba(22, 46, 83, 0.1)" }}
        >
          {stats.map((stat, index) => (
            <div key={stat.value} className="flex flex-1 flex-col sm:flex-row sm:items-stretch">
              {index > 0 ? (
                <span
                  className="mx-auto block h-px w-[82%] bg-[#E6EDF5] sm:mx-0 sm:h-14 sm:w-px sm:self-center"
                  aria-hidden="true"
                />
              ) : null}
              <div className="flex-1 px-6 py-7 text-center sm:py-8">
                <p className="font-bold" style={{ color: "#152033", fontSize: "clamp(26px, 2.2vw, 32px)", lineHeight: 1.15 }}>
                  {stat.value}
                </p>
                <p className="mt-1.5" style={{ color: "#6B7280", fontSize: 14, lineHeight: 1.4 }}>
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 pb-8 pt-8 sm:px-8 sm:pb-10 sm:pt-10" aria-label="What you get">
        <ul className="mx-auto flex max-w-[1100px] list-none flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-y-4">
          {highlights.map((item, index) => (
            <li key={item} className="flex items-center">
              {index > 0 ? (
                <span
                  className="mx-5 hidden shrink-0 sm:block"
                  style={{ width: 1, height: 24, background: "#D9E0EA" }}
                  aria-hidden="true"
                />
              ) : null}
              <span className="flex items-center gap-2.5">
                <img src="/images/gcc/tick-icon.svg" alt="" width={32} height={32} />
                <span style={{ color: "#3E4A5C", fontSize: 15, fontWeight: 500, lineHeight: 1.3 }}>{item}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-white px-6 py-12 sm:px-8 lg:py-20" aria-label="A managed GCC">
        <style>{`
          @media (min-width: 64rem) {
            .gcc-managed {
              grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
              gap: 4rem;
            }
          }
        `}</style>
        <div className="gcc-managed mx-auto grid max-w-[1100px] items-center gap-10">
          <div className="max-w-[440px]">
            <h2
              style={{
                color: "#161616",
                fontSize: "clamp(32px, 3vw, 44px)",
                fontWeight: 700,
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
              }}
            >
              A Managed GCC In
              <br />
              India That Works Like
              <br />
              Your Own Team
            </h2>
            <p className="mt-5" style={{ maxWidth: 380, color: "#5C677A", fontSize: 16, lineHeight: 1.55 }}>
              Build it yourself and you carry everything. Outsource it and you can lose control. There is a third way.
            </p>
          </div>

          <ul className="flex list-none flex-col gap-3">
            {ways.map((item) => (
              <li
                key={item.title}
                className="flex items-center gap-4 px-5 py-5 sm:gap-5 sm:px-6"
                style={{
                  background: "#F3F6FC",
                  borderRadius: 0,
                  border: "1px solid #E6EAF0",
                }}
              >
                <img src={item.icon} alt="" width={44} height={44} className="h-11 w-11 shrink-0 object-contain" />
                <div>
                  <p className="font-bold" style={{ color: "#161616", fontSize: 18, lineHeight: 1.3 }}>
                    {item.title}
                  </p>
                  <p className="mt-1" style={{ color: "#6B7280", fontSize: 15, lineHeight: 1.45 }}>
                    {item.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="px-6 py-16 sm:px-8 lg:py-24"
        style={{ background: "linear-gradient(180deg, #F6F9FE 0%, #E7F0FB 100%)" }}
        aria-label="How your options compare"
      >
        <style>{`
          .gcc-compare-grid {
            display: grid;
            grid-template-columns: 1.2fr 1fr 1fr 1.18fr;
            position: relative;
          }
          .gcc-compare-sheet,
          .gcc-compare-card {
            pointer-events: none;
          }
          .gcc-compare-sheet {
            grid-column: 1 / 4;
            grid-row: 1 / 9;
            z-index: 0;
            margin-top: 14px;
            border: 1px solid #CBDDF6;
            border-radius: 0;
            background: #fff;
          }
          .gcc-compare-head {
            grid-column: 1 / 4;
            grid-row: 1;
            z-index: 0;
            margin-top: 15px;
            margin-left: 1px;
            margin-right: 1px;
            border-radius: 0;
            background: #EEF4FD;
            pointer-events: none;
          }
          .gcc-compare-card {
            grid-column: 4;
            grid-row: 1 / 9;
            z-index: 1;
            margin-left: -12px;
            border-radius: 0;
            background: linear-gradient(180deg, #FFFFFF 0%, #DDEAFE 100%);
          }
          .gcc-compare-cell {
            position: relative;
            z-index: 2;
            padding-top: 20px;
            padding-bottom: 20px;
          }
          .gcc-compare-hl { margin-left: -12px; width: calc(100% + 12px); }
        `}</style>

        <div className="mx-auto max-w-[1100px]">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
            <h2
              className="max-w-[640px]"
              style={{
                color: "#121826",
                fontSize: "clamp(32px, 3.2vw, 48px)",
                fontWeight: 700,
                lineHeight: 1.12,
                letterSpacing: "-0.025em",
              }}
            >
              Keep The Control.
              <br />
              Hand Off The <span style={{ color: "#2F6BFF" }}>Heavy Lifting.</span>
            </h2>
            <p
              className="max-w-[520px] shrink-0 lg:border-l lg:border-[#D5DEEA] lg:pl-6"
              style={{ color: "#6B7280", fontSize: 15, lineHeight: 1.55 }}
            >
              The ownership of a captive center in India is a big commitment.
              <br />
              Here is how your options compare.
            </p>
          </div>

          <div className="-mx-6 mt-10 overflow-x-auto px-6 sm:mx-0 sm:px-0 lg:mt-12">
            <div className="gcc-compare-grid min-w-[920px]">
              <div className="gcc-compare-sheet" aria-hidden="true" />
              <div className="gcc-compare-head" aria-hidden="true" />
              <div className="gcc-compare-card" aria-hidden="true" />

              <div className="gcc-compare-cell flex items-center px-5" style={{ gridColumn: 1, gridRow: 1, paddingTop: 36 }}>
                <span style={{ color: "#8B95A7", fontSize: 14, fontWeight: 600 }}>Feature</span>
              </div>
              <div
                className="gcc-compare-cell flex items-center gap-2 px-4"
                style={{ gridColumn: 2, gridRow: 1, borderLeft: "1px solid #EEF2F6", paddingTop: 36 }}
              >
                <img src="/images/gcc/gcc-icon4.svg" alt="" width={22} height={22} className="h-[22px] w-[22px] shrink-0" />
                <span style={{ color: "#1C2B45", fontSize: 15, fontWeight: 600 }}>Build In-House</span>
              </div>
              <div
                className="gcc-compare-cell flex items-center gap-2 px-4"
                style={{ gridColumn: 3, gridRow: 1, borderLeft: "1px solid #EEF2F6", paddingTop: 36 }}
              >
                <img src="/images/gcc/gcc-icon5.svg" alt="" width={22} height={22} className="h-[22px] w-[22px] shrink-0" />
                <span style={{ color: "#1C2B45", fontSize: 15, fontWeight: 600 }}>External Partner</span>
              </div>
              <div
                className="gcc-compare-cell gcc-compare-hl flex items-center gap-2 px-5 text-white"
                style={{ gridColumn: 4, gridRow: 1, background: "#2B63F0", borderRadius: "20px 20px 0 0", fontSize: 15, fontWeight: 600, paddingTop: 36 }}
              >
                <img src="/images/gcc/gcc-icon6.svg" alt="" width={22} height={22} className="h-[22px] w-[22px] shrink-0" />
                Seasia Managed GCC
              </div>

              {compareRows.map((row, index) => {
                const rowIndex = index + 2;
                const isLast = index === compareRows.length - 1;
                const rule = isLast ? undefined : "1px solid #EEF2F6";
                return (
                  <div key={row.feature} style={{ display: "contents" }}>
                    <div
                      className="gcc-compare-cell flex items-center gap-3 px-4"
                      style={{ gridColumn: 1, gridRow: rowIndex, borderBottom: rule, paddingBottom: isLast ? 36 : undefined }}
                    >
                      <img src={row.icon} alt="" width={36} height={36} className="h-9 w-9 shrink-0" />
                      <span style={{ color: "#1C2B45", fontSize: 14, fontWeight: 600, lineHeight: 1.35 }}>{row.feature}</span>
                    </div>
                    <div
                      className="gcc-compare-cell flex items-center px-4"
                      style={{ gridColumn: 2, gridRow: rowIndex, borderLeft: "1px solid #EEF2F6", borderBottom: rule, color: "#5C677A", fontSize: 14, lineHeight: 1.4, paddingBottom: isLast ? 36 : undefined }}
                    >
                      {row.inHouse}
                    </div>
                    <div
                      className="gcc-compare-cell flex items-center px-4"
                      style={{ gridColumn: 3, gridRow: rowIndex, borderLeft: "1px solid #EEF2F6", borderBottom: rule, color: "#5C677A", fontSize: 14, lineHeight: 1.4, paddingBottom: isLast ? 36 : undefined }}
                    >
                      {row.partner}
                    </div>
                    <div
                      className="gcc-compare-cell gcc-compare-hl flex items-center px-5"
                      style={{
                        gridColumn: 4,
                        gridRow: rowIndex,
                        borderBottom: rule,
                        color: "#243044",
                        fontSize: 14,
                        fontWeight: 500,
                        lineHeight: 1.4,
                        borderRadius: 0,
                        paddingBottom: isLast ? 36 : undefined,
                      }}
                    >
                      {row.gcc}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <div style={{ background: "linear-gradient(180deg, #FBF8F1 0%, #F4F8FD 22%, #E8F2FC 48%, #F7FBFF 100%)" }}>
        <section id="four-ways" className="px-6 py-16 sm:px-8 lg:py-24" aria-label="Four ways into your GCC">
          <div className="mx-auto max-w-[1100px]">
            <h2
              className="text-left"
              style={{
                color: "#121826",
                fontSize: "clamp(28px, 3vw, 40px)",
                fontWeight: 700,
                lineHeight: 1.2,
                letterSpacing: "-0.02em",
                textAlign: "left",
              }}
            >
              Four Ways Into Your GCC. Pick Your Pace.
            </h2>
            <ul className="mt-10 grid list-none grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4 lg:mt-14">
              {models.map((model, index) => (
                <li
                  key={model.title}
                  className="flex flex-col px-5 py-6"
                  style={
                    model.featured
                      ? {
                          background: "#2B63F0",
                          border: "1px solid #D9E0EA",
                          borderRadius: 0,
                          boxShadow: "0 14px 32px rgba(43, 99, 240, 0.22)",
                        }
                      : {
                          background: index === models.length - 1 ? "#F2F7FF" : "#fff",
                          border: "1px solid #D9E0EA",
                          borderRadius: 0,
                          boxShadow: "0 10px 28px rgba(22, 46, 83, 0.06)",
                        }
                  }
                >
                  <p className="font-bold" style={{ color: model.featured ? "#fff" : "#121826", fontSize: 17, lineHeight: 1.3 }}>
                    {model.title}
                  </p>
                  <p className="mt-2 font-semibold" style={{ color: model.featured ? "#fff" : "#337BFF", fontSize: 13, lineHeight: 1.45, fontWeight: 600 }}>
                    {model.path}
                  </p>
                  <p className="mt-3 flex-1" style={{ color: model.featured ? "rgba(255,255,255,0.94)" : "#5C677A", fontSize: 14, lineHeight: 1.55 }}>
                    {model.body}
                  </p>
                  <p className="mt-8 font-bold" style={{ color: model.featured ? "#fff" : "#353434", fontSize: 13, lineHeight: 1.4, fontWeight: 700 }}>
                    {model.best}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="px-6 pb-16 sm:px-8 lg:pb-24" aria-label="90 day blueprint">
          <style>{`
            .gcc-timeline { position: relative; }
            .gcc-timeline-line,
            .gcc-timeline-dot { display: none; }
            .gcc-phase { position: relative; padding: 28px 22px; cursor: pointer; }
            @media (min-width: 48rem) {
              .gcc-timeline-line {
                display: block;
                position: absolute;
                left: 0;
                right: 0;
                height: 1px;
                background: #D5DEE8;
                z-index: 0;
              }
              .gcc-timeline-line-top { top: 0; }
              .gcc-timeline-line-bottom { bottom: 0; }
              .gcc-timeline-dot {
                display: block;
                position: absolute;
                width: 8px;
                height: 8px;
                border-radius: 999px;
                background: #C5CDD6;
                z-index: 4;
              }
              .gcc-timeline-dot-top { top: 0; transform: translate(-50%, -50%); }
              .gcc-timeline-dot-bottom { bottom: 0; transform: translate(-50%, 50%); }
            }
            @media (min-width: 992px) {
              .gcc-timeline:hover > .gcc-phase.card-elevated:not(:hover) {
                transform: none;
                z-index: 1;
              }
              .gcc-timeline:hover > .gcc-phase.card-elevated:not(:hover)::before {
                opacity: 0;
                transform: scale(1);
                box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
              }
              .gcc-timeline > .gcc-phase:hover {
                transform: translate(-8px, -8px);
                z-index: 10;
              }
              .gcc-timeline > .gcc-phase:hover::before {
                opacity: 0.9;
                transform: scale(1.05);
                box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.15), 0 10px 20px -5px rgba(0, 0, 0, 0.1);
              }
            }
          `}</style>
          <div className="mx-auto max-w-[1100px]">
            <h2
              className="text-center"
              style={{
                color: "#121826",
                fontSize: "clamp(28px, 3vw, 40px)",
                fontWeight: 700,
                lineHeight: 1.2,
                letterSpacing: "-0.02em",
              }}
            >
              From Blueprint To Working Sprint In 90 Days
            </h2>

            <ol className="gcc-timeline mt-12 grid list-none grid-cols-1 sm:mt-14 sm:grid-cols-3">
              <span className="gcc-timeline-line gcc-timeline-line-top" aria-hidden="true" />
              <span className="gcc-timeline-line gcc-timeline-line-bottom" aria-hidden="true" />
              {[0, 1, 2, 3].map((dot) => (
                <span key={`top-${dot}`} className="gcc-timeline-dot gcc-timeline-dot-top" style={{ left: `${dot * (100 / 3)}%` }} aria-hidden="true" />
              ))}
              {[0, 1, 2, 3].map((dot) => (
                <span key={`bottom-${dot}`} className="gcc-timeline-dot gcc-timeline-dot-bottom" style={{ left: `${dot * (100 / 3)}%` }} aria-hidden="true" />
              ))}
              {phases.map((phase, index) => (
                <li key={phase.label} className={`gcc-phase delivery-card ${index === 1 ? "card-elevated" : "card-normal"}`}>
                  <h3 style={{ color: "#2F6BFF", fontSize: 16, fontWeight: 700, lineHeight: 1.3 }}>{phase.label}</h3>
                  <p className="mt-4" style={{ color: "#8B95A7", fontSize: 13, lineHeight: 1.3 }}>
                    What happens
                  </p>
                  <p className="mt-1" style={{ color: "#243044", fontSize: 14, lineHeight: 1.5 }}>
                    {phase.happens}
                  </p>
                  <p className="mt-4" style={{ color: "#8B95A7", fontSize: 13, lineHeight: 1.3 }}>
                    You sign off on
                  </p>
                  <p className="mt-1" style={{ color: "#243044", fontSize: 14, lineHeight: 1.5 }}>
                    {phase.signoff}
                  </p>
                </li>
              ))}
            </ol>

            <div
              className="mt-10 flex flex-col gap-3 rounded-2xl px-6 py-5 sm:mt-14 sm:flex-row sm:items-start sm:gap-8 sm:px-8"
              style={{ background: "#E7F1FC" }}
            >
              <p className="shrink-0 font-bold" style={{ color: "#121826", fontSize: 16, lineHeight: 1.3 }}>
                Day 90 target team
              </p>
              <p style={{ color: "#3E4C63", fontSize: 15, lineHeight: 1.55 }}>
                Forward-Deployed Engineers own domain discovery and integrations. SDETs own automation and evidence. AI agents run approved checks.
                <span className="mt-1 block font-bold" style={{ color: "#337BFF", fontSize: 13, lineHeight: 1.45 }}>
                  You approve every release.
                </span>
              </p>
            </div>
          </div>
        </section>
      </div>

      <section
        className="px-6 py-16 sm:px-8 lg:py-24"
        style={{ background: "linear-gradient(180deg, #F7FBFF 0%, #EEF5FC 100%)" }}
        aria-label="Engineering budget comparison"
      >
        <style>{`
          .gcc-budget-cta { align-self: flex-start; }
          @media (min-width: 64rem) {
            .gcc-budget {
              grid-template-columns: minmax(0, 0.78fr) minmax(0, 1.22fr);
            }
            .gcc-budget-cta { align-self: flex-end; }
          }
        `}</style>
        <div className="mx-auto max-w-[1100px]">
          <h2
            className="text-left"
            style={{
              color: "#121826",
              fontSize: "clamp(28px, 3vw, 40px)",
              fontWeight: 700,
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
              textAlign: "left",
            }}
          >
            Stretch Your <span style={{ color: "#2F6BFF" }}>Engineering Budget</span> Further
          </h2>
          <p className="mt-3 text-left" style={{ color: "#6B7280", fontSize: 16, lineHeight: 1.5, textAlign: "left" }}>
            Same team shape. Very different annual bill.
          </p>

          <div className="gcc-budget mt-10 grid items-stretch gap-4 lg:mt-12">
            <article
              className="flex min-h-[280px] flex-col overflow-hidden"
              style={{ background: "#10192B", borderRadius: 0 }}
            >
              <img
                src="/images/gcc/gcc-img2.png"
                alt="Product team in a meeting around a conference table"
                className="h-auto w-full object-cover"
                style={{ objectPosition: "center 28%" }}
              />
              <div className="flex flex-1 flex-col justify-end px-6 pb-6 pt-5">
                <p style={{ color: "#9AA3B2", fontSize: 13, lineHeight: 1.3 }}>About</p>
                <p
                  className="mt-1 font-bold"
                  style={{ color: "#fff", fontSize: "clamp(36px, 4vw, 48px)", lineHeight: 1, letterSpacing: "-0.03em" }}
                >
                  US$117K
                </p>
                <p className="mt-2" style={{ color: "#E6EAF0", fontSize: 15, lineHeight: 1.45 }}>
                  a year separates the Tri-city and Tier-1 midpoints.
                </p>
              </div>
            </article>

            <div
              className="overflow-hidden bg-white"
              style={{ boxShadow: "0 12px 36px rgba(22, 46, 83, 0.08)", display: "flex", flexDirection: "column", height: "100%", borderRadius: 0 }}
            >
              <div
                className="grid items-center px-5 py-3.5"
                style={{
                  gridTemplateColumns: "1.25fr 1fr auto",
                  color: "#8B95A7",
                  fontSize: 13,
                  fontWeight: 500,
                  borderBottom: "1px solid #EEF2F6",
                }}
              >
                <span>8-person Scrum team</span>
                <span>Annual, fully burdened</span>
                <span className="text-right">Relative midpoint</span>
              </div>
              {costRows.map((row) => {
                const featured = row.tone === "featured";
                const soft = row.tone === "soft";
                const color = featured ? "#fff" : "#1C2B45";
                const muted = featured ? "rgba(255,255,255,0.92)" : "#243044";
                const bar = featured ? "rgba(255,255,255,0.78)" : row.tone === "base" ? "#1E3A5F" : "#2F6BFF";
                const track = featured ? "rgba(255,255,255,0.28)" : soft ? "#D5E4F6" : "#E6EEF6";
                return (
                  <div
                    key={row.place}
                    style={{
                      background: featured ? "#2B63F0" : soft ? "#EAF3FC" : "#fff",
                      flex: "1 1 auto",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                    }}
                  >
                    <div className="grid items-center px-5 pt-4" style={{ gridTemplateColumns: "1.25fr 1fr auto" }}>
                      <p className="font-semibold" style={{ color, fontSize: 15, lineHeight: 1.3 }}>
                        {row.place}
                      </p>
                      <p style={{ color: muted, fontSize: 15, lineHeight: 1.3 }}>{row.cost}</p>
                      <p className="text-right font-bold" style={{ color, fontSize: 18, lineHeight: 1.2 }}>
                        {row.share}
                      </p>
                    </div>
                    <div className="px-5 pb-4 pt-3">
                      <div className="h-2 overflow-hidden rounded-full" style={{ background: track }}>
                        <div className="h-full rounded-full" style={{ width: `${row.bar}%`, background: bar }} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-6 lg:mt-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[640px]" style={{ color: "#8B95A7", fontSize: 13, lineHeight: 1.55 }}>
              <p>
                Illustrative planning ranges, not a quote. Cost varies by seniority, hiring mix and overhead policy. Tier-1: Bengaluru, Hyderabad, Pune, Chennai, Delhi NCR, Mumbai.
              </p>
              <p className="mt-3">
                US reality check: Wages for an 8-person Scrum team total US$852,860. With employer benefits, that is about US$1.25M, before recruiting, equipment, software or space.
              </p>
              <p className="mt-3">Based on US BLS wage data (May 2025) and employer cost data (June 2026).</p>
            </div>
            <Link
              href="/contact"
              className="gcc-budget-cta inline-flex shrink-0 items-center gap-2.5 rounded-full px-5 py-3 font-medium text-white transition-colors hover:bg-[#2458e6]"
              style={{ background: "#2F6BFF", fontSize: 15, lineHeight: 1.2 }}
            >
              Get My Team Cost Estimate
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path
                  d="M3.25 9h11M10 4.75L14.25 9 10 13.25"
                  stroke="white"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      <section
        className="relative overflow-hidden px-6 py-16 sm:px-8 lg:py-20"
        style={{ background: "#10264B" }}
        aria-label="Mohali talent"
      >
        <style>{`
          .gcc-mohali-stats { grid-template-columns: 1fr 1fr; }
          .gcc-mohali-stat {
            border-top: 1px solid rgba(255, 255, 255, 0.16);
            border-left: 1px solid rgba(255, 255, 255, 0.16);
          }
          .gcc-mohali-stat:nth-child(odd) { border-left: 0; }
          .gcc-mohali-stat:nth-child(-n + 2) { border-top: 0; }
          @media (min-width: 64rem) {
            .gcc-mohali-top {
              grid-template-columns: minmax(0, 1.05fr) minmax(280px, 0.85fr);
              align-items: center;
            }
            .gcc-mohali-stats {
              grid-template-columns: 1.15fr 0.85fr 0.95fr 1.4fr;
            }
            .gcc-mohali-stat {
              border-top: 0;
              border-left: 1px solid rgba(255, 255, 255, 0.16);
            }
            .gcc-mohali-stat:first-child { border-left: 0; }
            .gcc-mohali-facts {
              grid-template-columns: 1fr 1fr;
              column-gap: 56px;
            }
          }
        `}</style>
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="gcc-mohali-contour" width="320" height="160" patternUnits="userSpaceOnUse">
              <path d="M0 90 C 50 40, 90 130, 160 80 S 260 30, 320 90" fill="none" stroke="#8FB4DE" strokeWidth="1" opacity="0.09" />
              <path d="M0 120 C 60 80, 110 150, 180 110 S 270 70, 320 120" fill="none" stroke="#8FB4DE" strokeWidth="1" opacity="0.06" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#gcc-mohali-contour)" />
        </svg>

        <div className="relative mx-auto max-w-[1100px]">
          <div className="gcc-mohali-top grid items-center gap-8">
            <div>
              <h2
                style={{
                  color: "#fff",
                  fontSize: "clamp(32px, 3.4vw, 44px)",
                  fontWeight: 700,
                  lineHeight: 1.15,
                  letterSpacing: "-0.02em",
                }}
              >
                Mohali: Where Talent
                <br />
                Wants To Stay
              </h2>
              <p className="mt-4 max-w-[440px]" style={{ color: "#D5DEEA", fontSize: 16, lineHeight: 1.55 }}>
                The GCC Tri-city of Chandigarh, Mohali and Panchkula sits at the Himalayan foothills.
              </p>
            </div>
            <img
              src="/images/gcc/gcc-img3.png"
              alt="Glass markers linked across a blue terrain, standing in for the Tri-city"
              className="mx-auto w-full max-w-[420px] justify-self-end"
            />
          </div>

          <div
            className="gcc-mohali-stats mt-10 grid sm:mt-14"
            style={{ background: "#1A3D75" }}
          >
            {mohaliStats.map((item) => (
              <div key={item.label} className="gcc-mohali-stat px-5 py-5 sm:px-6 sm:py-6">
                <p className="font-bold" style={{ color: "#fff", fontSize: "clamp(26px, 2.4vw, 32px)", lineHeight: 1.1, letterSpacing: "-0.02em" }}>
                  {item.value}
                </p>
                <p className="mt-1.5" style={{ color: "#C9D4E4", fontSize: 14, lineHeight: 1.4 }}>
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          <div className="gcc-mohali-facts mt-10 grid sm:mt-14">
            {mohaliFacts.map((fact) => (
              <div
                key={fact.title}
                className="py-5"
                style={{ borderTop: "1px solid rgba(186, 206, 230, 0.35)" }}
              >
                <p className="font-semibold" style={{ color: "#fff", fontSize: 16, lineHeight: 1.3 }}>
                  {fact.title}
                </p>
                <p className="mt-2 max-w-[460px]" style={{ color: "#D5DEEA", fontSize: 15, lineHeight: 1.5 }}>
                  {fact.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-16 sm:px-8 lg:py-20" aria-label="Punjab GCC incentives">
        <style>{`
          @media (min-width: 48rem) {
            .gcc-incentive-notes { grid-template-columns: 1fr 1fr; }
          }
          @media (min-width: 64rem) {
            .gcc-incentives { grid-template-columns: 1fr 1fr 1fr; }
          }
          .gcc-incentive-btn:hover { background: #F7F9FC; }
        `}</style>
        <div className="mx-auto max-w-[1100px]">
          <h2
            style={{
              color: "#353434",
              fontSize: "clamp(28px, 3vw, 36px)",
              fontWeight: 700,
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
            }}
          >
            Scale Up, And Punjab GCC Incentives Can Follow
          </h2>
          <p className="mt-3" style={{ color: "#6E7580", fontSize: 16, lineHeight: 1.5 }}>
            Qualify, and the state shares some of the cost.
          </p>

          <div className="gcc-incentives mt-8 grid items-stretch gap-4">
            {incentives.map((item) => (
              <article
                key={item.title}
                className="flex flex-col px-5 py-5"
                style={{ background: "#F3F6FC", border: "1px solid #D9E0EA", borderRadius: 0 }}
              >
                <h3 style={{ color: "#353434", fontSize: 16, fontWeight: 700, lineHeight: 1.3 }}>
                  {item.title}
                </h3>
                <p className="mt-4" style={{ color: "#8B919A", fontSize: 13, lineHeight: 1.3 }}>
                  Policy figure
                </p>
                <p
                  className="mt-1 font-bold"
                  style={{ color: "#205CC8", fontSize: 28, lineHeight: 1.15, letterSpacing: "-0.02em" }}
                >
                  {item.figure}
                </p>
                <p className="mt-1" style={{ color: "#6E7580", fontSize: 14, lineHeight: 1.45 }}>
                  {item.detail}
                </p>
                <div className="mt-auto pt-4">
                  <div style={{ borderTop: "1px solid #E3E8F0", paddingTop: 14 }}>
                    <p className="font-semibold" style={{ color: "#353434", fontSize: 14, lineHeight: 1.3 }}>
                      Key condition
                    </p>
                    <p className="mt-1" style={{ color: "#5C6570", fontSize: 14, lineHeight: 1.45 }}>
                      {item.condition}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div
            className="gcc-incentive-notes mt-4 grid gap-6 rounded-[10px] px-5 py-5 sm:gap-10 sm:px-6"
            style={{ background: "#F3F6FC" }}
          >
            <div>
              <p className="font-semibold" style={{ color: "#353434", fontSize: 16, lineHeight: 1.3 }}>
                Check your fit
              </p>
              <p className="mt-2" style={{ color: "#5C6570", fontSize: 15, lineHeight: 1.5 }}>
                New GCCs must be owned and operated by the parent company and create at least 100 direct jobs. Premises and expansion rules also apply.
              </p>
            </div>
            <div>
              <p className="font-semibold" style={{ color: "#353434", fontSize: 16, lineHeight: 1.3 }}>
                Faster approvals
              </p>
              <p className="mt-2" style={{ color: "#5C6570", fontSize: 15, lineHeight: 1.5 }}>
                Invest Mohali reports project approvals in 30–45 days, down from 100+ days.
              </p>
            </div>
          </div>

          <p className="mt-5" style={{ color: "#8B919A", fontSize: 13, lineHeight: 1.5 }}>
            Terms can change. USD values are approximate.
          </p>
          <Link
            href="/contact"
            className="gcc-incentive-btn mt-4 inline-flex items-center gap-3 rounded-full border bg-white py-1.5 pl-5 pr-1.5 font-medium transition-colors"
            style={{ borderColor: "#2C2C2C", color: "#2C2C2C", fontSize: 15, lineHeight: 1.2 }}
          >
            Check My Incentive Eligibility
            <span
              className="inline-flex h-8 w-8 items-center justify-center rounded-full"
              style={{ background: "#337BFF" }}
              aria-hidden="true"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </Link>
        </div>
      </section>

      <section
        className="px-6 py-16 sm:px-8 lg:py-20"
        style={{ background: "linear-gradient(180deg, #F7FBFF 0%, #EEF3FA 100%)" }}
        aria-label="Industry pods"
      >
        <style>{`
          .gcc-pod-card-copy {
            display: grid;
            grid-template-columns: 1fr 1fr;
          }
          @media (min-width: 64rem) {
            .gcc-pod-head {
              display: flex;
              align-items: center;
              gap: 28px;
            }
            .gcc-pod-intro {
              max-width: 460px;
              margin-left: auto;
              border-left: 1px solid #D5DEE8;
              padding-left: 28px;
            }
            .gcc-pod-top { grid-template-columns: 1fr 1fr; }
            .gcc-pod-bottom { grid-template-columns: 1fr 1fr 1fr; }
          }
        `}</style>
        <div className="mx-auto max-w-[1100px]">
          <div className="gcc-pod-head">
            <h2
              style={{
                color: "#1C1C1C",
                fontSize: "clamp(32px, 3.4vw, 44px)",
                fontWeight: 700,
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
              }}
            >
              Your Industry. <span style={{ color: "#2F6BFF" }}>Your Pod.</span>
            </h2>
            <p className="gcc-pod-intro mt-3 lg:mt-0" style={{ color: "#5C6774", fontSize: 15, lineHeight: 1.5 }}>
              Our domain-agnostic operating model adapts
              <br />
              to five regulated, complex verticals.
            </p>
          </div>

          {[pods.slice(0, 2), pods.slice(2)].map((row, rowIndex) => (
            <div
              key={row[0].name}
              className={`${rowIndex === 0 ? "gcc-pod-top mt-8" : "gcc-pod-bottom mt-4"} grid gap-4`}
            >
              {row.map((pod) => (
                <article
                  key={pod.name}
                  className="overflow-hidden bg-white"
                  style={{ boxShadow: "0 8px 24px rgba(22, 46, 83, 0.06)", borderRadius: 0 }}
                >
                  <div className="relative">
                    <img src={pod.image} alt={pod.alt} className="block h-auto w-full" />
                    <div
                      aria-hidden="true"
                      style={{
                        position: "absolute",
                        left: 0,
                        right: 0,
                        bottom: 0,
                        height: 56,
                        background: "linear-gradient(180deg, rgba(4,18,32,0) 0%, rgba(4,18,32,0.78) 100%)",
                        pointerEvents: "none",
                      }}
                    />
                    <p
                      style={{
                        position: "absolute",
                        left: 16,
                        bottom: 10,
                        color: "#fff",
                        fontSize: 22,
                        fontWeight: 700,
                        lineHeight: 1.1,
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {pod.name}
                    </p>
                  </div>
                  <div className="gcc-pod-card-copy">
                    <div className="px-4 py-4">
                      <p style={{ color: "#2F6BFF", fontSize: 13, fontWeight: 600, lineHeight: 1.3 }}>{pod.buildLabel}</p>
                      <p className="mt-1.5" style={{ color: "#3D4756", fontSize: 14, lineHeight: 1.45 }}>
                        {pod.build}
                      </p>
                    </div>
                    <div className="px-4 py-4" style={{ borderLeft: "1px solid #E6EDF5" }}>
                      <p style={{ color: "#2F6BFF", fontSize: 13, fontWeight: 600, lineHeight: 1.3 }}>Where we&apos;ve done it</p>
                      <p className="mt-1.5" style={{ color: "#3D4756", fontSize: 14, lineHeight: 1.45 }}>
                        {pod.done.map((part) =>
                          part.strong ? (
                            <strong key={part.text} style={{ fontWeight: 700, color: "#1C2430" }}>
                              {part.text}
                            </strong>
                          ) : (
                            <span key={part.text}>{part.text}</span>
                          )
                        )}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section
        className="relative overflow-hidden px-6 py-16 sm:px-8 lg:py-20"
        style={{ background: "#0F2549" }}
        aria-label="IP and controls"
      >
        <style>{`
          .gcc-proof-stat {
            display: grid;
            grid-template-columns: 108px minmax(0, 1fr);
          }
          .gcc-proof-row {
            display: grid;
            grid-template-columns: minmax(0, 1fr);
            gap: 4px;
          }
          @media (min-width: 40rem) {
            .gcc-proof-row { grid-template-columns: 158px minmax(0, 1fr); gap: 16px; }
          }
          @media (min-width: 64rem) {
            .gcc-proof,
            .gcc-proof-foot {
              grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
              column-gap: 28px;
            }
          }
        `}</style>
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="gcc-proof-contour" width="320" height="160" patternUnits="userSpaceOnUse">
              <path d="M0 90 C 50 40, 90 130, 160 80 S 260 30, 320 90" fill="none" stroke="#8FB4DE" strokeWidth="1" opacity="0.08" />
              <path d="M0 120 C 60 80, 110 150, 180 110 S 270 70, 320 120" fill="none" stroke="#8FB4DE" strokeWidth="1" opacity="0.05" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#gcc-proof-contour)" />
        </svg>

        <div className="relative mx-auto max-w-[1100px]">
          <div className="gcc-proof grid items-start gap-8">
            <div>
              <h2
                style={{
                  color: "#fff",
                  fontSize: "clamp(32px, 3.2vw, 42px)",
                  fontWeight: 700,
                  lineHeight: 1.15,
                  letterSpacing: "-0.02em",
                }}
              >
                Your IP. Your Controls.
                <br />
                Our Proof.
              </h2>
              <p className="mt-4 max-w-[420px]" style={{ color: "#C9D3E0", fontSize: 15, lineHeight: 1.55 }}>
                Ownership, security and compliance are defined before anyone touches production.
              </p>
              <div className="mt-8 grid gap-3">
                {[
                  {
                    title: "Ownership retained",
                    body: "You own the deliverables agreed in your contract.",
                  },
                  {
                    title: "Accountability assured",
                    body: "Every outcome gets an owner and a measure.",
                  },
                ].map((item) => (
                  <article
                    key={item.title}
                    className="gcc-proof-stat overflow-hidden rounded-md"
                    style={{ background: "#19335C" }}
                  >
                    <p
                      className="flex items-center justify-center font-bold"
                      style={{
                        color: "#fff",
                        fontSize: 32,
                        letterSpacing: "-0.03em",
                        borderRight: "1px solid rgba(186, 206, 230, 0.28)",
                      }}
                    >
                      100%
                    </p>
                    <div className="px-4 py-4">
                      <p className="font-semibold" style={{ color: "#fff", fontSize: 15, lineHeight: 1.3 }}>
                        {item.title}
                      </p>
                      <p className="mt-1" style={{ color: "#C9D3E0", fontSize: 14, lineHeight: 1.45 }}>
                        {item.body}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="rounded-md px-5 py-5 sm:px-6" style={{ background: "#19335C", border: "1px solid rgba(160, 186, 220, 0.28)" }}>
              <h3 style={{ color: "#fff", fontSize: 18, fontWeight: 700, lineHeight: 1.3 }}>Locked Down By Design</h3>
              {[
                {
                  label: "Network and identity",
                  body: "Dedicated, isolated network zones, with role and device controls agreed for your GCC.",
                },
                {
                  label: "Physical access",
                  body: "Secure access at the upcoming IT City facility, including biometric controls where verified and required.",
                },
              ].map((row) => (
                <div
                  key={row.label}
                  className="gcc-proof-row items-start py-3.5"
                  style={{ borderTop: "1px solid rgba(186, 206, 230, 0.28)", marginTop: 14 }}
                >
                  <p className="font-semibold" style={{ color: "#fff", fontSize: 14, lineHeight: 1.4 }}>
                    {row.label}
                  </p>
                  <p style={{ color: "#C9D3E0", fontSize: 14, lineHeight: 1.5 }}>{row.body}</p>
                </div>
              ))}

              <h3 className="mt-6" style={{ color: "#fff", fontSize: 18, fontWeight: 700, lineHeight: 1.3 }}>
                Compliance, Matched To Your Scope
              </h3>
              {[
                {
                  label: "Mandatory",
                  body: "Adherence to applicable statutory, regulatory, security and data protection requirements throughout delivery.",
                },
                {
                  label: "Tailored",
                  body: "Alignment with your industry standards, governance frameworks and internal requirements.",
                },
              ].map((row) => (
                <div
                  key={row.label}
                  className="gcc-proof-row items-start py-3.5"
                  style={{ borderTop: "1px solid rgba(186, 206, 230, 0.28)", marginTop: 14 }}
                >
                  <p className="font-semibold" style={{ color: "#fff", fontSize: 14, lineHeight: 1.4 }}>
                    {row.label}
                  </p>
                  <p style={{ color: "#C9D3E0", fontSize: 14, lineHeight: 1.5 }}>{row.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div
            className="gcc-proof-foot mt-8 grid gap-6 pt-6 sm:mt-10"
            style={{ borderTop: "1px solid rgba(186, 206, 230, 0.28)" }}
          >
            <p style={{ color: "#C9D3E0", fontSize: 14, lineHeight: 1.55 }}>
              Before production access, we agree upon data location, audit rights, incident response and continuity. You verify the compliance evidence for your scope.
            </p>
            <div>
              <p className="font-semibold" style={{ color: "#fff", fontSize: 16, lineHeight: 1.3 }}>
                Judge Us On Your Own Numbers
              </p>
              <p className="mt-2" style={{ color: "#C9D3E0", fontSize: 14, lineHeight: 1.55 }}>
                We compare cost and delivery performance against your baseline. Where a specific question needs answering, we run a pilot.
              </p>
            </div>
          </div>
        </div>
      </section>

      <GccFaq />
    </main>
  );
}
