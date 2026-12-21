"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { BtnArrowBlueStatic as BtnArrowBlue } from "./icons/home";

const HomecaseStudies = dynamic(() => import("./Homecasestudies"), { ssr: true });
const RealStoriesMobile = dynamic(() => import("./ui/HomepageStoriesMobile"), { ssr: false });

export default function HomePortfolioSection({ heading }) {
  return (
    <section
      data-scroll-section
      className="bg-no-repeat bg-cover px-4 py-10 sm:px-0 sm:py-20"
    >
      {heading ? (
        <div className="container mx-auto mb-10 mt-2 flex flex-col justify-between gap-4 px-4 sm:flex-row md:px-6 2xl:px-0">
          <div className="2xl:px-0">
            <h3 className="!text-[32px] leading-1.5 sm:max-w-[100%] 2xl:!text-[52px]">
              {heading}
            </h3>
            <p className="mt-4 max-w-5xl">
              Our portfolio is measured by the business impact created: release cycles compressed, risk reduced, workflows automated, and enterprise systems made easier to operate.
            </p>
          </div>
          <Link
            className="btn btn-lg text-base! btn-outline bg-white text-[#2C2C2C]"
            href="/case-study"
          >
            {" "}
            View More
            <span aria-hidden="true">
              <BtnArrowBlue className="ms-3 [&_path]:fill-[#337BFF]" />
            </span>
          </Link>
        </div>
      ) : null}
      <div className="hidden px-4 md:px-12 lg:block 2xl:px-12">
        <HomecaseStudies />
      </div>
      <div className="w-full lg:hidden">
        <RealStoriesMobile />
      </div>
    </section>
  );
}
