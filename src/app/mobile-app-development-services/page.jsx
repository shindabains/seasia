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
import HomePortfolioSection from "../components/HomePortfolioSection";
import Process from "../components/Process";
import EveryNeed from "../components/EveryNeed";
import {
  chipsData,
  caseStudiesData,
  stepsData,
  features,
  offerings,
  needsData,
  keyHighlight,
  features2,
  faqs,
} from "../data/custom-mobile-app-development"
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
//22page
// export const metadata = {
//   title: "Mobile App Development Services - Seasia Infotech",
//   description: "Seasia offers top Mobile App Development Services to build custom Android & iOS apps that boost UX, drive growth, and scale your business.",
// };
export default function aiCognitiveTechnologies() {
  const techStackMobileAppData = [
    {
      "category": "Platforms & Frameworks",
      "items": [
        { "name": "iOS", "icon": "/images/icons/ios.svg" },
        { "name": "Android", "icon": "/images/icons/android.svg" },
        { "name": "Flutter", "icon": "/images/icons/flutter.svg" },
        { "name": "React Native", "icon": "/images/icons/react-native.svg" },
        { "name": "Kotlin Multiplatform", "icon": "/images/icons/kotlinMultiplatform.svg" }
      ]
    },
    {
      "category": "Server-Side",
      "items": [
        { "name": "Node.js", "icon": "/images/icons/nodejs.svg" },
        { "name": ".NET", "icon": "/images/icons/net.svg" },
        { "name": "Java", "icon": "/images/icons/java.svg" },
        { "name": "Python", "icon": "/images/icons/python.svg" },
        { "name": "Go", "icon": "/images/icons/go.svg" }
      ]
    },
    {
      "category": "Databases",
      "items": [
        { "name": "Firebase", "icon": "/images/icons/firebase.svg" },
        { "name": "MongoDB", "icon": "/images/icons/mongodb.svg" },
        { "name": "PostgreSQL", "icon": "/images/icons/postgresql.svg" },
        { "name": "MySQL", "icon": "/images/icons/mySql.svg" },
        { "name": "Redis", "icon": "/images/icons/redis.svg" }
      ]
    },
    {
      "category": "DevOps & CI/CD",
      "items": [
        { "name": "Jenkins", "icon": "/images/icons/jenkins.svg" },
        { "name": "GitHub Actions", "icon": "/images/icons/github.svg" },
        { "name": "Fastlane", "icon": "/images/icons/fastlane.svg" },
        { "name": "Docker", "icon": "/images/icons/docker.svg" },
        { "name": "Kubernetes", "icon": "/images/icons/kubernetes.svg" }
      ]
    },
    {
      "category": "Analytics & Crashlytics",
      "items": [
        { "name": "Firebase Analytics", "icon": "/images/icons/firebaseAnalytics.svg" },
        { "name": "Mixpanel", "icon": "/images/icons/mixpanel.svg" },
        { "name": "Sentry", "icon": "/images/icons/sentry.svg" },
        { "name": "Google Analytics 4", "icon": "/images/icons/googleAnalytics.svg" }
      ]
    },
    {
      "category": "Third-Party Integrations",
      "items": [
        { "name": "Stripe", "icon": "/images/icons/stripe.svg" },
        { "name": "PayPal", "icon": "/images/icons/paypal.svg" },
        { "name": "Razorpay", "icon": "/images/icons/razorpay.svg" },
        { "name": "Google Maps", "icon": "/images/icons/google-maps.svg" },
        { "name": "Mapbox", "icon": "/images/icons/mapbox.svg" },
        { "name": "", "icon": "/images/icons/aws.svg" },
        { "name": "IoT", "icon": "/images/icons/iot.svg" },
        { "name": "BLE", "icon": "/images/icons/ble.svg" },
        { "name": "NFC", "icon": "/images/icons/nfc.svg" },
        { "name": "ARCore", "icon": "/images/icons/arcore.svg" },
        { "name": "ARKit", "icon": "/images/icons/arkit.svg" },
        { "name": "OpenAI", "icon": "/images/icons/openAi.svg" },
        { "name": "Amazon Lex", "icon": "/images/icons/amazonLex.svg" }
      ]
    }
  ]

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
            buttonText="Get Free Consultation"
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
              "Top-Rated on GoodFirms",
              "ISO 27001 certified",
              "CMMI Level 5 | Gartner Recognized",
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
            Mobile App Development Services We Offer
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
                    {/* <Link href={"/"} className="text-primary font-[600] flex">
                      Read More <Icons.BtnArrow className={"ms-4"} />
                    </Link> */}
                  </FlexiCard>
                </div>
              );
            })}
          </div>
          <div className="text-center mt-24">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Let’s Discuss Your Idea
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
                Why Choose Seasia Infotech for Mobile App Development?
              </h2>
            </div>
            <div className={`${style.grid.span(1)} `} />

            <div
              className={`${style.grid.span(
                7
              )} backdrop-blur-lg shadow-2xl bg-[rgba(15,25,51,0.51)] p-0 2xl:p-12`}
            >
              <div
                className={`${style.grid.base} items-center`}
              >
                <div
                  className={`${style.grid.span(
                    6
                  )} `}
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
                <div
                  className={`${style.grid.span(
                    6
                  )} border-l border-[#CDCDCD] pl-0`}
                >
                  {features2.map((feature, index) => {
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
          </div>
        </div>
      </section>
      <div className={style.spacer.base}></div>

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <EveryNeed
          title="Flexible Engagement Models for Varied Needs"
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

              <div className="sticky top-[200px] ">
                <h2 >
                  Industry-Specific Mobile App Solutions
                </h2>

                <Link
                  className="flex mt-5 max-w-fit btn btn-lg bg-white btn-outline text-[#2C2C2C]"
                  href="/industries"
                >
                  See all Industries
                  <Icons.BtnArrowBlue className="ms-2" />
                </Link>
              </div>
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
      <HomePortfolioSection />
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


      <AOSWrapper>
        <TechStackSection title='Tools & Technologies We Work With' techStackData={techStackMobileAppData} />
      </AOSWrapper>

      <div className={style.spacer.base}></div>
      <section className="bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Need Help Choosing Your
            <span className="text-primary"> App Tech Stack?</span>
          </h2>

          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Request Advisory
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section>
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover   py-20 px-3 2xl:px-0">
        <div className="container mx-auto">
          <h2 className="text-center mb-0">Frequently asked questions</h2>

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
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Talk to Our App Experts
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
