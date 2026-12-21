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
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
import {
  chipsData,
  caseStudiesData,
  stepsData,
  features,
  offerings,
  needsData,
  keyHighlight,
  faqs,
} from "../data/api-first-development"
// export const metadata = {
//   title: "API-first Development Services | API-First Engineering - Seasia",
//   description: "Leverage API-first development services to create scalable, secure, and future-ready apps by designing APIs as the core of your application strategy.",
// };
const techStackApi = [

  {
    category: "API Gateways",
    items: [
      { name: "Kong", icon: "/images/icons/kong.svg" },
      { name: "Apigee", icon: "/images/icons/apigee.svg" },
      { name: "MuleSoft", icon: "/images/icons/muleSoft.svg" },
      { name: "AWS API Gateway", icon: "/images/icons/awsApiGateway.svg" }
    ],
  },
  {
    category: "Specifications & Schemas",
    items: [
      { name: "OpenAPI", icon: "/images/icons/openApi.svg" },
      { name: "RAML", icon: "/images/icons/raml.svg" },
      { name: "GraphQL", icon: "/images/icons/graphQl.svg" },
      { name: "AsyncAPI", icon: "/images/icons/asyncApi.svg" }
    ],
  },
  {
    category: "Languages & Frameworks",
    items: [
      { name: "Node.js", icon: "/images/icons/nodejs.svg" },
      { name: "Python", icon: "/images/icons/python.svg" },
      { name: ".NET", icon: "/images/icons/dotNet.svg" },
      { name: "Java", icon: "/images/icons/java.svg" },
      { name: "Go", icon: "/images/icons/go.svg" }
    ],
  },
  {
    category: "CI/CD & DevOps",
    items: [
      { name: "Jenkins", icon: "/images/icons/jenkins.svg" },
      { name: "GitHub Actions", icon: "/images/icons/gitHub-action.svg" },
      { name: "GitLab CI", icon: "/images/icons/gitlab.svg" },
      { name: "Docker", icon: "/images/icons/docker.svg" },
      { name: "Helm", icon: "/images/icons/helm.svg" }
    ],
  },
  {
    category: "Monitoring & Security",
    items: [
      { name: "Postman", icon: "/images/icons/postman.svg" },
      { name: "SwaggerHub", icon: "/images/icons/swaggerHub.svg" },
      { name: "OAuth 2.0", icon: "/images/icons/oauth.svg" },
      { name: "JWT", icon: "/images/icons/jwt.svg" },
      { name: "Snyk", icon: "/images/icons/snyk.svg" }
    ],
  },

];
export default function aiCognitiveTechnologies() {
  return (
    <main>
      <section className={style.bannerBack.base}>
        <div className="container mx-auto h-full flex items-center">
          <InnerBanner
            highlight=""
            title={
              <>
                API-First Development That Powers Scalable,
                <span className="text-primary mx-3">
                  Future-Ready
                </span>
                Digital Products               </>
            }
            description="Seasia Infotech is the custom web development company that global brands trust for professional web development services – from immersive marketing sites to enterprise-grade platforms. We architect bespoke website development that is fast, secure, and future-proof, so every interaction moves your business forward."
            buttonText="Request API Consultation"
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
              "200+ API-first projects delivered",
              "CRecognized by GoodFirms, Gartner & CMMI-L5",
              "ISO 27001 certified security",
            ]}
          />
        </div>
      </section>
      <div className={style.spacer.base}></div>
      <div
        className="bg-[url('/images/offeringbg.webp')]  bg-cover "
        style={{ backgroundPosition: "center" }}
      >
        <section
          className="container mx-auto backdrop-blur-lg   bg-white/10 -mt-10 py-16"
          style={{ backdropFilter: "blur(17.5px" }}
        >
          <h2 className="2xl:text-center mt-8 px-3 2xl:p-0">
            API-First Development Solutions We Offer
          </h2>
          <div
            className={`${style.grid.base}  items-start mt-10 offerings-custom 2xl:px-16`}
            style={{ gap: "0" }}
          >
            {offerings.map((offering, index) => {
              const IconComponent = Icon[offering.iconName];
              return (
                <div
                  className={`${style.grid.span(4)} items`}
                  key={offering.id}
                >
                  <FlexiCard
                    title={offering.title}
                    description={offering.description}
                    icons={<IconComponent />}
                    iconPosition="left"
                  >
                    <Link href={"/"} className="text-primary font-[600] flex">
                      Read More <Icons.BtnArrow className={"ms-4"} />
                    </Link>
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
      <div className={style.spacer.base}></div>
      <section className="bg-[url('/images/backsroll.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
        <div className="container mx-auto p-3 2xl:p-0">
          <div className={`${style.grid.base}  items-center `}>
            <div className={`${style.grid.span(4)} `}>
              <Icons.AiSeasia className={"mb-4"} />
              <h2 className="text-white">
                Why Seasia Infotech for API-First Development
              </h2>
            </div>
            <div className={`${style.grid.span(1)} `} />
            <div
              className={`${style.grid.span(
                7
              )} backdrop-blur-lg shadow-2xl bg-[rgba(15,25,51,0.51)] p-0 2xl:p-12`}
            >
              {features.map((feature, index) => {
                const IconComponent = Icons[feature.iconName];
                return (
                  <FeatureList
                    key={feature.id}
                    title={feature.title}
                    description={feature.description}
                    icon={<IconComponent />}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <EveryNeed
          title="Engagement Models for Every Need"
          subtitle=""

          items={needsData}
        />
        <div className="text-center mt-24">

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
                Industry-Specific API-First Solutions
              </h2>
            </div>
            <div className={`${style.grid.span(7)} text-white `}>
              <ProvedChips data={chipsData} />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover bg-fixed py-20">
        <CaseStudies />
      </section>
      <div className={style.spacer.base}></div>
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
        <Process
          title="Our Custom Web Development Process"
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


      <AOSWrapper>
        <TechStackSection title='Tools & Platforms We Work With' techStackData={techStackApi} />
      </AOSWrapper>

      <section className=" bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Need Help Choosing Your
            <span className="text-primary"> App Tech Stack?</span>
          </h2>

          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Talk to Us Now
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section>
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover   py-20 px-3 2xl:px-0">
        <div className="container mx-auto">
          <h2 className="text-center">Frequently asked questions</h2>
          <FAQAccordion faqs={faqs} accordionName="my-accordion-3" />
        </div>
      </section>
      <section className="bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Start Your
            <span className="text-primary">  API-First Journey </span>
            with Seasia Infotech
          </h2>
          <p className="mt-5 mb-5 w-full 2xl:w-[60%] mx-auto">
            Whether you need a single microservice or an enterprise-wide API marketplace, Seasia Infotech is the API-First product development partner that turns bold ideas into resilient, revenue-ready platforms.

          </p>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={""}>
              {" "}
              Talk to Our API-First Experts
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
