"use client";

import AOSWrapper from "../../AOSWrapper";

const headingLines = [
  "Humans Define Intent.",
  "AI Accelerates Execution.",
];

const comparisonRows = [
  {
    human: "Solution Architects",
    ai: "AI copilots for code generation, review, and engineering assistance",
    accent: "left",
  },
  {
    human: "QA Engineers",
    ai: "Testing agents for automated regression, UI & functional validation, and quality checkss",
    accent: "leftCenter",
  },
  {
    human: "DevOps Specialists",
    ai: "Deployment intelligence for release scoring and rollback readiness",
    accent: "center",
  },
  {
    human: "Business Analysts",
    ai: "Workflow automation for process mapping and optimization signals",
    accent: "right",
  },
  {
    human: "Domain Consultants",
    ai: "Domain AI agents trained on vertical-specific patterns",
  },
];



const HumanAiIntentSection = () => {
  return (
    <section
      data-scroll-section
      aria-label="Humans define intent, AI accelerates execution"
      className="human-ai-intent-section relative overflow-hidden bg-[#1B1B1B] !bg-[url(/revamp/humanSystemNew.webp)] bg-cover bg-no-repeat pb-14 pt-16 sm:pb-16 sm:pt-20 lg:pb-20 lg:pt-24 z-[1]
      smbefore:content-[''] before:absolute before:w-[100%] xl:before:w-[58%] before:ml-auto before:inset-0
      before:bg-[rgba(0,0,0,0.51)] before:backdrop-blur-[17.5px] image-blur"
    >
      <div className="container relative mx-auto px-4 md:px-12 2xl:px-12 py-8">
        <AOSWrapper>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-x-14 lg:gap-y-0 xl:gap-x-16 items-center">
            {/* Left column — headline + head graphic */}
            <div className="relative col-span-1 lg:col-span-5 lg:pr-4">


              <div className="relative z-[1]">
                <h3
                  data-aos="fade-up"
                  className="max-w-[480px] text-[30px] font-bold leading-[1.18] tracking-tight text-white sm:text-[36px] lg:text-[40px] xl:text-[44px]"
                >
                  {headingLines.map((line) => (
                    <span key={line} className="mt-1 block first:mt-0">
                      {line}
                    </span>
                  ))}
                </h3>
                <p
                  data-aos="fade-up"
                  data-aos-delay="80"
                  className="mt-5 max-w-[480px] text-[15px] leading-[1.75] text-[#d4d4d4] sm:mt-6 sm:text-base"
                >
                  Every Seasia Pod operates on one principle: expert humans own the architecture, quality, governance, and outcomes. Automated workflows, AI agents, and AI orchestration help teams move faster across planning, engineering, testing, and release without compromising governance or accountability.
                </p>
              </div>
            </div>

            {/* Right column — comparison table */}
            <div className="col-span-1 lg:col-span-7">
              <div
                data-aos="fade-up"
                data-aos-delay="100"
                className="grid gap-x-10 grid-cols-2"
              >
                <p className="pb-5 text-base font-semibold text-[#337BFF] sm:text-[17px] lg:text-2xl">
                  Human Systems
                </p>
                <p className="pb-5 text-base font-semibold text-[#337BFF] sm:text-[17px] lg:text-2xl">
                  AI Systems
                </p>
              </div>

         
              <div className="border-t border-[#333333] w-full">
                {comparisonRows.map((row, index) => (
                  <div
                    key={row.human}
                    data-aos="fade-up"
                    data-aos-delay={140 + index * 60}
                    className="relative border-b border-[#333333] w-full"
                  >
                    <div className="grid   items-center gap-6 py-6 grid-cols-4 sm:gap-8 lg:py-5 w-full">

                      {/* Left Content */}
                      <div className="col-span-1">
                        <p className="text-[15px] font-medium leading-snug text-white sm:text-base">
                          {row.human}
                        </p>
                      </div>

                      {/* Center Icons */}
                      <div className=" items-center  sm:flex col-span-1 relative ">

                        {/* Left Line */}
                        <div className="hidden sm:block relative h-[1px] w-12 overflow-hidden rounded-full bg-[#3A3A3A]">

                          {/* Static Blue Glow */}
                          <span className="absolute inset-0 bg-[#337BFF]/30" />

                          {/* Moving Highlight */}
                          <span className="absolute inset-0 animate-[leftFlow_2s_linear_infinite] bg-gradient-to-r from-transparent via-white to-[#337BFF]" />
                        </div>

                        {/* Center Icon */}
                        <div className="relative  mx-2 flex h-8 w-8 items-center justify-center">

                          {/* Outer Pulse Ring */}
                          {/* <span className="absolute inset-0 rounded-md border border-[#337BFF]/40 animate-ping" /> */}

                          {/* Rotating Gradient Border */}
                          {/* <div className="absolute inset-0 rounded-md bg-[conic-gradient(from_0deg,_#337BFF,_white,_#337BFF)] animate-spin [animation-duration:3s]" /> */}

                          {/* Inner Box */}
                          <div className="relative z-10 flex h-[30px] w-[30px] items-center justify-center rounded-md  bg-[#0D0D0D] ">

                            {/* Plus Icon */}
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              role="img"
                              aria-label="Human and AI collaboration"
                              className="h-5 w-5 animate-pulse text-white drop-shadow-[0_0_8px_#337BFF]"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth={2.8}
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M12 5v14m-7-7h14"
                              />
                            </svg>
                          </div>
                        </div>

                        {/* Right Line */}
                        <div className="hidden sm:block relative h-[1px] w-12 overflow-hidden rounded-full bg-[#3A3A3A]">

                          {/* Static Blue Glow */}
                          <span className="absolute inset-0 bg-[#337BFF]/30" />

                          {/* Moving Highlight */}
                          <span className="absolute inset-0 animate-[rightFlow_2s_linear_infinite] bg-gradient-to-l from-transparent via-white to-[#337BFF]" />
                        </div>
                      </div>
                      {/* Right Content */}
                      <div className="col-span-2 ">
                        <p className="text-[14px] leading-[1.65] text-[#b3b3b3] sm:text-[15px]">
                          {row.ai}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>


              <div
                data-aos="fade-up"
                data-aos-delay="100"
                className="mt-16 grid grid-cols-1"
              >
                <p className="mx-auto pb-4 text-center text-base font-semibold text-[#337BFF] sm:text-[17px] lg:text-3xl">
                  " AI improves the engineering system. Human accountability governs the
                  result "
                </p>

                {/* Bottom Center Animated Line */}
                <div className="flex justify-center">
                  <div className="relative h-[2px] w-1/8 overflow-hidden rounded-full bg-[#3A3A3A]">

                    {/* Static Blue Glow */}
                    <span className="absolute inset-0 bg-[#337BFF]/30" />

                    {/* Moving White + Blue Highlight */}
                    <span className="absolute inset-0 animate-[centerFlow_2s_linear_infinite] bg-gradient-to-r from-transparent via-white to-[#337BFF]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AOSWrapper>


      </div>
    </section>
  );
};

export default HumanAiIntentSection;
