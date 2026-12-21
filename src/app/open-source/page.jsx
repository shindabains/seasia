import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import * as Icon from "../components/customicon";
import Link from "next/link";
import Image from "next/image";
import WhatTheySay from "../components/WhatTheySay";
import InnerBanner from "../components/InnerBanner";
import FeatureList from "../components/FeatureList";
import FlexiCard from "../components/FlexiCard";
import ProvedChips from "../components/ProvedChips";
import TrustedExcellence from "../components/TrustedExcellence";
import Process from "../components/Process";
import FAQAccordion from "../components/FAQAccordion";
import EveryNeed from "../components/EveryNeed";
import InsightsResources from "../components/InsightsResources";
import ProvenResults from "../components/ProvenResults";
import HomePortfolioSection from "../components/HomePortfolioSection";
import {
  chipsData,
  stepsData,
  features,
  features2,
  offerings,
  faqs,
  caseStudiesData,
  needsData,
  whyModernize,
} from "../data/opensource";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
//58
// export const metadata = {
//     title: "Open Source Development Services - Seasia Infotech",
//     description: "Seasia is an Open Source Development services provider company offering expert solutions that enhance efficiency, scalability, and business growth.",
// };

export default function ArtificialIntelligenceConsulting() {
  const openSourceData = [
    {
      category: "Languages & Frameworks",
      items: [
        { name: "", icon: "/images/icons/php.svg" },
        { name: "Python", icon: "/images/icons/python.svg" },
        { name: "JavaScript", icon: "/images/icons/javaScript.svg" },
        { name: "Ruby on Rails", icon: "/images/icons/ruby-on-rails.svg" },
        { name: "Java", icon: "/images/icons/java.svg" },
        { name: ".NET Core", icon: "/images/icons/dotNet.svg" },
      ],
    },
    {
      category: "CMS Platforms",
      items: [
        { name: "WordPress", icon: "/images/icons/wordpress.svg" },
        { name: "Drupal", icon: "/images/icons/drupal.svg" },
        { name: "Joomla", icon: "/images/icons/joomla.svg" },
        { name: "Strapi", icon: "/images/icons/strapi.svg" },
      ],
    },
    {
      category: "E-commerce",
      items: [
        { name: "Magento", icon: "/images/icons/magento.svg" },
        { name: "WooCommerce", icon: "/images/icons/wooCommerce.svg" },
        { name: "OpenCart", icon: "/images/icons/opencart.svg" },
        { name: "PrestaShop", icon: "/images/icons/prestashop.svg" },
      ],
    },
    {
      category: "Databases",
      items: [
        { name: "MySQL", icon: "/images/icons/mySql.svg" },
        { name: "PostgreSQL", icon: "/images/icons/postgresql.svg" },
        { name: "MongoDB", icon: "/images/icons/mongodb.svg" },
        { name: "MariaDB", icon: "/images/icons/mariadb.svg" },
        { name: "Redis", icon: "/images/icons/redis.svg" },
      ],
    },
    {
      category: "DevOps & CI/CD",
      items: [
        { name: "Jenkins", icon: "/images/icons/jenkins.svg" },
        { name: "Docker", icon: "/images/icons/docker.svg" },
        { name: "Kubernetes", icon: "/images/icons/kubernetes.svg" },
        { name: "GitHub Actions", icon: "/images/icons/gitHub-action.svg" },
        { name: "GitLab CI", icon: "/images/icons/gitlab.svg" },
      ],
    },
    {
      category: "Security & Compliance",
      items: [
        { name: "OWASP ZAP", icon: "/images/icons/owaspZap.svg" },
        { name: "SonarQube", icon: "/images/icons/sonarqube.svg" },
        { name: "Vault", icon: "/images/icons/vault.svg" },
      ],
    },
  ];

  return (
    <main>
      <section className={style.bannerBack.base}>
        <div className="container mx-auto h-full flex items-center">
          <InnerBanner
            highlight=""
            title={
              <>
                Custom Open-Source Development to <br />
                <span className="text-primary">
                  {" "}
                  Accelerate Your Digital Transformation
                </span>
              </>
            }
            description="Ready to break free from expensive licensing fees and restrictive vendor lock-in? Seasia Infotech delivers powerful Custom Open-Source Software Development designed to fuel your digital transformation. We engineer secure, scalable, and high-performance solutions that give you full control and ownership of your digital assets."
            buttonText=" Book a Consult "
            buttonIcon={<Icons.BtnArrowBlue />}
            redirectTo="/contact"
          />
        </div>
      </section>

      <section className=" bg-[url('/images/glimpse.webp')] bg-no-repeat bg-position">
        <div className="container mx-auto">
          <TrustedExcellence
            title={"Trusted Excellence"}
            items={[
              "20+ Years in Software Engineering",
              "Trusted by Fortune 500 Clients",
              "ISO 27001 | CMMI Level 5",
            ]}
          />
        </div>
      </section>

      <section
        className="container mx-auto backdrop-blur-lg bg-white/10 py-4 offering-sec my-[80px] relative overflow-visible"
        style={{ boxShadow: "0px 4px 14px 0px #0000000A" }}
      >
        <div className="relative z-10">
          <h2 className="sm:text-center mt-8 px-3 2xl:p-0">
            Open-Source Development Services We Offer
          </h2>
          <p className="sm:text-center px-3 2xl:p-0">
            We offer a comprehensive suite of Open-Source Development Services
            to meet your specific project requirements:
          </p>
          <div
            className={`${style.grid.base}  items-start mt-10 offerings-custom mb-15`}
            style={{ gap: "0" }}
          >
            {offerings.map((offering, index) => {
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
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <div className="text-center mt-2 mb-[80px]">
        <Link href="/contact" className="btn bg-white  btn-outline">
          Start Building Now
          <span className="text-primary">
            <Icons.BtnArrow />
          </span>
        </Link>
      </div>

      <section className="bg-[url('/images/opensource-bg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
        <div className="container mx-auto">
          <div className={`${style.grid.base} items-center`}>
            <div className={`${style.grid.span(4)} p-3 2xl:p-0`}>
              <Icons.Opensource />
              <h2 className="text-white">
                Why Choose Seasia Infotech for Open-Source Development?
              </h2>
            </div>
            <div className={`${style.grid.span(1)} `} />
            <div className={`${style.grid.span(7)}`}>
              <div
                className={`${style.grid.base} items-start mt-6 offerings-odd text-white p-6 backdrop-blur-[35px] bg-[#0F193382] !border-l-0`}
                style={{ gap: "0" }}
              >
                {whyModernize.map((modernize, index) => {
                  const IconComponent = Icons[modernize.iconName];
                  return (
                    <div
                      className={`${style.grid.span(6)} items`}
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
      </section>

      <section className="bg-[url('/images/engagement-bg.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <EveryNeed title="Flexible Engagement Models" items={needsData} />
        <div className="text-center  mt-16">
          <Link href="/contact" className="btn bg-white  btn-outline">
            Schedule Discovery Call
            <span className="text-primary">
              <Icons.BtnArrow />
            </span>
          </Link>
        </div>
      </section>

      <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
        <div className="container mx-auto">
          <div
            className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
              }`}
          >
            <div className={`${style.grid.span(5)} text-white   self-stretch`}>
              <div className="sticky top-[200px] ">
                <h2 className="mb-5">Industry-Specific Open-Source Solutions</h2>
                <Link href="/industries" className="btn bg-white text-black btn-outline">
                  Explore more

                  <span className="text-primary">
                    <Icons.BtnArrow />
                  </span>
                </Link>
              </div>
            </div>
            <div className={`${style.grid.span(7)} text-white sm:ml-40`}>
              <ProvedChips data={chipsData} />
            </div>
          </div>
        </div>
      </section>
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16 pb-0">
        <div className="container mx-auto">
          <div className="flex justify-between">
            <h2>Client Stories & Case Studies </h2>

            <div className=" text-end">
              <Link className="btn btn-lg bg-white  btn-outline  " href={"/case-study"}>
                {" "}
                View More
                <Icons.BtnArrowBlue className={"ms-2"} />
              </Link>
            </div>

          </div>
        </div>
      </section>
      <HomePortfolioSection />
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
        <Process
          title="Our Open-Source Development Process"
          subtitle="Wondering what the process is for custom open-source software development? We follow a proven, agile methodology to ensure success"
          steps={stepsData}
        />
      </section>

      <AOSWrapper>
        <TechStackSection
          title="Technologies & Tools We Work With"
          titleDescription="We work with a wide range of modern technologies to deliver high-quality Enterprise-grade open-source application integration services."
          techStackData={openSourceData}
        />
      </AOSWrapper>

      <section className="bg-[url('/images/cta-bg2.webp')] bg-no-repeat bg-cover bg-fixed py-16 px-3 2xl:px-0">
        <h2 className="text-center text-dark">
          Need Help Choosing the{" "}
          <span className="text-primary mx-2">Right stack?</span>
        </h2>
        <div className="text-center  mt-5">
          <Link href="/contact" className="btn bg-white  btn-outline">
            Talk to an Expert{" "}
            <span className="text-primary">
              <Icons.BtnArrow />
            </span>
          </Link>
        </div>
      </section>
      <section className="cotainer mx-auto ">
        <WhatTheySay />
      </section>
      <section className="container mx-auto ">
        <InsightsResources />
      </section>
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover   py-20 px-3 2xl:px-0">
        <div className="container mx-auto">
          <h2 className="text-center">Frequently asked questions</h2>
          {/* <p className="mt-3 mb-6 sm:text-center sm:max-w-4xl sm:mx-auto">
                        Absolutely. Its scalability, non-blocking I/O, and support for microservices make it perfect for high-performance enterprise applications.
                    </p> */}
          <FAQAccordion faqs={faqs} accordionName="my-accordion-3" />
        </div>
      </section>

      <section className="bg-[url('/images/bg-white.webp')] bg-no-repeat bg-cover bg-fixed py-16 px-3 2xl:px-0">
        <h2 className="text-center text-dark">
          Ready to Build a Powerful
          <span className="text-primary ms-2"> Open-Source Solution?</span>
        </h2>
        <p className="sm:text-center mx-auto max-w-5xl">
          Whether you are launching a new product or modernizing your enterprise
          systems, Seasia Infotech delivers Custom Open-Source Software
          Development that reduces costs, enhances performance, and ensures
          long-term scalability.
        </p>
        <div className="text-center  mt-5">
          <Link href="/contact" className="btn bg-white  btn-outline">
            Talk to Our Experts
            <span className="text-primary">
              <Icons.BtnArrow />
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}
