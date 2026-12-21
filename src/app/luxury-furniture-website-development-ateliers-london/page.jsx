import InnerBanner from "../components/InnerBanner";
import * as style from "../components/primitives/common";
import HeroSection from "../components/HeroSection";
import Feature from "../components/Feature";
import ProjectOverview from "../components/ui/ProjectOverview";
import FlexiCard from "../components/FlexiCard";
import * as AteliersIcons from "./ateliersIcons";
import Bulletsection from "../components/Bulletsection";
import * as Icons from "../components/icons";
import { caseStudiesData, healthcareData } from "../data/ateliers-london";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import Link from "next/link";
export default function AteliersLondon() {
  const techStackNlpConputerVisionData = [
    {
      category: "Framework",
      items: [{ name: "Wordpress", icon: "/images/icons/wordpress.svg" }],
    },
    {
      category: "Language",
      items: [{ name: "PHP", icon: "/images/icons/php.svg" }],
    },
    {
      category: "Database",
      items: [{ name: "MySQL", icon: "/images/icons/mySql.svg" }],
    },
    {
      category: "Hosting",
      items: [
        { name: "Apache Server", icon: "/images/icons/apacheServer.svg" },
      ],
    },
  ];
  return (
    <main>
      <HeroSection
        imageSrc="/images/ateliersBanner.png"
        title={`Crafting a Digital Showcase for Bespoke Luxury with<span class='text-primary'> Ateliers London's Transformation</span>`}
        paragraph="Ateliers London, one of the UK’s most respected bespoke furniture manufacturers, needed a digital platform capable of mirroring the craftsmanship, precision, and exclusivity that define their brand. Seasia Infotech partnered with them to build a custom WordPress-based eCommerce and portfolio ecosystem that elevates their global presence, streamlines inquiries, and enhances trade-client engagement. "
        paragraph1=" "
        buttonText="Elevate Your Luxury Brand"
        buttonLink="/contact"
        paddingY="2xl:py-7 py-16"
        blurEffect=""
      />

      <section className="px-2 xl:px-10">
        <ProjectOverview
          bgImage="/images/portfolio-bg.webp"
          title="Overview"
          paragraphs={[
            "Ateliers London is a distinguished luxury furniture manufacturer specializing in bespoke upholstery and cabinetry. Their offering spans handcrafted sofas, chairs, beds, cabinetry, tables, benches, and intricate custom furnishings – all crafted using premium hardwoods, veneers, metals, stone, and fine fabrics. With a clientele ranging from interior designers and architects to global hospitality and private clients, the brand required a digital presence that could do justice to its artistry and depth of customization.",

            "Seasia Infotech was engaged to design and develop a full-scale eCommerce + digital showroom experience, one that could convey the brand’s luxurious identity, display a wide collection of in-stock and bespoke pieces, and support global custom-order operations.",
          ]}
          industryLabel="INDUSTRY"
          industryName="Luxury Furniture Manufacturing"
          durationLabel="PROJECT DURATION"
          durationValue={`12 Months`}
          mainImage="/images/ateliersOverview.png"
        />
      </section>

      <section className="bg-[url('/images/feature-bg.webp')]  ">
        <div className=" py-20 bg-[#FFFFFF82] -translate-y-10 backdrop-blur-lg lg:max-w-[1700px] lg:mx-auto ">
          <h2 className="text-center">Project Scope & Challenges</h2>
          <p className="text-center mt-2">
            Ateliers London needed more than a standard retail website. Their
            business model blends stocked products with one-off bespoke
            creations, <br />
            making flexibility and detail-rich presentation essential. 
            <br />
            Key Challenges Included: 
          </p>
          <Feature
            title="Challenges Encountered"
            linkText=""
            linkHref=""
            caseStudies={caseStudiesData}
          />
        </div>
      </section>

      <section className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
        <div className="container mx-auto">
          <div className=" backdrop-blur-lg shadow-2xl bg-black/10 px-3 2xl:p-20">
            <h2 className="text-center text-white">Seasia’s Solution</h2>
            <p className="text-center text-white  sm:mx-auto sm:max-w-[90%]">
              Seasia Infotech engineered a tailored digital platform using
              WordPress as the core CMS, enhanced with custom modules and a
              bespoke theme to support the dynamic nature of Ateliers London’s
              offerings.
            </p>
            <p className="text-center text-white  sm:mx-auto font-bold">
              Key Deliverables Offered:
            </p>
            <div
              className={`${style.grid.base} mt-1 xl:mt-20 legacy items-center justify-center`}
            >
              <div className={`${style.grid.span(4)} text-white legacy-item `}>
                <FlexiCard
                  title={""}
                  description={
                    <>
                      A custom-built catalogue for all in-stock items with
                      detailed product pages, imagery, variations, and inquiry
                      options. 
                    </>
                  }
                  icon={<AteliersIcons.Legal5 />}
                />
              </div>

              <div className={`${style.grid.span(4)} text-white legacy-item `}>
                <FlexiCard
                  title={""}
                  description={
                    <>
                      Advanced navigation allowing users to refine by product
                      type, materials, finishes, or availability, critical for a
                      luxury brand with hundreds of variations. 
                    </>
                  }
                  icon={<AteliersIcons.Legal6 />}
                />
              </div>

              <div
                className={`${style.grid.span(4)} text-white legacy-item legacy-item-right`}
              >
                <FlexiCard
                  title={""}
                  description={
                    <>
                      Framework to manage custom-made orders, accommodating
                      unique specifications, upholstery details, dimensions, and
                      premium material selections.
                    </>
                  }
                  icon={<AteliersIcons.Legal7 />}
                />
              </div>
              <div className={`${style.grid.span(4)} text-white legacy-item`}>
                <FlexiCard
                  title={""}
                  description={
                    <>
                      A dedicated “Projects” section highlighting completed
                      bespoke works across residential, hospitality, commercial,
                      and yacht sectors. 
                    </>
                  }
                  icon={<AteliersIcons.Legal8 />}
                />
              </div>
              <div className={`${style.grid.span(4)} text-white legacy-item`}>
                <FlexiCard
                  title={""}
                  description={
                    <>
                      A secure login area offering preferred clients access to
                      exclusive pricing,  additional product information, and
                      personalized content. 
                    </>
                  }
                  icon={<AteliersIcons.Legal9 />}
                />
              </div>
              <div
                className={`${style.grid.span(4)} text-white legacy-item legacy-item-right`}
              >
                <FlexiCard
                  title={""}
                  description={
                    <>
                      A backend CRM integration enabling seamless management of
                      inventory, project inquiries, client communication, and
                      order tracking. 
                    </>
                  }
                  icon={<AteliersIcons.Legal10 />}
                />
              </div>

              <div className={`${style.grid.span(4)} text-white legacy-item`}>
                <FlexiCard
                  title={""}
                  description={
                    <>
                      A refined UI/UX optimized for mobile and desktop, ensuring
                      the digital platform mirrors the luxury, precision, and
                      craftsmanship of the brand. 
                    </>
                  }
                  icon={<AteliersIcons.Legal11 />}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <AOSWrapper>
        <TechStackSection
          title="Tools & Technologies We Leverage"
          techStackData={techStackNlpConputerVisionData}
        />
      </AOSWrapper>

      <section>
        <Bulletsection {...healthcareData} />
      </section>

      <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-3 2xl:px-0">
        <h2 className="sm:text-center sm:max-w-[70%]  sm:mx-auto">
          Bring Your Craftsmanship to the{" "}
          <span className="text-primary">Digital World</span>
        </h2>

        <p className="sm:mt-2 mb-5 w-full sm:text-center sm:max-w-[70%] mx-auto">
          Luxury brands require digital ecosystems that reflect quality,
          precision, and trust. Seasia Infotech builds high-performance,
          design-led platforms that elevate brand identity and streamline
          customer engagement, just as we did for Ateliers London. 
        </p>
        <div className="sm:text-center mt-7">
          <Link href="/contact" className="btn bg-white btn-outline">
            Build Your Next Experience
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
    </main>
  );
}
