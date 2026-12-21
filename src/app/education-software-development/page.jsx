import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import * as Icon from "../data/icons";
import Link from "next/link";
import Image from "next/image";
import Industriesmobile from "../components/Industriesmobile";
import TrustedExcellence from "../components/TrustedExcellence";
import InnerBanner from "../components/InnerBanner";
import FeatureList from "../components/FeatureList";
import FlexiCard from "../components/FlexiCard";
import EngagementCard from "../components/EngagementCard";
import FAQAccordion from "../components/FAQAccordion";
import Keyhighlight from "../components/Keyhighlight"
import ProvedChips from "../components/ProvedChips";
import ProvenResults from "../components/ProvenResults";
import HomePortfolioSection from "../components/HomePortfolioSection";
import Process from "../components/Process";
import Deliverycards from "../components/Corevalue"
import EveryNeed from "../components/EveryNeed";
import Industrieschips from "../components/Industrieschips";
import Challenges from "../components/Challenges";
import InsightsResources from "../components/InsightsResources";
import WhatTheySay from "../components/WhatTheySay";
import Bulleted from "../components/Bulleted";
import IndustryCarousel from "../components/IndustryCarousel";
import Provenbullets from "../components/Provenbullets";
import {
  caseStudiesData,
  keyHighlight,
  deliverycards,
  faqs,
  chipsData,
  provedChipsData,
  challengesData,
  testimonialsData,
} from "../data/edtech"
import BulletListed from "../components/BulletListed";
// export const metadata = {
//   title: "Education Technology (EdTech) Solutions  - Seasia Infotech",
//   description: "Transform digital learning with Seasia’s Education Technology solutions. We build scalable, engaging, and secure apps for schools and enterprises.",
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
                Empowering Education Through Custom-
                <span className="text-primary mx-3">Built <br /> Apps, LMS & Smart <br /></span>
                Learning Solutions
              </>
            }
            description="We design scalable, interactive, AI-powered EdTech software that reshapes classrooms, fuels immersive learning, and accelerates outcomes across K-12, higher-ed, vocational training, and corporate L&D."
            buttonText="Talk to an EdTech Expert"
            buttonIcon={<Icons.BtnArrowBlue />}
            redirectTo="/contact"
          />
        </div>
      </section>
      <section className="py-16 px-3 2xl:px-0 relative">
        <div className="container mx-auto  px-4 ">
          <h2 className="font-bold !text-[32px] !leading-tight md:!text-[42px]  sm:!text-[52px] sm:text-center max-w-4xl mx-auto ">
            Solving Core Challenges Faced by Modern Educators & Learners
          </h2>

          <img
            src="/images/plane-vector.webp"
            alt="decorative connector"
            className="absolute left-0 top-[700px] -translate-y-1/2 w-[220px] hidden 2xl:block"
          />
          <div className={` sm:mt-12 ${style.challenges.base}`}>
            {challengesData.map((item, index) => (
              <Challenges imgWidth="w-40 md:w-64 2xl:w-80"
                imgHeight="h-20 md:h-54 2xl:h-75" key={index} {...item} />
            ))}
          </div>
        </div>
      </section>
      <section
        className="bg-[#1B1B1B] bg-no-repeat bg-cover bg-fixed hidden lg:block"
        style={{
          backgroundImage:
            "linear-gradient(270deg, rgba(0, 0, 0, 0.4) 46.25%, #010E27 101.95%), url('/images/edtech.webp')  ",
        }}
      >
        <div className="">
          <div
            className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
              } `}
          >
            <div className={`${style.grid.span(5)} text-white py-20 sm:pl-10 mx-auto self-stretch  2xl:max-w-4xl`}>
              <div className="sticky top-[200px] ">
                <Icons.Edtech className={"mb-4"} />
                <h2 className="max-w-xl  !leading-tight !text-3xl 2xl:!text-[42px]">
                  What We Deliver For Educational Institutions & EdTech Innovators
                </h2>
                <p className="max-w-lg mt-5">The AI in education market alone is forecast to leap from US $7 billion (2025) to US $112 billion by 2034, a 36% CAGR few sectors can match. </p>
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

                <h3 className="!lg:max-w-[360px]">                  What We Deliver For Educational Institutions & EdTech Innovators
                </h3>
                <p className="mt-5 mb-4 !lg:max-w-[350px]">
                  The AI in education market alone is forecast to leap from US $7 billion (2025) to US $112 billion by 2034, a 36% CAGR few sectors can match.
                </p>

                <Link href="/industries" className="btn bg-white text-black btn-outline">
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


      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover bg-fixed pt-6 sm:pt-20">
        <Provenbullets
          title="Transforming Learning for the Digital Generation "
          linkText="Explore Case Study Archive"
          linkHref="/case-studies"
          caseStudies={caseStudiesData}
        />
      </section>
      <HomePortfolioSection />
      <section className="bg-[url('/images/carousel-bg.svg')] py-10  mx-auto">
        <IndustryCarousel
          testimonials={testimonialsData}
          title={
            <>Trusted by EdTech Leaders,
              <span className="text-primary mx-3">Institutions & Innovators</span>

            </>
          }
        />

      </section>
      <section className=" bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Let’s Build the Future of Education, Together <br />
            <span className="text-primary">
              {" "}
              Ready to talk?
            </span>

          </h2>
          <p className="mx-auto sm:text-center sm:max-w-[80%]">Whether you’re a university turning hybrid, a publisher launching the next “Coursera for X,” or a district modernizing attendance, you need a partner who understands pedagogy and platforms.  </p>
          <p className="font-bold mx-auto sm:text-center">Ready to talk?</p>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Book a Strategy Call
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
            Still have
            <span className="text-primary">
              {" "}
              questions?
            </span>

          </h2>

          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Connect With Us
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}

