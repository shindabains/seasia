// export const metadata = {
//   title: "UI UX Design Services",
//   description: "Learn more about our cloud transformation services",
// };

import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import Link from "next/link";
import Image from "next/image";
import InnerBanner from "../components/InnerBanner";
import FlexiCard from "../components/FlexiCard";
import FAQAccordion from "../components/FAQAccordion";
import TrustedExcellence from "../components/TrustedExcellence";
import ProvedChips from "../components/ProvedChips";
import ProvenResults from "../components/ProvenResults";
import HomePortfolioSection from "../components/HomePortfolioSection";
import Process from "../components/Process";
import EveryNeed from "../components/EveryNeed";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";

import TechStackSection from "../components/TechStackSection";
import AOSWrapper from "../components/AOSWrapper";

// -------- We Offer Boxes data --------
const offerings = [
  {
    id: "134334",
    iconName: "UserResearch",
    title: "User Research & Persona Development",
    description:
      "Backed by UX research & strategy to understand audience needs.",
  },
  {
    id: "13634",
    iconName: "UIUXWireframe",
    title: "Wireframing & Prototyping",
    description: "Test user flows with interactive prototypes.",
  },
  {
    id: "13s634",
    iconName: "DotnetDesign",
    title: "UI Design & Visual Branding",
    description: "Create consistent, on-brand experiences.",
  },
  {
    id: "13sws634",
    iconName: "UxStrategy",
    title: "UX Strategy & Information Architecture",
    description: "Streamline workflows for clarity and conversion.",
  },
  {
    id: "13swsss634",
    iconName: "UXAudit",
    title: "UX/UI Audits & Consulting",
    description:
      "Identify gaps, improve usability, and provide expert guidance to enhance overall product experience.",
  },

  {
    id: "13swsss63s4",
    iconName: "UIAdaptiveDesign",
    title: "Responsive & Adaptive Design",
    description:
      "Optimized for web, mobile, and cross-platform UI UX design for apps and websites.",
  },

  {
    id: "13swsss63d4",
    iconName: "UxUsability",
    title: "Usability Testing & Iteration",
    description: "Refine designs for higher satisfaction.",
  },

  {
    id: "13swsss63w4",
    iconName: "UxDesignSystem",
    title: "Design Systems",
    description: "Scalable style guides for consistent product design.",
  },
];

// --------- Why Section data --------
const whyModernize = [
  {
    id: "1",
    iconName: "UiHumanCentred",
    title: "Human-Centred Approach -",
    description: "Every design starts with real user insights.",
    link: "#",
  },
  {
    id: "2",
    iconName: "UXEndToEnd",
    title: "End-to-End Design Process - ",
    description: "From research to usability testing and handoff.",
    link: "#",
  },
];

const whyModernize2 = [
  {
    id: "1",
    iconName: "UICrossIndustry",
    title: "Cross-Industry Expertise - ",
    description: "Healthcare, fintech, e-commerce, education, and more.",
    link: "#",
  },
  {
    id: "2",
    iconName: "DotnetHire",
    title: "Certified Designers - ",
    description: "Skilled in modern design tools.",
    link: "#",
  },
  {
    id: "3",
    iconName: "UiProvenResult",
    title: "Proven Results - ",
    description: "Improved customer engagement, retention, and ROI.",
    link: "#",
  },
];

// --------- Book a Free Consultation data --------
const needsData = [
  {
    heading: "Design Sprint & Prototyping",
    sections: [
      {
        badge: "Ideal For",
        text: "Startups validating product ideas",
      },
      {
        badge: "What's Included",
        text: "Clickable mockups, user testing",
      },
    ],
  },
  {
    heading: "Full-Cycle UI/UX Design",
    sections: [
      {
        badge: "Ideal For",
        text: "Businesses needing end-to-end design",
      },
      {
        badge: "What's Included",
        text: "Research, UI, usability testing, handoff",
      },
    ],
  },
  {
    heading: "Dedicated Design Teams",
    sections: [
      {
        badge: "Ideal For",
        text: "Enterprises scaling design",
      },
      {
        badge: "What's Included",
        text: "Embedded UI/UX designers",
      },
    ],
  },
  {
    heading: "Usability Audit & Redesign",
    sections: [
      {
        badge: "Ideal For",
        text: "Businesses upgrading existing apps/websites",
      },
      {
        badge: "What's Included",
        text: "UX evaluation, design refresh",
      },
    ],
  },
];

// -------- Industry Section data --------
const chipsData = [
  {
    title: "Healthcare",
    description:
      "HIPAA-compliant patient portals and telemedicine apps designed by an accessibility-focused UX design company.",
  },
  {
    title: "FinTech",
    description: "Intuitive dashboards and mobile banking apps.",
  },
  {
    title: "E-commerce & Retail",
    description:
      "Optimized checkout flows, and personalized shopping powered by UI UX services with design system creation.",
  },
  {
    title: "EdTech",
    description: "Interactive learning platforms and gamified experiences.",
  },
];

// --------- Client Stories data --------
const caseStudiesData = [
  {
    title: "Fintech",
    points: [
      "Seasia designed an intuitive dashboard for a European fintech company, integrating AI-driven UI/UX solutions and responsive design. Consequently, transactions became 30% faster, and customer adoption increased by 50%",
    ],
  },
  {
    title: "Healthcare",
    points: [
      "A U.S.-based healthcare startup partnered with Seasia for a patient engagement platform. By introducing user experience design services and HIPAA-compliant dashboards, appointment flows improved, patient satisfaction rose 40%, and no-shows decreased by 25%.",
    ],
  },
  {
    title: "E-commerce",
    points: [
      "An e-commerce retailer engaged Seasia to revamp their checkout journey. With UX strategy, information architecture, and affordable UI/UX design services for mobile apps, checkout time dropped 35%, cart abandonment reduced, and conversions rose 22%.",
    ],
  },
];

// --------- Process Section data --------
const stepsData = [
  {
    icon: Icons.DiscoveryPlanning,
    title: "Discovery & Research",
    description: "Stakeholder interviews, competitor analysis, personas.",
  },
  {
    icon: Icons.UIUXWireframe,
    title: "Wireframing & Prototyping",
    description: "Test early concepts and user flows.",
  },
  {
    icon: Icons.DotnetDesign,
    title: "UI Design & Branding",
    description: "Apply consistent design systems.",
  },
  {
    icon: Icons.UxUsability,
    title: "Usability Testing",
    description: "Validate with real users.",
  },
  {
    icon: Icons.UxHandoff,
    title: "Developer Handoff",
    description: "Provide assets and design systems.",
  },
  {
    icon: Icons.UIPostLaunch,
    title: "Post-Launch Iteration",
    description: "Continuous UX optimization.",
  },
];

// -------- Tech Stack Section data --------
const techStackElocationData = [
  {
    category: "Design & Prototyping",
    items: [
      { name: "Figma", icon: "/images/icons/figma.svg" },
      { name: "InVision", icon: "/images/icons/invision.svg" },
      { name: "Marvel", icon: "/images/icons/marvel.svg" },
      { name: "ProtoPie", icon: "/images/icons/protopie.svg" },
    ],
  },
  {
    category: "Collaboration",
    items: [
      { name: "Miro", icon: "/images/icons/miro.svg" },
      { name: "Notion", icon: "/images/icons/notion.svg" },
      { name: "FigJam", icon: "/images/icons/figma.svg" },
      { name: "Docker", icon: "/images/icons/docker.svg" },
    ],
  },
  {
    category: "Accessibility Compliance",
    items: [
      { name: "WCAG 2.1", icon: "/images/icons/wcag.svg" },
      { name: "ADA standards", icon: "/images/icons/ada.svg" },
    ],
  },
  {
    category: "Frontend Readiness",
    items: [
      { name: "React.js", icon: "/images/icons/react-native.svg" },
      { name: "Angular", icon: "/images/icons/angular.svg" },
      { name: "Vue.js", icon: "/images/icons/vue.svg" },
      { name: "Next JS", icon: "/images/icons/nextjs.svg" },
    ],
  },
];


// -------- FAQ data --------
const faqs = [
  {
    question: "What are the best UI UX design services for mobile apps?",
    answer:
      "The best choice is affordable UI UX design services for mobile apps that focus on responsive, user-friendly experiences.",
  },
  {
    question: "How much does UI UX design cost for a website?",
    answer:
      "The cost of UI UX design for a website depends on complexity, features, and customization needs. Basic websites may start from $2,000, while more advanced designs with custom workflows and integrations can go beyond $15,000.",
  },
  {
    question: "Which company provides AI-powered UI UX design solutions?",
    answer:
      "Several companies now integrate AI into UI UX design. Agencies like IDEO, Frog Design, and specialized AI-driven firms leverage tools such as predictive analytics, personalization engines, and automated design systems to deliver smarter solutions.",
  },
  {
    question: "Can you redesign my existing website with better UX?",
    answer:
      "Yes, existing websites can be redesigned with a strong UX focus. The process involves auditing the current site, identifying usability issues, improving navigation, enhancing visual appeal, and ensuring accessibility to provide a seamless experience.",
  },
  {
    question: "What is the process of professional UI UX design?",
    answer:
      "A professional UI UX design process includes research & discovery, wireframing, prototyping, user testing, visual design, development collaboration, and post-launch optimization. This ensures the design aligns with business goals and user needs.",
  },
  {
    question: "How do I find the top UI UX design agency for startups?",
    answer:
      "To find the right agency, evaluate their portfolio, expertise in startup-focused solutions, client testimonials, pricing, and ability to scale with your business. Agencies with agile workflows and startup experience are the best fit.",
  },
  {
    question: "Why is AI important in modern UI UX design?",
    answer:
      "AI enhances UI UX design by enabling personalization, predictive user journeys, automated design testing, and data-driven insights. This creates more intuitive interfaces that adapt to user behavior in real-time.",
  },
  {
    question: "Can UI UX services improve customer retention for e-commerce?",
    answer:
      "Yes, effective UI UX services can significantly improve e-commerce retention by offering smooth navigation, personalized recommendations, faster checkout, mobile optimization, and trust-building visual elements.",
  },
];

// ------------------------------------ Main Content ------------------------------------
export default function uiuxDesignService() {
  return (
    <main>
      {/* --------- Banner Section --------- */}
      <section className={style.bannerBack.base}>
        <div className="container mx-auto h-full flex items-center">
          <InnerBanner
            title={
              <>
                Elevate Digital
                <br className="hidden lg:block" />
                Journeys with Seasia’s <br className="hidden lg:block" />
                <span className="text-[#337BFF]">UI/UX Expertise</span>
              </>
            }
            highlight=""
            description={
              <>
                Seasia Infotech helps startups and enterprises craft intuitive,
                scalable, and human-centered digital experiences. Our UI UX
                design services blend creativity with strategy to deliver
                products that engage users and accelerate business growth.
                Whether you’re launching an MVP or modernizing enterprise
                platforms, our approach ensures every interaction feels
                effortless and meaningful.
              </>
            }
            buttonText="Book UI/UX Consultation"
            buttonIcon={<Icons.BtnArrowBlue />}
            redirectTo="/contact"
          />
        </div>
      </section>

      {/* --------- Trusted Excellence Section --------- */}
      <section className=" bg-[url('/images/glimpse.webp')] bg-no-repeat bg-position">
        <div className="container mx-auto">
          <TrustedExcellence
            title={"Trusted Excellence"}
            items={[
              "300+ Design Projects Completed",
              "Clients in 30+ Countries",
              "ISO 27001 | CMMI Level 5 | GoodFirms Top-Rated",
            ]}
          />
        </div>
      </section>

      {/* --------- Offerings Section --------- */}
      <div
        className="bg-[url('/images/offeringbg.webp')]  bg-cover"
        style={{ backgroundPosition: "center" }}
      >
        <section
          className="container mx-auto backdrop-blur-lg  bg-white/10 -mt-10 py-16"
          style={{ backdropFilter: "blur(17.5px" }}
        >
          <h2 className="2xl:text-center mt-8 px-3 2xl:p-0">
            Services We Offer
          </h2>
          <div
            className={`${style.grid.base}  items-start mt-10 offerings-custom 2xl:px-16`}
            style={{ gap: "0" }}
          >
            {offerings.map((offering, index) => {
              const IconComponent = Icons[offering.iconName];
              return (
                <div
                  className={`${style.grid.span(
                    4
                  )} nth-last-[3n]:!border-b-[#cdcdcd] nth-last-[3]:!border-b items`}
                  key={offering.id}
                >
                  <FlexiCard
                    title={offering.title}
                    description={offering.description}
                    icon={<IconComponent />}
                    iconPosition="left"
                  ></FlexiCard>
                </div>
              );
            })}
          </div>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Let’s Discuss
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </section>
      </div>

      {/* --------- Why Choose Us Section --------- */}
      <section className="bg-[url('/images/whyimg-microsoftImg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
        <div className="container mx-auto">
          <div className={`${style.grid.base} items-center`}>
            <div className={`${style.grid.span(4)} p-3 2xl:p-0`}>
              <Icons.UiUxWhyIcon />
              <h2 className="text-white">
                Why Choose Seasia Infotech for UI/UX Design?
              </h2>
            </div>
            {/* <div className={`${style.grid.span(1)} `} /> */}
            <div className={`${style.grid.span(8)}`}>
              <div className="md:flex items-center mt-6 !border-l-0 offerings-odd min-w-[fit-content] bg-[#0F193382] text-white p-10 backdrop-blur-md ">
                <div className={`items-start `} style={{ gap: "0" }}>
                  {whyModernize.map((modernize, index) => {
                    const IconComponent = Icons[modernize.iconName];
                    return (
                      <div
                        className={`items !border-b  !pl-4 !border-r-0 !border-[#CDCDCD] last:md:!border-b-0 block`}
                        key={index}
                      >
                        <FlexiCard
                          title={modernize.title}
                          description={modernize.description}
                          icon={<IconComponent />}
                          iconPosition="left"
                        />
                      </div>
                    );
                  })}
                </div>

                <div className={`items-start`} style={{ gap: "0" }}>
                  {whyModernize2.map((modernize, index) => {
                    const IconComponent = Icons[modernize.iconName];
                    return (
                      <div
                        className={`items !border-b  !pl-4 md:pl-[60px] !border-r-0 md:!border-l !border-[#CDCDCD] last:!border-b-0 block`}
                        key={index}
                      >
                        <FlexiCard
                          title={modernize.title}
                          description={modernize.description}
                          icon={<IconComponent />}
                          iconPosition="left"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------  Flexible Engagement  --------- */}
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <EveryNeed
          title="Flexible Engagement Models"
          subtitle=""
          items={needsData}
        />

        <div className="text-center mt-15">
          <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
            {" "}
            Book a Design Workshop
            <Icons.BtnArrowBlue className={"ms-2"} />
          </Link>
        </div>
      </section>

      {/* ---------   Industry Specific  --------- */}
      <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/AI-ML-Industry-img.webp')] bg-cover bg-no-repeat bg-left bg-fixed py-0 px-3">
        <div className="container mx-auto">
          <div
            className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
              }`}
          >
            <div
              className={`${style.grid.span(5)} text-white self-stretch py-20`}
            >
              <div className="sticky top-[200px]">
                <h2 className="mb-5 lg:pe-18 lg:me-10 lg:max-w-[500px]">
                  Industry-Specific UI/UX Solutions
                </h2>
                <Link href="/industries" className="btn bg-white text-black btn-outline">
                  Explore more

                  <span className="text-primary">
                    <Icons.BtnArrow />
                  </span>
                </Link>
              </div>
            </div>
            <div
              className={`${style.grid.span(7)} text-white bg-[#1B1B1B] p-20`}
            >
              <ProvedChips data={chipsData} />
            </div>
          </div>c
        </div>
      </section>

      {/* ---------- Client Stories ----------- */}
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat custom-aimlpage-clientsec bg-cover bg-fixed py-20">
        <ProvenResults
          title="Client Stories & Case Studies"
          desc=""
          linkText="Discover UI/UX case Studies"
          linkHref="/case-studies"
          caseStudies={caseStudiesData}
        />
      </section>

      {/* ---------- Case Study Section ----------- */}
      <HomePortfolioSection />

      {/* ---------- Process Section -------- */}
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
        <Process
          title={<> Our UI/UX Design Process</>}
          subtitle=""
          steps={stepsData}
        />
      </section>

      {/* ---------- Technologies & Tools Section -------- */}

      <AOSWrapper className="py-20">
        <TechStackSection
          title="Design Tools & Technologies"
          techStackData={techStackElocationData}
        />
      </AOSWrapper>

      {/* ----------- Need Help Section ---------- */}
      {/* <section className="py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Find the{" "}
            <span className="text-primary"> Perfect Microsoft Stack </span> for
            Your Needs
          </h2>

          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={""}>
              {" "}
              Request a Free AI/ML Tech Advisory{" "}
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section> */}

      {/* ----------- What They Say Section ---------- */}
      <section className="cotainer mx-auto ">
        <WhatTheySay />
      </section>

      {/* ----------- Insights Section ---------- */}
      <section className="container mx-auto ">
        <InsightsResources />
      </section>

      {/* ----------- FAQ Section ---------- */}
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover   py-20 px-3 2xl:px-0">
        <div className="container mx-auto">
          <h2 className="text-center">Frequently asked questions</h2>
          <div className="mt-6">
            <FAQAccordion faqs={faqs} accordionName="my-accordion-3" />
          </div>
        </div>
      </section>

      {/* ----------- Talk to Expert Section ---------- */}
      <section className="py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Ready to Transform Your Digital Experience with Seasia’s{" "}
            <span className="text-primary"> UI/UX Design Services?</span>
          </h2>
          <p className="mt-5 mb-5 w-full 2xl:w-[75%] mx-auto">
            From MVPs to enterprise platforms, our UI UX agency delivers
            engaging, intuitive, and scalable solutions.
          </p>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Talk to Our UI/UX Experts{" "}
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
