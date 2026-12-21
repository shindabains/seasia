import Link from "next/link";
import * as Icons from "../components/icons";
import { ctaContent } from "./caseStudyData";

export default function ElectricFreightCta() {
  return (
    <section className="bg-[url('/images/cta-bg.webp')] py-10 sm:py-20 px-3 2xl:px-0">
      <h2 className="sm:text-center sm:mx-auto">
        {ctaContent.titleLead}{" "}
        <span className="text-primary">{ctaContent.titleHighlight}</span>
        <br />
        <span className="text-primary">{ctaContent.titleHighlightLine2}</span>{" "}
        {ctaContent.titleTail}
      </h2>
      <p
        className="mb-5 mt-4"
        style={{ maxWidth: "1030px", marginLeft: "auto", marginRight: "auto", textAlign: "center" }}
      >
        {ctaContent.paragraph}
      </p>
      <div className="sm:text-center mt-5">
        <Link href={ctaContent.buttonLink} className="btn bg-white btn-outline">
          {ctaContent.buttonText}
          <span className="text-primary">
            <Icons.BtnArrow />
          </span>
        </Link>
      </div>
    </section>
  );
}
