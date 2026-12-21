import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import Link from "next/link";
import InnerBanner from "../components/InnerBanner";
import FAQAccordion from "../components/FAQAccordion";
import HomePortfolioSection from "../components/HomePortfolioSection";
import Challenges from "../components/Challenges";
import Bulleted from "../components/Bulleted";
import InsightsResources from "../components/InsightsResources";
import WhatTheySay from "../components/WhatTheySay";
import Engagement from "../components/Engagement";
import IndustryCarousel from "../components/IndustryCarousel";
import Industriesmobile from "../components/Industriesmobile";
import {
  chipsData,
  caseStudiesData,
  challengesData,
  needsData,
  provedChipsData,
  faqs, testimonialsData,
} from "../data/ev-data"
import Provenbullets from "../components/Provenbullets";

export default function aiCognitiveTechnologies() {
  return (
    <main>
      <section className={style.bannerBack.base}>
        <div className="container mx-auto h-full flex items-center">
          <InnerBanner
            highlight=""
            title={
              <>EV Software Development <br /> That Drives the
                <span className="text-primary mx-3">Future of <br /> Electric Mobility</span>

              </>
            }
            description="Charge faster. Manage smarter. Drive cleaner. Our EV software development solutions unlock performance, efficiency, and sustainability for the electric future. "
            buttonText="Explore EV Solutions"
            buttonIcon={<Icons.BtnArrowBlue />}
            redirectTo="/contact"
          />
        </div>
      </section>
      <section className="py-16 px-3 2xl:px-0 relative">
        <div className="container mx-auto  ">
          <h2 className="!text-[32px] !leading-tight md:!text-[52px] font-bold sm:text-center sm:max-w-5xl mx-auto ">
            Solving Your EV Software Pain Points
          </h2>
          <img
            src="/images/plane-vector.webp"
            alt="decorative connector"
            className="absolute left-0 top-[700px] -translate-y-1/2 w-[220px] hidden 2xl:block"
          />
          <div className={`sm:mt-12 ${style.challenges.base}`}>
            {challengesData.map((item, index) => (
              <Challenges key={index} {...item} />
            ))}
          </div>
        </div>
      </section>
      <section className=" bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center ">
          <h2 className="!leading-tight">
            Ready to overcome
            <span className="text-primary">
              {" "}
              these challenges?
            </span>

          </h2>

          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={""}>
              {" "}
              Talk to an Expert
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section>

      <section
        className="bg-[#1B1B1B] bg-no-repeat bg-cover bg-fixed hidden lg:block"
        style={{
          backgroundImage:
            " url('/images/ev.webp')  ",
        }}
      >
        <div className=" mx-auto px-4 sm:px-0">
          <div
            className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
              } `}
          >
            <div className={`${style.grid.span(5)} text-white py-20 sm:pl-10 mx-auto   self-stretch  2xl:max-w-4xl`}>
              <div className="sticky top-[200px] ">
                <Icons.Ev className={"mb-4 "} />
                <h2 className="sm:max-w-xl   !leading-normal ">
                  Our EV Software Capabilities
                </h2>
                <p className="sm:max-w-lg mt-5">Ready to accelerate your EV journey?</p>
                <div className=" mt-12">
                  <Link className="btn btn-lg bg-white text-black  btn-outline  " href={""}>
                    Explore EV Solutions
                    <Icons.BtnArrowBlue className={"ms-2"} />
                  </Link>
                </div>
              </div>

            </div>
            <div className={`${style.grid.span(7)} text-white backdrop-blur-lg shadow-2xl bg-[rgba(15,25,51,0.51)] p-0 2xl:p-12 2xl:pl-0 `}>
              <Bulleted data={provedChipsData} />
            </div>
          </div>
        </div>
      </section>
      <section className="bg-[#1B1B1B] bg-no-repeat px-4  py-6 2xl:py-30 block lg:hidden ">
        <div className="container mx-auto" id="industries-section">
          <div
            className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
              }`}
          >
            <div className={`${style.grid.span(5)} text-white self-stretch`}>
              <div className="sticky-wrapper 2xl:pt-30" data-scroll data-scroll-sticky data-scroll-target="#industries-section">

                <h3 className="!lg:max-w-[360px]">  Our EV Software Capabilities
                </h3>
                <p className="mt-5 mb-4 !lg:max-w-[350px]">
                  Ready to accelerate your EV journey?
                </p>


                <Link href="/industries" className="btn bg-white text-black btn-outline mt-4 sm:mt-0">
                  View All Industries

                  <span className="text-primary">
                    <Icons.BtnArrow />
                  </span>
                </Link>

              </div>
            </div>

            <div className={`${style.grid.span(7)} text-white`}>
              <Industriesmobile data={provedChipsData} />
            </div>
          </div>
        </div>
      </section>
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover bg-fixed pt-10 sm:pt-20">
        <Provenbullets
          head="Client Success Stories "
          linkText="Explore EV Software Case Studies"
          linkHref="/case-studies"
          caseStudies={caseStudiesData}
        />
      </section>
      <HomePortfolioSection />


      <section className="bg-[url('/images/carousel-bg.svg')] pt-10  mx-auto">

        <IndustryCarousel
          testimonials={testimonialsData}
          title={
            <>Our EV Software Expertise,
              <span className="text-primary sm:mx-3 mr-3">Trusted by Industry Leaders</span>

            </>

          }
          desc=""
        />

      </section>


      <section className=" bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <Engagement
          title="Flexible Delivery Models Built for the EV Industry"
          subtitle="We provide flexible EV software development delivery models designed to meet the unique needs of OEMs, charging networks, and fleet operators."

          items={needsData}
        />

      </section>
      {/* <section className="py-8">
        <LeadershipSection />
      </section> */}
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
            Drive the Future of
            <span className="text-primary">
              {" "}
              Electric Mobility
            </span>

          </h2>
          <p className="mt-5 mb-5 w-full  mx-auto">
            Take your EV initiatives to the next level with tailored EV software development solutions that deliver performance, efficiency, and sustainability.
          </p>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Get a Custom Proposal
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}