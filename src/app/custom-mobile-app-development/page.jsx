import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import * as Icon from "../data/icons";
import Link from "next/link";
import Image from "next/image";
import TrustedExcellence from "../components/TrustedExcellence";
import InnerBanner from "../components/InnerBanner";
import FeatureList from "../components/FeatureList";
import FlexiCard from "../components/FlexiCard";
import EngagementCard from "../components/EngagementCard";
import FAQAccordion from "../components/FAQAccordion";
import Keyhighlight from "../components/Keyhighlight"
import ProvedChips from "../components/ProvedChips";
import ProvenResults from "../components/ProvenResults";
import CaseStudies from "../components/CaseStudies";
import Process from "../components/Process";
import EveryNeed from "../components/EveryNeed";
import * as dataIcons from "../data/icon-shav";
import BulletListedFlex from "../components/BulletListed-Flex";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";

import {
  chipsData,
  caseStudiesData,
  stepsData,
  features,
  offerings,
  needsData,
  keyHighlight,
  whyModernize,
  whyModernize2,
  faqs,
} from "../data/custom-mobile-app-development"
//22page
// export const metadata = {
//   title: "Mobile App Development Services - Seasia Infotech",
//   description: "Seasia offers top Mobile App Development Services to build custom Android & iOS apps that boost UX, drive growth, and scale your business.",
// };
export default function aiCognitiveTechnologies() {
  return (
    <main>
      <section className={style.bannerBack.base}>
        <div className="container mx-auto h-full flex items-center">
          <InnerBanner
            highlight=""
            title={
              <>
                Custom Mobile App Development That Transforms Ideas into
                <span className="text-primary mx-3">
                  Engaging Digital Products
                </span>
              </>
            }
            description="From ambitious startups to global enterprises, Seasia Infotech delivers secure, high-performance mobile apps for iOS, Android, and cross-platform ecosystems – on time, on budget, and built to scale. "
            buttonText="Request Mobile App Consultation"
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
              "500+ Mobile Apps Delivered",
              "Top-Rated On GoodFirms",
              "ISO 27001 | CMMI Level 5 | Gartner Recognized",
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
          <h2 className="sm:text-center mt-8 px-3 2xl:p-0">
            Mobile App Development Services We Offer
          </h2>
          <div
            className={`${style.grid.base}  items-start mt-10 offerings-custom 2xl:px-16`}
            style={{ gap: "0" }}
          >
            {offerings.map((offering, index) => {
              const IconComponent = dataIcons[offering.iconName];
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

                  </FlexiCard>
                </div>
              );
            })}
          </div>
          <div className="text-center mt-24">
            <Link className="btn btn-lg bg-white  btn-outline  " href={""}>
              {" "}
              Let’s Discuss Your App Idea
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>

        </section>
      </div>

      <section className="bg-[url('/images/modernization/webdev-whychoose.webp')] bg-no-repeat bg-cover bg-fixed py-20">
        <div className="container mx-auto">
          <div className={`${style.grid.base}  items-center`}>
            <div className={`${style.grid.span(4)} p-3 2xl:p-0`}>
              <dataIcons.WhyChooseMobApp />
              <h2 className="text-white">Why Choose Seasia Infotech for Mobile App Development?</h2>
            </div>
            <div className={`${style.grid.span(1)} `} />
            <div className={`${style.grid.span(7)}`}>
              <div className="flex flex-col md:flex-row  items-center p-6 backdrop-blur-md ">
                <div
                  className={`flex flex-col w-full md:w-1/2 text-white !border-l-0`}
                  style={{ gap: "" }}
                >
                  {whyModernize.map((modernize, index) => {
                    const IconComponent = dataIcons[modernize.iconName];
                    return (
                      <Link
                        className={`py-10 border border-white border-r-0 last:border-b-0 border-t-0 !px-0 md:border-l-0
       `}
                        key={index}
                        href={'modernize.link'}
                      >
                        <BulletListedFlex
                          key={modernize.id}
                          title={modernize.title}
                          description={""}
                          icon={<IconComponent />}
                        >
                          {Array.isArray(modernize.description) ? (
                            <p>
                              {modernize.description.map((line, i) => (
                                <span key={i}>{line}</span>
                              ))}
                            </p>
                          ) : (
                            <>    {item.description}</>
                          )}
                        </BulletListedFlex>
                      </Link>
                    );
                  })}
                </div>

                <div
                  className={`flex  flex-col w-full md:w-1/2 text-white !border-l-0`}
                  style={{ gap: "0" }}
                >
                  {whyModernize2.map((modernize, index) => {
                    const IconComponent = dataIcons[modernize.iconName];
                    return (
                      <Link
                        className={`border border-white border-t-0 border-r-0 last:border-b-0 py-10 !px-0 `}
                        key={index}
                        href={'modernize.link'}
                      >
                        <BulletListedFlex
                          key={modernize.id}
                          title={modernize.title}
                          description={""}
                          icon={<IconComponent />}
                        >
                          {Array.isArray(modernize.description) ? (
                            <p>
                              {modernize.description.map((line, i) => (
                                <span key={i}>{line}</span>
                              ))}
                            </p>
                          ) : (
                            <>    {item.description}</>
                          )}
                        </BulletListedFlex>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <EveryNeed
          title="Flexible Engagement Models for Varied Needs"
          subtitle=""

          items={needsData}
        />
        <div className="text-center mt-24">
          <Link className="btn btn-lg bg-white  btn-outline  " href={""}>
            {" "}
            Book a Project Discovery Call
            <Icons.BtnArrowBlue className={"ms-2"} />
          </Link>
        </div>
      </section>

      <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
        <div className="container mx-auto">
          <div
            className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
              }`}
          >
            <div className={`${style.grid.span(5)} text-white   self-stretch`}>
              <h2 className="sticky top-[200px]">
                Industry-Specific Mobile App Solutions
              </h2>
            </div>
            <div className={`${style.grid.span(7)} text-white `}>
              <ProvedChips data={chipsData} />
            </div>
          </div>
        </div>
      </section>
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover bg-fixed py-20">
        <ProvenResults
          title=" Client Results & Case Studies"
          linkText="Explore All Case Studies"
          linkHref="/case-studies"
          caseStudies={caseStudiesData}
        />
      </section>
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover bg-fixed py-20">
        <CaseStudies />
      </section>
      <div className={style.spacer.base}></div>
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
        <Process
          title="Our Mobile App Development Process"
          subtitle=""
          steps={stepsData}
        />
      </section>
      {/* Key Highlights Section */}
      <section className="py-16 px-3  2xl:px-0">
        <div className="container mx-auto flex flex-col md:flex-row md:items-center">
          <h2 className="font-bold md:w-1/4 mb-8 md:mb-0">
            Key Highlights
          </h2>
          <div className="md:w-3/4">
            <div className={`${style.flexGridKey.base}`}>
              {keyHighlight.map((item, index) => (
                <Keyhighlight isTwoCards={true} key={index} {...item} />
              ))}
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="container mx-auto text-center">
          <h2>Tools & Technologies We Work With</h2>
          <div className="mt-6 px-3 2xl:px-0">
            <Image
              src="/images/tech-mobile.png"
              alt="Tech Ecosystem"
              className="mx-auto w-full"
              width={1200}
              height={600}
            />
          </div>
        </div>
      </section>

      <div className={style.spacer.base}></div>
      <section className="bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Need Help Choosing Your
            <span className="text-primary"> App Tech Stack?</span>
          </h2>

          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={""}>
              {" "}
              Request Advisory
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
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
          <FAQAccordion faqs={faqs} accordionName="my-accordion-3" />
        </div>
      </section>
      <section className=" bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Ready to Build a
            <span className="text-primary"> Game-Changing Mobile App?</span>
          </h2>
          <p className="mt-5 mb-5 w-full 2xl:w-[60%] mx-auto">
            From mobile app development for startups to complex enterprise
            mobile app development, Seasia turns ideas into App Store and Google
            Play success stories. Let’s craft an experience that drives revenue,
            engagement, and brand loyalty before your competitors do.
          </p>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={""}>
              {" "}
              Talk to Our Mobile App Experts
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section>
      <div className={style.spacer.base}></div>
    </main>
  );
}

{
  /* <div className="engagemodel">
 <div className={`${style.flexGrid.base} mt-10`}>
            <div className={`${style.flexGrid.item} text-white`}>
              <Icons.Legacy />
              <h5 className="my-4">AI Center of Excellence</h5>
              <ul>
                <li className="mb-4 p-3 bg-primary">
                  <p>You want to build in-house capability.</p>
                </li>
                <li className="mb-4">
                  <p>
                    Includes: Full-time cross-functional squad, shared OKRs.
                  </p>
                </li>
              </ul>
            </div>

            <div className={`${style.flexGrid.item} text-white legacy-item`}>
              <Icons.Legacy />
              <h5 className="my-4">Dedicated AI Team</h5>
              <ul>
                <li className="mb-4 p-3 bg-white/10">
                  <p>Ideal When: You need sustained roadmap execution.</p>
                </li>
                <li className="mb-4">
                  <p>Includes: Hiring support, process playbooks, training.</p>
                </li>
              </ul>
            </div>
            <div className={`${style.flexGrid.item} text-white `}>
              <Icons.Legacy />
              <h5 className="my-4">PoC/MVP Build</h5>
              <ul>
                <li className="mb-4 p-3 bg-primary">
                  <p>Ideal When: You must validate business value fast.</p>
                </li>
                <li className="mb-4">
                  <p>
                    Includes: 8-week sprint, success metrics, executive demo.
                  </p>
                </li>
              </ul>
            </div>

            <div className={`${style.flexGrid.item} text-white  `}>
              <div>
                <Icons.Legacy />
                <h5 className="my-4">PoC/MVP Build</h5>
                <ul>
                  <li className="mb-4 p-3 bg-primary">
                    <p>Ideal When: You must validate business value fast.</p>
                  </li>
                  <li className="mb-4">
                    <p>
                      Includes: 8-week sprint, success metrics, executive demo.
                    </p>
                  </li>
                </ul>
              </div>
            </div>

            <div className={`${style.flexGrid.item} text-white `}>
              <Icons.Legacy />
              <h5 className="my-4">On-Demand Prompt Engineering</h5>
              <ul>
                <li className="mb-4 p-3 bg-primary">
                  <p>Ideal When: Your team needs expert LLM tuning.</p>
                </li>
                <li className="mb-4">
                  <p>Includes: Hourly or sprint-based micro-engagements.</p>
                </li>
              </ul>
            </div>
          </div>
</div> */
}
