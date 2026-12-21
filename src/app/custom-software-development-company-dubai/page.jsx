import InnerBanner from "../components/InnerBanner";
import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import Link from "next/link";
import FlexiCard from "../components/FlexiCard";
import CaseStudies from "../components/CaseStudies";
import ProvedChips from "../components/ProvedChips";
import FAQAccordion from "../components/FAQAccordion";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import * as Icons1 from "../data/icons";
import Corevalue2 from "../components/Corevalue2";
import GlobalTrust from "../components/index/GlobaTrust";
import AgileSection from "../components/AgileSection";
import HeroSection from "../components/HeroSection";

const offerings = [
  {
    id: "01",
    title: "Software Product Development",
    description:
      "Thanks to the unmatched experience and expertise of our software developers in Dubai, we can develop an extraordinary software product from scratch in just a few weeks.",
    iconName: "softwareProdDev",
  },
  {
    id: "02",
    title: "Software Integration",
    description:
      "Our software development company in UAE offers effortless integration with your existing systems. We help maximize productivity by ensuring all the components of your software work together seamlessly. ",
    iconName: "softwareIntegration",
  },
  {
    id: "03",
    title: "Custom CRM Development",
    description:
      "Get powerful, custom CRM systems developed for your company from the best software company in Dubai to supercharge your sales and marketing efforts. ",
    iconName: "customCrmDev",
  },
  {
    id: "04",
    title: "ERP Software Development",
    description:
      "As a top ERP software development company in Dubai, we put every single core function your enterprise requires into a comprehensive ERP software solution. ",
    iconName: "eprSoftwareDev",
  },
  {
    id: "05",
    title: "Software Consulting",
    description:
      "With a combined experience of over 30 years, we understand your needs perfectly to guide you through the process of software development for maximum efficiency. ",
    iconName: "softwareConsult",
  },
  {
    id: "06",
    title: "Custom Software Development",
    description:
      "We are the #1 custom software development company in Dubai for a reason. We develop custom software solutions that fully support your business operations, allowing you to focus on more important tasks. ",
    iconName: "customSoftwareDev",
  },

  {
    id: "07",
    title: "AI Software Development ",
    description:
      "Our expertise includes offering AI-powered software development to deliver unparalleled software solutions, faster! ",
    iconName: "aiSoftwareDev",
  },

  {
    id: "08",
    title: "API Development Services ",
    description:
      "We can build well-documented and reliable APIs for important elements in your software to facilitate smoother integrations whenever required.",
    iconName: "apiDev",
  },
];

const chipsDataDev = [
  {
    title: "Project Requirements Analysis",
    description:
      "The process starts with getting a thorough understanding of your expectations to freeze the requirements. We set up realistic milestones for each important step to track progress accurately. ",
  },
  {
    title: "UI/UX Design",
    description:
      "User interface and user experience design is among the most important steps in the software development process as it determines the complete flow of your software product.",
  },
  {
    title: "Development & Testing",
    description:
      "As soon as we’ve settled on the design elements, the next step is to develop an MVP version of the software. We scale the MVP gradually to get to the final software product, and then thoroughly test it to get it ready for the launch!",
  },
  {
    title: "Maintenance & Optimization",
    description:
      "Our job doesn’t just end at launch, in fact, the launch marks the beginning of the next phase. We back our software development services in Dubai with post-launch support and ongoing maintenance.",
  },
];

const chipsData = [
  {
    title: "Retail & eCommerce",
    description:
      "Build next-gen trade platforms, mobile commerce for GCC markets, multilingual UX (Arabic/English), integrated with UAE payment gateways and loyalty ecosystems to tap the region’s retail boom.",
  },
  {
    title: "Banking, Financial Services & Insurance (BFSI)",
    description:
      "Deliver compliant fintech and InsurTech platforms designed for Middle-East regulation (eGovernment, Sharia-finance), secure data-flows, digital onboarding, and accelerated time-to-market in UAE free-zones.",
  },
  {
    title: "Healthcare",
    description:
      "Develop solutions tuned for UAE healthcare systems: tele-health portals, smart hospital workflows, patient-analytics dashboards, complying with HIPAA-style and local data-protection mandates.",
  },
  {
    title: "Manufacturing & Industrial",
    description:
      "Enable smart-factory transformation in UAE industrial hubs: IoT integrations, real-time operations dashboards, predictive maintenance and Arabic/English reporting for cross-border supply chains.",
  },
  {
    title: "Logistics & Supply Chain",
    description:
      "Create software for GCC logistics networks: port/airport link-ups (Dubai, Jebel Ali), fleet monitoring, real-time tracking, customs & trade-compliance modules, and regional-time zone readiness",
  },
  {
    title: "Real Estate & PropTech",
    description:
      "Build property-management platforms for Dubai’s dynamic market: tenant-portals, Arabic/English UI, smart-building sensor integration, investment-analytics dashboards aligned with UAE real-estate regulation.",
  },
  {
    title: "EdTech & Education",
    description:
      "Provide adaptive learning systems for GCC schools/universities: bilingual (Arabic/English) user-interfaces, smart analytics for student outcome monitoring, mobile apps tuned to the region’s e-learning shift.",
  },
];

const faqDubai = [
  {
    id: "faq-dubai-1",
    question: "Why choose a software development company in Dubai?",
    answer:
      "Choosing a software development company in Dubai gives you access to world-class infrastructure, a booming business environment, and a rich talent pool — all the elements that ensure high-quality, scalable software solutions.",
  },
  {
    id: "faq-dubai-2",
    question: "How long will it take to develop my app in Dubai?",
    answer:
      "Timelines for app development vary significantly based on your project’s complexity and scope. With Seasia Infotech, agile processes are used so that we can deliver powerful and efficient solutions within the agreed deadlines.",
  },
  {
    id: "faq-dubai-3",
    question:
      "Should I opt for a mobile app or a web app for my project in Dubai?",
    answer:
      "That choice depends on your target audience, functionality needs, and budget. Our consulting services are available to guide you in selecting the most impactful solution for your business.",
  },
  {
    id: "faq-dubai-4",
    question: "What is your post-launch support and maintenance policy?",
    answer:
      "We offer continuous support and proactive maintenance services after launch to ensure your software remains secure, efficient, and up to date over time.",
  },
  {
    id: "faq-dubai-5",
    question: "How much does it cost to develop a software product in Dubai?",
    answer:
      "The cost varies depending on the exact requirements, features, and complexity of the project. You can get in touch with us to explore our transparent pricing models, and we’ll help you find a solution that matches your budget.",
  },
  {
    id: "faq-dubai-6",
    question: "What is the software development process you follow in Dubai?",
    answer:
      "Our process typically includes requirements analysis, UI/UX design, development, testing, deployment, and post-launch support. This ensures optimal quality and performance for every project we deliver.",
  },
  {
    id: "faq-dubai-7",
    question:
      "Which development methodologies do you use for software projects in Dubai?",
    answer:
      "We use the Seasia Agile Model (SAM), as well as other methodologies suited to each project’s needs. This allows us to iterate quickly, adapt to changes, and deliver seamless outcomes.",
  },
  {
    id: "faq-dubai-8",
    question:
      "How do I choose the best offshore software development company in Dubai for my business needs?",
    answer:
      "You should evaluate potential partners on their technical expertise, industry experience, engagement model, and communication practices. At Seasia, we combine domain expertise, modern technology, and client-centric engagement to deliver innovative, high-quality solutions.",
  },
  {
    id: "faq-dubai-9",
    question:
      "What sets Seasia apart as a leading custom software development company in Dubai, UAE?",
    answer:
      "Seasia Infotech combines deep domain know-how, advanced tech capabilities, and a strong commitment to client success. We deliver secure, scalable, and future-ready software solutions tailored to your needs with a transparent and collaborative approach.",
  },
];

const corevalue2 = [
  {
    icon: Icons1.GDPR,
    title: "GDPR",
    description:
      "For businesses that interact with European customers, we ensure user privacy, transparency, and secure data handling by complying with GDPR.",
  },
  {
    icon: Icons1.GDPR,
    title: "Dubai Electronic Security Center",
    description:
      "Aligning our development practices with DESC regulations is an effective way of helping companies maintain digital resilience while ensuring that software meets Dubai's cybersecurity standards.",
  },
  {
    icon: Icons1.GDPR,
    title: "National Cybersecurity Strategy ",
    description:
      "We make sure every cyber threat is incapable of disrupting your business continuity or resilience by incorporating the UAE's National Cybersecurity Strategy principles.",
  },
  {
    icon: Icons1.GDPR,
    title: "PCI-DSS",
    description:
      "Fintech software solutions are most susceptible to cyberattacks, therefore, we ensure the security of transactions and user information by complying with PCI-DSS.",
  },
  {
    icon: Icons1.GDPR,
    title: " HIPAA",
    description:
      "Likewise, to ensure security, efficiency, and transparency within the healthcare industry, we follow HIPAA compliance requirements and UAE healthcare data laws.",
  },
  {
    icon: Icons1.GDPR,
    title: "ISR",
    description:
      "We secure our processes further by implementing Dubai's information Security Regulation requirements and compliance with other local regulations",
  },
];

export default function SoftwareDevelopmentDubai() {
  return (
    <main>
      <style>{`
          main a.interlink-link[href*="software-development-services"] {
            color: #f0b429 !important;
          }
      `}</style>
      <HeroSection
        imageSrc="/images/software-dubai.png"
        title={`A Custom Software Development Company in <span class='text-primary'> Dubai You Can Trust</span>`}
        paragraph={
          <>
            Seasia Infotech is a top-rated custom software development company in Dubai, UAE, best known for our reliable and secure software development services.
          </>
        }
        paragraph1=""
        buttonText="Let’s Get Talking"
        buttonLink="/contact"
        paddingY="2xl:py-7 py-16"
      />
      <section data-scroll-section className="bg-white py-16 pb-4">
              <div className="container mx-auto">
                <h2 className="text-black text-center mb-5 max-sm:px-10">
                  Partnership we’re Proud of
                </h2>
                <p className="max-w-5xl text-center mx-auto mb-5 max-sm:px-8">
                  Over the years, Seasia has helped several industry leaders across
                  the globe extend their development. Our technical expertise and
                  flexibility make outsourcing a breeze, enabling our partners to
                  deliver better.
                </p>
                <GlobalTrust />
              </div>
            </section>

      <section className="relative bg-[url('/images/dubaiExperienceBg-new.jpg')] bg-no-repeat bg-cover bg-center max-sm:pb-[40px] py-12 md:py-36 px-4 md:px-10 lg:px-20">
        <div className="container mx-auto relative z-10 flex flex-col-reverse md:flex-row items-center gap-10 ">
          {/* Left Image (Person) */}
          <div className="w-full lg:w-1/3 flex justify-center">
            <img
              src="/images/dubaiImg.svg"
              alt="Dubai Leader"
              className=" relative lg:absolute lg:-bottom-[104px] max-w-xs lg:max-w-sm"
            />
          </div>

          {/* Right Content */}
          <div className="w-full lg:w-2/3">
            <h2 className="text-white text-3xl md:text-4xl font-semibold leading-tight">
              Proven Experience <br /> Working with Many Dubai Leaders
            </h2>

            <p className="text-white opacity-90 mt-4 max-w-lg">
             Having worked with some of the most reputed and well-known visionary leaders in Dubai, we know what it takes to deliver world-class software development services in Dubai!
            </p>
          </div>
        </div>
      </section>

      <div
        className="bg-[url('/images/offeringbg.webp')]  bg-cover "
        style={{ backgroundPosition: "center" }}
      >
        <section
          className="container mx-auto backdrop-blur-lg   bg-white/10 -mt-10 py-16"
          style={{ backdropFilter: "blur(17.5px" }}
        >
          <h2 className="text-center mt-8 px-3 2xl:p-20 mb-3 ">
            Our Comprehensive Suite of
            All Things Software Development in Dubai
          </h2>
          <p className="text-center max-sm:px-8">
            Our expert software developers in Dubai have all the knowledge and
            the ultimate skillset it takes to deliver top-notch software
            development services in the region.<br/> The range of services we offer
            makes us the go to software development company in Dubai for many. 
          </p>
          <div
            className={`${style.grid.base}  items-start mt-10 offerings-custom 2xl:px-16`}
            style={{ gap: "0" }}
          >
            {offerings.map((offering) => {
              const IconComponent = Icons[offering.iconName];
              return (
                <div
                  className={`${style.grid.span(4)} items`}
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
        </section>
        <div className={style.spacer.base}></div>
      </div>

      <section className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
        <div className="container mx-auto">
          <div className="bg-[#00000066] backdrop-blur-lg shadow-2xl bg-black/10 px-3 2xl:p-20">
            <h2 className="text-center text-white">
              More reasons to choose Seasia Infotech as <br /> your Dubai
              software development partner
            </h2>
            <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
              <div className={`${style.grid.span(3)} text-white legacy-item`}>
                <FlexiCard
                  title={""}
                  description={
                    <>
                      {" "}
                      <span className="font-[600]">
                        Hands-on Experience -
                      </span>{" "}
                      Our experience of delivering over 5000 successful projects
                      to a global clientele comes in handy while working on even
                      the most complex software solutions.
                    </>
                  }
                  icon={<Icons.handsOn />}
                />
              </div>

              <div className={`${style.grid.span(3)} text-white legacy-item`}>
                <FlexiCard
                  title={""}
                  description={
                    <>
                      <span className="font-[600]">
                        Complete Transparency -
                      </span>
                      We do not only promise 100% transparency, but it’s also
                      actually at the heart of everything we do. The team keeps
                      you updated on every tiny detail to ensure we are always
                      on the same page.
                    </>
                  }
                  icon={<Icons.completeTranspancy />}
                />
              </div>

              <div
                className={`${style.grid.span(3)} text-white legacy-item border-r border-r-[#434343]`}
              >
                <FlexiCard
                  title={""}
                  description={
                    <>
                      <span className="font-[600]">
                        Dedicated Team of Experts -
                      </span>
                      Our software development experts in Dubai take care of
                      every crucial aspect of the SDLC to deliver full-fledged,
                      high-end business solutions in the least possible time.
                    </>
                  }
                  icon={<Icons.dedicatedTeam />}
                />
              </div>
              <div className={`${style.grid.span(3)} text-white legacy-item`}>
                <FlexiCard
                  title={""}
                  description={
                    <>
                      <span className="font-[600]">
                        Engagement Models that Suit You -
                      </span>
                      Our flexible, fully personalized engagement models enable
                      us to match the scale and size of your business with
                      unmatched ease and precision.
                    </>
                  }
                  icon={<Icons.engagementModal />}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <AgileSection
        image="/images/agileDubai.png"
        btnText="Request a Quote"
        title="Let Seasia Infotech Be Your Custom Software Development "
        highlight="Company of Choice in Dubai"
        description="We offer the best software development services in Dubai by prioritizing quality over everything else."
        description2=""
        features={[
          "We can come up with a customized solution for every need.",
          "Our software solutions are fully compliant with UAE’s data security standards.",
          "We follow the most stringent security measures to prevent even the slightest possibility of breach.",
          "When you choose us, you NEVER have to worry about hidden costs. Transparent pricing, always!",
        ]}
      />

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16 pb-5">
        <div className="container mx-auto flex flex-col md:grid md:grid-cols-2 max-md:text-left max-md:px-8">
          <div>
            <h2>Real Stories, Real Impact</h2>
            <p>
              How Seasia offers services such as technology consulting, custom
              software development, and more to further enhance efficiencies in
              businesses across several sectors.
            </p>
          </div>
          <div className=" text-left md:text-end max-md:mt-5">
            <Link className="btn btn-lg bg-white btn-outline" href="/case-study">
              {" "}
              View More
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover bg-fixed py-20">
        <CaseStudies title="" />
      </section>

      <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
        <div className="container mx-auto">
          <div
            className={`${style.grid.base} ${
              chipsData.length > 3 ? "items-start" : "items-center"
            }`}
          >
            <div className={`${style.grid.span(5)} text-white self-stretch`}>
              <div className="sticky top-[200px] px-4">
                <h2>We Have Just the</h2>
                <h2>Perfect Software</h2>
                <h2>Solution for Every </h2>
                <h2>Industry in Dubai </h2>
                <p>
                  As a leading custom software development company in Dubai, we
                  build well-researched solutions for your clients across a
                  plethora of industries.
                </p>
                <Link
                  className="btn btn-lg bg-white  btn-outline text-[#2C2C2C] mt-6 "
                  href={"/industries"}
                >
                  {" "}
                  View More Industries
                  <Icons.BtnArrowBlue
                    className={"ms-2 [&_path]:fill-[#337BFF]"}
                  />
                </Link>
              </div>
            </div>

            <div className={`${style.grid.span(7)} text-white `}>
              <ProvedChips data={chipsData} />
            </div>
          </div>
        </div>
      </section>

       <section className=" px-3 2xl:px-0 bg-white">
        <div className="container mx-auto  py-16 sm:py-25 items-center">
          <h2 className="font-bold sm:max-w-[85%] text-center sm:mx-auto sm:mb-3">
            Data Security and Cybersecurity <br /> Compliance We Adhere to Drive
            Maximum Impact
          </h2>
          <p className="text-center mb-10">
            We understand that it is crucial we adhere to essential compliance
            and regulations pertaining to software development in Dubai.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {corevalue2.map((item, index) => (
        <Corevalue2 maxwidth="auto" key={index} {...item} />
      ))}
    </div>
        </div>
      </section>

      <section
        className="relative bg-[url('/images/darkknightBuild.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3"
      >
        <div className="z-10 container mx-auto">
          <div
            className={`${style.grid.base} ${
              chipsData.length > 3 ? "items-start" : "items-center"
            }`}
          >
            <div
              className={`${style.grid.span(5)} text-white self-stretch mt-20
    px-3`}
            >
              <div className="sticky top-[200px] px-4">
                <h2>Our Development</h2>
                <h2>Approach Has Stood</h2>
                <h2>the Test of Time</h2>

                <p className="mt-4">
                  Counted among the best custom software development companies
                  in Dubai, we have designed our development approach carefully
                  to deliver robust software solutions while maintaining
                  industry standards.
                </p>
              </div>
            </div>

            <div
              className={`${style.grid.span(7)} text-white backdrop-blur-lg shadow-2xl bg-[rgba(15,25,51,0.51)] py-20 px-0 max-sm:pt-0`}
            >
              <ProvedChips data={chipsDataDev} />
            </div>
          </div>
        </div>
      </section>

     

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover   py-20 px-3 2xl:px-0">
        <div className="container mx-auto">
          <h2 className="text-center">Frequently asked questions</h2>
          <FAQAccordion faqs={faqDubai} accordionName="my-accordion-3" />
        
        </div>
      </section>

      <section className="cotainer mx-auto ">
        <WhatTheySay />
      </section>

      <section className="container mx-auto ">
        <InsightsResources />
      </section>
    </main>
  );
}
