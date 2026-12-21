
"use client";
import { BtnArrowBlue } from "../icons/home";
import AnimatedBorderButton from "../ui/AnimatedBorderButton";

export const defaultIndexBannerContent = {
  srOnlyTitle: "Enterprise AI Solutions, Engineered for Impact",
  cardContent: (
    <span>
      For 25+ years, we have shipped enterprise software across every layer of
      the stack. Now, that depth powers{" "}
      <span className="text-primary font-semibold">AI-native Pods:</span>{" "}
      domain-expert teams structured around governance, intelligence, and outcomes
      from day one.
    </span>
  ),
  headingLines: [
    { text: " AI-Native ", primary: true },
    { text: "Engineering for" },
    { text: "Enterprise Transformation" },
  ],
  descriptions: [],
  ctaText: "Talk to an Expert",
  ctaHref: "/contact",
};

const trustedPartners = [
  { src: "/images/homepage-logos/aws-enhanced.svg", alt: "AWS Partner Network", width: 139, height: 61, logoHeight: 62.4 },
  { src: "/images/homepage-logos/salesforce-enhanced.svg", alt: "Salesforce Partner", width: 141, height: 68, logoHeight: 62.4 },
  { src: "/images/homepage-logos/shopify-enhanced.svg", alt: "Shopify Partners", width: 154, height: 46, logoHeight: 52.8 },
  { src: "/images/homepage-logos/zoho-partner-enhanced.svg", alt: "Zoho Partners", width: 121, height: 36, logoHeight: 43.2 },
];

const IndexBanner = ({
  srOnlyTitle = defaultIndexBannerContent.srOnlyTitle,
  cardContent = defaultIndexBannerContent.cardContent,
  headingLines = defaultIndexBannerContent.headingLines,
  descriptions = defaultIndexBannerContent.descriptions,
  ctaText = defaultIndexBannerContent.ctaText,
  ctaHref = defaultIndexBannerContent.ctaHref,
  descriptionClass = "",
  showPartners = false,
}) => {
  const hasDescriptions = descriptions.length > 0;

  return (
    <>
      <h1 className="sr-only hidden">{srOnlyTitle}</h1>
      <div
        className="
    hidden lg:block absolute
    2xl:bottom-10 2xl:right-10
    bottom-5 right-8
    z-20 p-3 2xl:p-7
    bg-[#FFFFFF98]
    min-h-[96px]
    max-w-[250px] 2xl:max-w-[340px]
    shadow-sm
    backdrop-blur-[35px]
    border-[12px] border-[#337BFF1A]
  "
      >
        <div className="2xl:text-lg 2xl:leading-snug text-[#242424]">
          {typeof cardContent === "string" ? <span>{cardContent}</span> : cardContent}
        </div>
      </div>
      <div className="container mx-auto lg:px-12 px-4">
        <div
          className={`${
            showPartners
              ? "min-h-0"
              : hasDescriptions
              ? "min-h-[380px] sm:min-h-[420px] lg:min-h-[480px]"
              : "min-h-[280px] sm:min-h-[320px] lg:h-[400px]"
          } w-full max-w-[920px] text-left px-2 lg:w-[70%]`}
        >
          <div className="text-[32px] xl:text-[52px] 2xl:text-[72px] font-black 2xl:leading-[90px] leading-tight mb-4 2xl:mb-8">
            {headingLines.map((line, index) => (
              <span key={line.text}>
                {index > 0 && <br />}
                <span className={line.primary ? "text-primary" : undefined}>
                  {line.text}
                </span>
              </span>
            ))}
          </div>

          {hasDescriptions && (
       <div className="mb-6 max-w-[300px] min-[900px]:max-w-[650px] space-y-3">
              {descriptions.map((description) => (
                <p
                  key={description}
                  className={`text-[15px] leading-relaxed text-[#242424] sm:text-base ${descriptionClass}`}
                >
                  {description}
                </p>
              ))}
            </div>
          )}

          <div className="hero-cta-row mt-6 flex min-h-[68px] w-full max-w-[650px] flex-col gap-4 lg:flex-row">
            <AnimatedBorderButton
              href={ctaHref}
              text={ctaText}
              icon={<BtnArrowBlue />}
              strokeColor="black"
              duration={3}
              className="hero-cta rounded-full bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#337BFF] focus-visible:ring-offset-2"
            />
          </div>

          {showPartners && (
            <div
              className="mt-20 w-full max-w-[880px] px-4 py-4 sm:px-5"
              style={{
                background: "rgba(255,255,255,0.92)",
                border: "1px solid #E6EEF8",
                borderRadius: 18,
                boxShadow: "0 10px 28px rgba(22, 46, 83, 0.06)",
              }}
            >
              <p
                className="flex items-center gap-2 pb-3 font-semibold uppercase"
                style={{
                  fontSize: 12,
                  letterSpacing: "0.12em",
                  color: "#546178",
                  borderBottom: "1px solid rgba(51, 123, 255, 0.14)",
                }}
              >
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#2F6BFF]" aria-hidden="true" />
                Trusted Technology Partners
              </p>
              <ul className="mt-5 mb-3 grid list-none grid-cols-2 gap-3 sm:grid-cols-4">
                {trustedPartners.map((partner) => (
                  <li
                    key={partner.src}
                    className="flex items-center justify-center bg-white px-1"
                    style={{ height: 86, borderRadius: 12, boxShadow: "0 6px 16px rgba(22, 46, 83, 0.06)" }}
                  >
                    <img
                      src={partner.src}
                      alt={partner.alt}
                      width={partner.width}
                      height={partner.height}
                      className="w-auto max-w-full object-contain"
                      style={{ height: partner.logoHeight }}
                    />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default IndexBanner;
