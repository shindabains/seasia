import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import * as ZohoIcons from "../zoho-crm-automation-services/zohoIcons";
import Link from "next/link";
import WhatTheySay from "../components/WhatTheySay";
import InnerBanner from "../components/InnerBanner";
import FeatureList from "../components/FeatureList";
import FlexiCard from "../components/FlexiCard";
import ProvedChips from "../components/ProvedChips";
import Process from "../components/Process";
import FAQAccordion from "../components/FAQAccordion";
import InsightsResources from "../components/InsightsResources";
import Bulletsection from "../components/Bulletsection";
import ZohoCapabilities from "../components/ZohoCapabilities";
import ProvenResults from "../components/ProvenResults";
import TrustedExcellence from "../components/TrustedExcellence";

import {
  chipsData,
  faqs,
  caseStudiesData,
  provenresults,
  healthcareData,
  whyModernize
} from "../data/zoho";
export default function ArtificialIntelligenceConsulting() {
  const StatCard = ({ icon, text }) => {
    return (
      <div className="bg-[#4A86F7] text-white p-8 min-h-[170px] flex flex-col justify-center shadow-[0_20px_40px_rgba(0,0,0,0.2)]">
        <div className="flex justify-center">{icon}</div>
        <p className="text-[16px] text-center leading-snug opacity-90">
          {text}
        </p>
      </div>
    );
  };

  return (
    <main>
      <section className={style.bannerBack.base}>
        <div className="container mx-auto h-full flex items-center">
          <InnerBanner
            highlight=" "
            title={
              <>
                Zoho CRM Automation Services that
                <span className="text-primary mx-3">
                  Scale Sales & Operations
                </span>
              </>
            }
            description="We tailor Zoho CRM into a revenue and operations engine that is designed around real workflows, not generic CRM setups. We implement, customize, integrate, and automate Zoho CRM to reduce manual effort and drive consistent execution across different business verticals."
            buttonText="Request an Automation Audit"
            buttonIcon={
              <Icons.BtnArrowBlue className={"[&_path]:fill-[#337BFF]"} />
            }
            redirectTo="/contact"
          />
        </div>
      </section>
      {/* section One ends */}

         <section className=" bg-[url('/images/glimpse.webp')] bg-no-repeat bg-position">
        <div className="container mx-auto">
          <TrustedExcellence
            title={""}
            items={[
              "Enterprise Zoho CRM automation experts",
              "Zoho CRM integration & support specialists",
              "Zoho CRM enterprise delivery team",
            ]}
          />
        </div>
      </section>
      {/* Section Two ends */}

      <section className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
        <div className="container mx-auto">
          <div className=" backdrop-blur-lg shadow-2xl bg-black/10 px-3 2xl:p-20">
            <h2 className="text-center text-white">
              Where Zoho CRM Implementations Typically Need Reinforcement 
            </h2>
            <p className="text-center text-white">
              Many CRM rollouts “go live,” but don’t become how the
              business actually runs. Common failure points include:
            </p>

            <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
              <div
                className={`${style.grid.span(3)} text-white font-bold legacy-item`}
              >
                <FlexiCard
                  title={"Disconnected Processes "}
                  description={
                    <> CRM doesn’t reflect your real lead → deal → delivery flow</>
                  }
                  icon={<ZohoIcons.EnterpriseRPA />}
                />
              </div>

              <div className={`${style.grid.span(3)} text-white legacy-item`}>
                <FlexiCard
                  title={"Low User Adoption "}
                  description={
                    <>
                      Teams revert to spreadsheets and inbox-driven follow-ups
                    </>
                  }
                  icon={<ZohoIcons.Industry />}
                />
              </div>

              <div
                className={`${style.grid.span(3)} text-white legacy-item legacy-item-right`}
              >
                <FlexiCard
                  title={"Manual Work Despite CRM"}
                  description={
                    "Automation is limited to basic rules, not real orchestration"
                  }
                  icon={<ZohoIcons.CloudProcess />}
                />
              </div>

              <div className={`${style.grid.span(3)} text-white legacy-item`}>
                <FlexiCard
                  title={"Poor Reporting & Visibility"}
                  description={
                    "Inconsistent data entry leads to unreliable dashboards"
                  }
                  icon={<ZohoIcons.DocumentProcessing />}
                />
              </div>
            </div>
            <div className="text-center mx-auto mt-8 max-w-5xl">
              <p className="text-white">Seasia fixes this by designing Zoho CRM around your business workflows, then enforcing consistency via automation, governance, and user enablement.</p>
            </div>
          </div>
        </div>
      </section>
      {/* Section Third ends */}

      <ZohoCapabilities />
      {/* Section Fourth ends */}

      <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/modernization/crmIndustries.webp')] bg-no-repeat bg-cover bg-fixed bg-center py-20 px-3 ">
        <div className="container mx-auto">
          <div
            className={`${style.grid.base} ${
              chipsData.length > 3 ? "items-start" : "items-center"
            }`}
          >
            <div className={`${style.grid.span(5)} text-white   self-stretch`}>
              <div className="sticky top-[200px] me-6">
                <h2>
                  Industries We <br /> Serve
                </h2>
                <Link
                  className="btn btn-lg bg-white mt-2 btn-outline text-[#2C2C2C] "
                  href={"/industries"}
                >
                  {" "}
                  View More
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
       {/* Section Fifth ends */}

      <section className="bg-fixed py-20">
        <h2 className="text-center">
          How Businesses Use Zoho CRM Automation with Seasia
        </h2>
        <ProvenResults title=" " caseStudies={provenresults} />
      </section>
       {/* Section Sixth ends */}

       <section className="bg-[url('/images/modernization/zohoCrmAuto.webp')] bg-no-repeat bg-cover bg-fixed py-20">
              <div className="container mx-auto">
                <div className={`${style.grid.base} items-center`}>
                  <div className={`${style.grid.span(4)} p-3 2xl:p-0`}>
                    {/* <dataIcons.ModernizeWhySeasia /> */}
                    <h2 className="text-white pr-4">
                     Why Trust Seasia Infotech with Zoho CRM Automation Services
                    </h2>
                  </div>
                  <div className={`${style.grid.span(1)} `} />
                  <div className={`${style.grid.span(7)}`}>
                    <div
                      className={`${style.grid.base} items-start mt-6 offerings-odd text-white p-6 backdrop-blur-md !border-l-0`}
                      style={{ gap: "0" }}
                    >
                      {whyModernize.map((modernize, index) => {
                        const IconComponent = ZohoIcons[modernize.iconName];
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
                              options={modernize.options}
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </section>

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
        <Process
          title="Our Zoho CRM Automation Approach"
          subtitle=""
          steps={caseStudiesData}
        />
      </section>

      <section className="bg-[url('/images/gradient.webp')] ">
        <Bulletsection {...healthcareData} />;
      </section>

      <section className=" bg-no-repeat bg-cover bg-fixed py-16 px-3 2xl:px-0">
        <h2 className="text-center text-dark mb-4">
          Ready to make Zoho CRM
          <span className="text-primary"> run your workflows?</span>
        </h2>
        <p className="text-center ">
          Book a Zoho CRM consultation with Seasia to assess your current
          setup, identify high-impact automation wins, and build a scalable
          implementation roadmap.
        </p>
        <div className="text-center  mt-8">
          <Link href="/contact" className="btn bg-white  btn-outline">
            Book Zoho CRM Consultation{" "}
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
          <h2 className="text-center mb-6">Frequently asked questions</h2>

          <FAQAccordion faqs={faqs} accordionName="my-accordion-3" />
        </div>
      </section>
    </main>
  );
}
