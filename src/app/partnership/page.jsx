import InnerBanner from "../components/InnerBanner";
import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import Link from "next/link";
import CaseStudies from "../components/CaseStudies";
import ProvedChips from "../components/ProvedChips";
import Corevalue2 from "../components/Corevalue2";
import AgileSection from "../components/AgileSection";
import * as partnershipIcons from "../partnership/icons";
import ReactCountryFlag from "react-country-flag";
import * as countryCodes from "country-codes-list";
import PartnerFormSection from "../components/ui/PartnerForm";
import { ServiceMetadataLayout } from "../components/layout/ServiceMetadataLayout";

export async function generateMetadata() {
  const { generateServiceMetadata } = await import("../components/layout/ServiceMetadataLayout");
  return generateServiceMetadata("partnership");
}

const myCountryCodesObject = countryCodes.customList(
  "countryCode",
  "{countryCallingCode}" // just the calling code
);

const countryList = Object.entries(myCountryCodesObject).map(([code, callingCode]) => ({
  code,
  label: `${String.fromCodePoint(...[...code].map(c => 127397 + c.charCodeAt()))} +${callingCode}`
}));
const chipsData = [
  {
    title: "Collaborative Product Development ",
    description: "Co-create innovative digital products and solutions backed by Seasia’s full-stack engineering expertise.",
  },
  {
    title: "Dedicated Technical Partnership Manager",
    description: "Ensure smooth collaboration, communication, and technical alignment through a single point of contact. ",
  },
  {
    title: "Access to Skilled Development Teams",
    description: "Leverage cross-functional experts in web, mobile, AI/ML, and cloud development for faster delivery cycles.",
  },
  {
    title: "Accelerated Time-to-Market",
    description: "Reduce product launch timelines through agile development processes and reusable solution frameworks.",
  },
  {
    title: "Shared Innovation & IP Support",
    description: " Build custom solutions with flexible IP ownership models that encourage innovation and long-term growth.",
  },
  {
    title: "Quality Assurance & Compliance",
    description: "Benefit from enterprise-grade QA, security, and compliance standards integrated throughout the development cycle.",
  },
  {
    title: "Ongoing Technical Enablement ",
    description: "Gain access to continuous learning, best practices, and architecture consulting to enhance your in-house capabilities.",
  },
];

const corevalue2 = [
  {
    icon: partnershipIcons.technologyPartnership,
    title: "Technology Partnership",
    description: "Work with us to build solutions on platforms like AWS, Microsoft, Google Cloud, and other leading technologies.",
  },
  {
    icon: partnershipIcons.businessPart,
    title: "Business / Channel Partnership",
    description: "Create joint business opportunities and expand your market reach through a co-selling model.",
  },
  {
    icon: partnershipIcons.strategyAlliance,
    title: "Strategic Alliances",
    description: "Engage in long-term, high-impact collaborations focused on digital transformation and mutual growth.",
  },
  {
    icon: partnershipIcons.enterprisePart,
    title: "Enterprise Partnership",
    description: "Designed for large enterprises and consulting firms to co-develop enterprise-grade solutions, scale delivery, and align with strategic IT roadmaps.",
  },
];

const Input = "p-3 w-full border-0 border-b border-[#4c4c4c] outline-none focus:ring-0 focus:border-primary rounded-none"

export default function Partnership() {
  return (
    <ServiceMetadataLayout serviceSlug="partnership">
    <main>
      <section className={style.bannerBack.base}>
        <div className="container mx-auto h-full flex items-center">
          <InnerBanner
            highlight=""
            title={
              <>
                Partner with Seasia <br /> Infotech – Let’s  <span className="text-primary">Build <br /> the Future Together</span>
              </>
            }
            description={
              <>
                Join hands with a CMMI Level 5-certified IT leader, delivering excellence through strategic collaborations, cutting-edge technologies, and a global presence. Together, let’s innovate, scale, and lead.
              </>
            }
            buttonText="Become a Partner"
            buttonIcon={<Icons.BtnArrowBlue className="[&_path]:fill-[#337BFF]" />}
            redirectTo="/contact"
          />
        </div>
      </section>


      <section className=" px-3 2xl:px-0 bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover">
        <div className="container mx-auto  py-16 sm:py-25 items-center">
          <h2 className="font-bold sm:max-w-[85%] sm:text-center sm:mx-auto sm:mb-3">
            Partnership Models
          </h2>
          <p className="text-center sm:mb-8">Choose the collaboration model that suits your business vision:</p>
          <div className="">
            <div className={`${style.corevalue2.base}`}>
              {corevalue2.map((item, index) => (
                <Corevalue2 isTwoCards={true} key={index} {...item} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <AgileSection
        image="/images/partnership-agile.png"
        title="Why Partner with Seasia?"
        highlight=""
        listItems={[
          "24+ years of IT excellence",
          "Global delivery centers (India, US, UK, Australia, Canada, UAE)",
          "Proven client retention and satisfaction",
          "Access to 500+ highly skilled professionals",
          "Experience across 20+ industries and verticals",
          "Enterprise-scale delivery with agility"
        ]}

      />

      <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
        <div className="container mx-auto">
          <div
            className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
              }`}
          >
            <div className={`${style.grid.span(5)} text-white self-stretch`}>
              <div className="sticky top-[200px] px-4">
                <h2>
                  Benefits for Partners
                </h2>

              </div>
            </div>

            <div className={`${style.grid.span(7)} text-white`}>
              <ProvedChips data={chipsData} />
            </div>
          </div>
        </div>
      </section>
      <div
        className=""
        style={{ backgroundPosition: "center" }}
      >
      <PartnerFormSection countryList={countryList} />

        <div className={style?.spacer?.base}></div>
      </div>
      <section class="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover bg-fixed pt-7">
        <div className="container mx-auto">

          <h2 class="text-2xl sm:text-3xl md:text-4xl font-bold mb-10">
            Success Stories From Our Partners
          </h2>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 px-10">

            <div class="bg-white rounded-lg shadow-md p-6 2xl:p-9 hover:shadow-lg transition">
              <h4 class="text-lg font-semibold mb-4">
                Global Cloud Partnership With AWS
              </h4>
              <p class="text-gray-600 text-sm leading-relaxed">
                Delivered cloud-native enterprise app, reduced deployment time by 30%,
                and improved scalability.
              </p>
            </div>

            <div class="bg-white rounded-lg shadow-md p-6 2xl:p-9 hover:shadow-lg transition">
              <h4 class="text-lg font-semibold mb-4">
                Strategic Alliance With Healthcare Consulting Firm
              </h4>
              <p class="text-gray-600 text-sm leading-relaxed">
                Joint go-to-market and product development helped acquire 15+ new clients
                in 12 months.
              </p>
            </div>

            <div class="bg-white rounded-lg shadow-md p-6 2xl:p-9 hover:shadow-lg transition">
              <h4 class="text-lg font-semibold mb-4">
                SaaS Delivery For A FinTech Startup
              </h4>
              <p class="text-gray-600 text-sm leading-relaxed">
                Enabled fast go-to-market in the US & UK with Seasia providing full backend support.
              </p>
            </div>

          </div>
        </div>

      </section>


      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover bg-fixed py-20">
        <CaseStudies title="" />
      </section>

      <section className="bg-[url('/images/cta-bg.webp')] py-20 px-3 2xl:px-0" data-aos="fade-up">
        <h2 className="text-center sm:max-w-[70%] sm:mx-auto" data-aos="fade-up"
          data-aos-delay="300">Let’s Create a <span className="text-primary">Win-Win Future – Together  </span></h2>
        <p className="sm:mt-4 mb-5 w-full sm:text-center sm:max-w-[70%] mx-auto" data-aos="fade-up"
          data-aos-delay="600">
          Whether you're a tech innovator, a business consultant, or a global enterprise, Seasia’s partnership ecosystem is designed to amplify your growth.
        </p>


        <div className="text-center  mt-5" data-aos="fade-up"
          data-aos-delay="900">
          <Link href="/contact" className="btn bg-white  btn-outline">
            Become a Partner
            <span className="text-primary">
              <Icons.BtnArrow />
            </span>
          </Link>
        </div>
      </section>
    </main>
    </ServiceMetadataLayout>
  );
}
