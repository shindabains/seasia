import Image from "next/image";
import Link from "next/link";
import PropTypes from "prop-types";
import AOSWrapper from "../../AOSWrapper";
import { BtnArrow } from "../../icons/home";

const columns = [
  { title: "Built Around the Outcome", description: "A pre-structured team of engineers, AI specialists, QA experts, solution architects, and domain consultants aligned to a defined business outcome." },
  { title: "AI-Orchestrated from Day One", description: "AI copilots, testing agents, release intelligence, workflow automation, and domain AI patterns are embedded into the engineering workflow from the start." },
  { title: "No Ramp-Up. Just Momentum", description: "Your engagement does not begin with team assembly. It begins with execution backed by domain expertise, AI orchestration, and governed delivery." },
];

const floatingIconAltText = {
  "/revamp/icon1.svg": "AI security monitoring shield",
  "/revamp/icon2.svg": "AI neural network and data signals",
  "/revamp/icon3.svg": "Business intelligence analytics",
  "/revamp/icon4.svg": "Stacked analytics dashboards",
  "/revamp/icon5.svg": "EQIP Intelligent QA",
  "/revamp/icon6.svg": "Cloud automation and connected services",
  "/revamp/icon7.svg": "Intelligent document processing",
  "/revamp/icon8.svg": "Healthcare AI assistant",
  "/revamp/icon9.svg": "Connected digital devices",
  "/revamp/icon10.svg": "AI-enabled digital interaction",
};

/** 2xl (1536px+): your original values — unchanged */
const floatingIcons2xl = [
  { src: "/revamp/icon6.svg", top: "6%", left: "7%", size: 70 },
  { src: "/revamp/icon10.svg", top: "13%", left: "31%", size: 59 },
  { src: "/revamp/icon1.svg", top: "11%", left: "62%", size: 69 },
  { src: "/revamp/icon3.svg", top: "11%", left: "87%", size: 51 },
  { src: "/revamp/icon9.svg", top: "32%", left: "-3%", size: 69 },
  { src: "/revamp/icon7.svg", top: "28%", left: "100%", size: 49 },
  { src: "/revamp/icon5.svg", bottom: "33%", left: "-5%", size: 70 },
  { src: "/revamp/icon8.svg", bottom: "10%", left: "13%", size: 56 },
  { src: "/revamp/icon4.svg", bottom: "7%", left: "91%", size: 64 },
  { src: "/revamp/icon2.svg", bottom: "35%", left: "100%", size: 51 },
];

/** md–xl (768px–1535px): pulled inward so icons stay inside the hero */
const floatingIconsMd = [
  { src: "/revamp/icon6.svg", top: "8%", left: "14%", size: 58 },
  { src: "/revamp/icon10.svg", top: "14%", left: "33%", size: 50 },
  { src: "/revamp/icon1.svg", top: "12%", left: "58%", size: 58 },
  { src: "/revamp/icon3.svg", top: "12%", left: "82%", size: 44 },
  { src: "/revamp/icon9.svg", top: "36%", left: "8%", size: 58 },
  { src: "/revamp/icon7.svg", top: "29%", left: "92%", size: 42 },
  { src: "/revamp/icon5.svg", bottom: "34%", left: "8%", size: 58 },
  { src: "/revamp/icon8.svg", bottom: "11%", left: "16%", size: 48 },
  { src: "/revamp/icon4.svg", bottom: "15%", left: "80%", size: 54 },
  { src: "/revamp/icon2.svg", bottom: "38%", left: "92%", size: 44 },
];

const ChevronDownIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden
  >
    <path
      d="M3.5 5.25L7 8.75L10.5 5.25"
      stroke="white"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const HeroCopy = () => (
  <div className="relative z-10 mx-auto w-full max-w-[1440px] px-2 text-center sm:px-4">
    <h2
      data-aos="fade-up"
      className="text-[#141414] text-[28px] font-bold leading-[1.12] tracking-tight sm:text-[36px] lg:text-[44px]"
    >
      Introducing Seasia AI Pods
    </h2>
    <div
      data-aos="fade-up"
      data-aos-delay="60"
      className="mt-3 text-[#141414] text-[20px] font-bold !leading-[24px] !leading-tight sm:mt-3 sm:text-[26px] lg:text-[34px]"
    >
      Domain-Expert Teams, <br className="hidden sm:block"/> AI-Enabled By Design, Governed From Day One
    </div>
    <p
      data-aos="fade-up"
      data-aos-delay="120"
      className="mx-auto mt-5 max-w-[800px] text-[15px] leading-[1.75] text-[#5a5a5a] sm:mt-6"
    >
      AI Pods bring the right people, process, and proprietary delivery
      intelligence into one engagement model, so your team moves from intake to
      production without the usual ramp overhead.
    </p>

    <div
      data-aos="fade-up"
      data-aos-delay="180"
      className="mt-7 flex justify-center sm:mt-9"
    >
      <Link href="/contact" className="btn btn-primary 2xl:px-5 px-2 2xl:text-lg text-sm">

        Explore All AI Pods
        <span aria-hidden="true">
          <BtnArrow />
        </span>
      </Link>
    </div>
  </div>
);

const FloatingIcon = ({ icon, index, className = "" }) => {
  const anchorClass = icon.top
    ? "top-0 -translate-y-1/2"
    : "bottom-0 translate-y-1/2";

  return (
    <div
      data-aos="fade-in"
      data-aos-delay={index * 45}
      className={`absolute z-[1] hidden -translate-x-1/2 ${anchorClass} ${className}`}
      style={{
        top: icon.top,
        bottom: icon.bottom,
        left: icon.left,
      }}
    >
      <div
        className="pods-icon-float"
        style={{ animationDelay: `${index * 0.35}s` }}
      >
        <Image
          src={icon.src}
          alt={floatingIconAltText[icon.src]}
          width={icon.size}
          height={icon.size}
          unoptimized
          style={{ width: icon.size, height: icon.size }}
          className="max-w-none shrink-0 object-contain"
        />
      </div>
    </div>
  );
};

FloatingIcon.propTypes = {
  icon: PropTypes.shape({
    src: PropTypes.string.isRequired,
    top: PropTypes.string,
    bottom: PropTypes.string,
    left: PropTypes.string.isRequired,
    size: PropTypes.number.isRequired,
  }).isRequired,
  index: PropTypes.number.isRequired,
  className: PropTypes.string,
};

const SeasiaAIPodsSection = () => {
  return (
    <section
      data-scroll-section
      aria-label="Introducing Seasia AI Pods"
      className="relative overflow-hidden bg-white pt-14 sm:pt-16 lg:pt-20 !pb-0 bg-no-repeat bg-cover"
    >


      <div className="container relative z-10 mx-auto px-4 md:px-12 2xl:px-12">
        <AOSWrapper>
          <div className="relative mx-auto w-full max-w-[1110px]">
            <div className="relative mx-auto min-h-0 md:min-h-[520px] lg:min-h-[560px]">
              <div className="pointer-events-none absolute inset-0 hidden md:block">
                {floatingIconsMd.map((icon, index) => (
                  <FloatingIcon
                    key={`md-${icon.src}`}
                    icon={icon}
                    index={index}
                    className="xl:block 2xl:hidden"
                  />
                ))}
                {floatingIcons2xl.map((icon, index) => (
                  <FloatingIcon
                    key={`2xl-${icon.src}`}
                    icon={icon}
                    index={index}
                    className="hidden 2xl:block min-[1920px]:hidden"
                  />
                ))}
              </div>

              <div className="relative flex flex-col items-center justify-center py-6 md:absolute md:inset-0 md:py-12">
                <HeroCopy />
              </div>
            </div>

            <div className="relative mx-auto mt-12 max-w-[1160px] sm:mt-14 lg:mt-16">
              <div
                className="absolute left-1/2 top-0 z-20 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#337BFF] shadow-[0_4px_20px_rgba(51,123,255,0.4)]"
                aria-hidden
              >
                <ChevronDownIcon />
              </div>

              <div
                data-aos="fade-up"
                data-aos-delay="260"
                className={[
                  "overflow-hidden bg-white",
                  "shadow-[0_10px_56px_rgba(0,0,0,0.09)]", // your first shadow
                  "backdrop-blur-[35px]",                 // converted from backdrop-filter
                  "shadow-[0_4px_54px_0px_#0000000F]"

                ].join(" ")}
              >
                <div className="grid grid-cols-1 md:grid-cols-3">
                  {columns.map(({ title, description }, index) => (
                    <div
                      key={title}
                      className={[
                        "px-7 py-8 sm:px-9 sm:py-9",
                        index < columns.length - 1
                          ? "border-b border-[#ebebeb] md:border-b-0 md:border-r md:border-[#ebebeb]"
                          : "",
                      ].join(" ")}
                    >
                      <span className="text-left  font-bold mb-5 leading-[1.7] text-[#3d3d3d] !text-lg sm:text-xl ">
                        {title}
                      </span>
                      <p className="text-left text-[14px] font-normal leading-snug text-[#3d3d3d] ">
                        {description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </AOSWrapper>
      </div>
    </section>
  );
};

export default SeasiaAIPodsSection;
