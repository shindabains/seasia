import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import Link from "next/link";
import Image from "next/image";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import InnerBanner from "../components/InnerBanner";
import FlexiCard from "../components/FlexiCard";
import TrustedExcellence from "../components/TrustedExcellence";
import FAQAccordion from "../components/FAQAccordion";
import ProvedChips from "../components/ProvedChips";
import ProvenResults from "../components/ProvenResults";
import HomePortfolioSection from "../components/HomePortfolioSection";
import Process from '../components/Process';
import FeatureList from "../components/FeatureList";
import EveryNeed from "../components/EveryNeed";
import * as dataIcons from "../data/icon-shav";
// export const metadata = {
//   title: "DataOps Services | Enterprise Data Governance Solutions",
//   description: "Optimize data pipelines with expert DataOps Services and Enterprise Data Governance Solutions to ensure quality, security, and seamless integration.",
// };
//8page
import {
  chipsData,
  caseStudiesData,
  stepsData,
  engagementData,
  keyHighlight,
  features,
  offerings,
  faqs, whyCloudSecurity,
  needsData,
} from "../data/application-data"
export default function aiCognitiveTechnologies() {
  return (
    <main>
      <section className={style.bannerBack.base}>
        <div className="container mx-auto h-full flex items-center">
          <InnerBanner
            highlight=" "
            title={
              <>
                Future-Ready Enterprise
                <span className="text-primary mx-3">
                  Application Development Services
                </span>
                for Digital-First Businesses
              </>
            }
            description="Build scalable, secure, and modern enterprise applications that accelerate digital transformation, improve operational efficiency, and unlock new business value."
            buttonText="Talk with Experts Now"
            buttonIcon={<Icons.BtnArrowBlue />}
            redirectTo="/contact"
          />
        </div>
      </section>
      <section>
        <div className="container mx-auto">
          <TrustedExcellence
            title={"Trusted Excellence"}
            items={[
              "ISO 27001 Certified  |  CMMI Level 5 Company",
              "20+ Years of Enterprise Software Development Excellence",
              "Trusted by 500+ global brands",

            ]}
          />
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
          <h2 className="2xl:text-center mt-8 px-3 2xl:p-0">
            Our Enterprise Application Development Capabilities
          </h2>
          <div
            className={`${style.grid.base}  items-start mt-10 offerings-custom 2xl:px-16`}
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
                  >
                    <Link href={offering.linkHref} className="text-primary font-[600] flex">
                      Read More <Icons.BtnArrow className={"ms-4"} />
                    </Link>
                  </FlexiCard>
                </div>
              );
            })}
          </div>
          <div className="text-center mt-24">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              Enterprise App Solutions
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>

        </section>
      </div>
      <section className="bg-[url('/images/app-dev.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
        <div className="container mx-auto p-3 2xl:p-0">
          <div className={`${style.grid.base}  items-center `}>
            <div className={`${style.grid.span(4)} `}>
              <Icons.AppDev className={"mb-4"} />
              <h2 className="text-white">
                Proprietary Tools & Frameworks in Action
              </h2>
            </div>
            <div className={`${style.grid.span(1)} `} />
            <div className={`${style.grid.span(7)}`}>
              <div
                className={`${style.grid.base}  items-start mt-6 offerings-odd text-white p-6 backdrop-blur-md !border-l-0 `}
                style={{ gap: "0" }}
              >
                {whyCloudSecurity.map((modernize, index) => {
                  const IconComponent = Icons[modernize.iconName];
                  return (
                    <Link
                      className={`${style.grid.span(6)} items group`}
                      key={index}
                      href={modernize.hrefLink}
                    >
                      <FlexiCard
                        title={modernize.title}
                        description={modernize.description}
                        icon={<IconComponent />}
                        iconPosition="left"
                        titleClassName="group-hover:text-blue-400 transition-colors"
                      />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover bg-fixed py-20">
        <ProvenResults
          title="Client Results & Case Studies"
          linkText="Explore Our Case Studies"
          linkHref="/case-studies"
          caseStudies={caseStudiesData}
        />
      </section>
      <HomePortfolioSection />

      <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
        <div className="container mx-auto">
          <div
            className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
              }`}
          >
            <div className={`${style.grid.span(5)} text-white   self-stretch`}>
              <div className="sticky top-[200px] sm:max-w-lg" >
                <h2>
                  Industry Verticals We Empower
                </h2>
                <Link className="btn btn-lg bg-white  btn-outline text-black " href={"/industries"}>
                  {" "}
                  View all Industries
                  <Icons.BtnArrowBlue className={"ms-2"} />
                </Link>
              </div>
            </div>
            <div className={`${style.grid.span(7)} text-white `}>
              <ProvedChips data={chipsData} />
            </div>
          </div>
        </div>
      </section>



      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
        <Process
          title="How We Deliver Using Seasia Agile Model (SAM) "
          subtitle=""
          steps={stepsData}
        />
      </section>
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <EveryNeed
          title="Flexible Engagement Options for Every Need"
          subtitle=""

          items={needsData}
        />
        <div className="text-center mt-12">
          <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
            {" "}
            Discuss Your Needs
            <Icons.BtnArrowBlue className={"ms-2"} />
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
          <h2 className="text-center mb-6">Frequently asked questions</h2>

          <FAQAccordion faqs={faqs} accordionName="my-accordion-3" />
        </div>
      </section>
      <section className="bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>Ready to transform your <br />
            enterprise with<span className="text-primary"> future-proof software solutions?</span></h2>
          <p className="mt-5 mb-5 w-full 2xl:w-[60%] mx-auto">
            Seasia Infotech – where visionary strategy meets flawless execution in custom enterprise application development. Let’s shape the digital backbone of your business, now!
          </p>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Power Enterprise Mobility
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section>

    </main >
  );
}


