import Link from "next/link";
import AOSWrapper from "../../AOSWrapper";
import { BtnArrow } from "../../icons/home";

export const defaultHomeEnterpriseCtaContent = {
  ariaLabel: "Ready to build AI-native enterprise systems",
  heading: "Ready to build  AI-native enterprise systems?",
  description:
    "Transform engineering execution with AI-powered teams, governed release intelligence, and scalable enterprise modernization.",
  backgroundImage: "/revamp/readyTo.webp",
  ctaButtons: [{ label: "Schedule Consultation", href: "/contact" }],
};

const HomeEnterpriseCtaSection = ({
  ariaLabel = defaultHomeEnterpriseCtaContent.ariaLabel,
  heading = defaultHomeEnterpriseCtaContent.heading,
  description = defaultHomeEnterpriseCtaContent.description,
  backgroundImage = defaultHomeEnterpriseCtaContent.backgroundImage,
  ctaButtons = defaultHomeEnterpriseCtaContent.ctaButtons,
}) => {
  return (
    <section
      data-scroll-section
      aria-label={ariaLabel}
      className="relative overflow-hidden"
    >
      <div
        className="relative 
          before:pointer-events-none before:absolute before:inset-0 before:z-[1] before:bg-[#337BFF] before:content-['']"
      >
        <div
          className="relative z-10 px-4 py-16 sm:py-20 lg:py-24 2xl:px-12 md:px-12 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        >
          <AOSWrapper>
            <div className="mx-auto max-w-container text-center text-white">
              <h2
                data-aos="fade-up"
                className="text-[28px] font-bold leading-[1.15] tracking-tight text-white sm:text-[36px] lg:text-[44px] xl:text-[48px]"
              >
                {heading}
              </h2>
              <p
                data-aos="fade-up"
                data-aos-delay="80"
                className="mx-auto  max-w-[780px] text-[15px] leading-[1.75] text-white sm:mt-6 sm:text-base lg:text-[17px]"
              >
                {description}
              </p>

              <div
                data-aos="fade-up"
                data-aos-delay="160"
                className="mt-8 flex flex-col items-center justify-center gap-4 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-5"
              >
                {ctaButtons.map((button) => (
                  <Link
                    key={button.label}
                    href={button.href}
                    className="inline-flex items-center gap-2.5 rounded-full border-2 border-white bg-transparent px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10 sm:px-6 sm:text-base"
                  >
                    {button.label}
                    <BtnArrow className="h-5 w-5 shrink-0 text-white" />
                  </Link>
                ))}
              </div>
            </div>
          </AOSWrapper>
        </div>
      </div>
    </section>
  );
};

export default HomeEnterpriseCtaSection;
