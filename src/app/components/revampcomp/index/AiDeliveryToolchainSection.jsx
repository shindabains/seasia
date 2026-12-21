import Link from "next/link";
import AOSWrapper from "../../AOSWrapper";
import { BtnArrowBlue } from "../../icons/home";
import {
  Bugbot,
  InfraLens,
  Prodacker,
} from "../../AcceleratorIcons";
import {
  AiExecutionLayer,
  HumanEngineeringLayer,
  workflowOrchestration,
  AdaptiveDelivery,
  deliveryPhilosophy,
  DevopsgenieIcon,
  AiCoachXIcon
} from "../../Homepageicon";

const deliveryLayers = [
  {
    number: "01",
    icon: AiExecutionLayer,
    title: "Plan & Architect",
    description:
      "AI-assisted engineering, code review, intelligent automation, predictive analytics, and AI-driven testing embedded into every sprint.",
  },
  {
    number: "02",
    icon: HumanEngineeringLayer,
    title: "Build & Review",
    description:
      "Expert-led architecture, QA, DevOps, and domain consulting with human accountability at every decision point.",
  },
  {
    number: "03",
    icon: workflowOrchestration,
    title: "Test & Validate",
    description:
      "Continuous lifecycle coordination through release intelligence, dependency mapping, and adaptive scheduling.",
  },
  {
    number: "04",
    icon: AdaptiveDelivery,
    title: "Release & Optimize",
    description:
      "Release automation, deployment telemetry, and operational confidence scoring across every build.",
  },
];

const toolchainTools = [
  {
    name: "Bugbot",
    icon: Bugbot,
    description:
      "Finds quality risks earlier in the engineering cycle.",
    link: "/bugbot",
  },
  {
    name: "Prodacker",
    icon: Prodacker,
    description:
      "Improves product visibility across milestones, priorities, and delivery health.",
    link: "/prodacker",
  },
  {
    name: "InfraLens",
    icon: InfraLens,
    description:
      "Surfaces infrastructure signals that affect release readiness and operating risk.",
    link: "/infralens",
  },
  {
    name: "SAM",
    icon: deliveryPhilosophy,
    description:
      "Governs delivery cadence, reporting, accountability, and stakeholder visibility.",
    link: "/seasia-agile-model",
  },
  {
    name: "DevOpsGenie",
    icon: DevopsgenieIcon,
    description:
      "Accelerates release automation and pipeline intelligence.",
    link: "/devopsgenie",
  },
  {
    name: "AI-CoachX",
    icon: AiCoachXIcon,
    description:
      "Improves team capability through guided engineering intelligence and workflow learning.                       ",
    link: "/ai-coachx",
  },
];

const AiDeliveryToolchainSection = () => {
  return (
    <section
      data-scroll-section
      aria-label="Seasia proprietary AI delivery toolchain"
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#f8fbff] to-[#f2f6fc] py-16 sm:py-20 lg:py-24"
    >
      <div className="container relative mx-auto px-4 md:px-12 2xl:px-12">
        <AOSWrapper>
          <div className="mx-auto max-w-container text-center">
            <h2
              data-aos="fade-up"
              className="text-[28px] font-bold leading-[1.2] tracking-tight text-[#141414] sm:text-[34px] lg:text-[38px] xl:text-[40px]"
            >
              Powered By  Seasia&apos;s Proprietary <br /> AI Delivery Toolchain
            </h2>
            <p
              data-aos="fade-up"
              data-aos-delay="60"
              className="mx-auto mt-4 max-w-[720px] text-[15px] leading-[1.75] text-[#5a5a5a] sm:mt-5 sm:text-base"
            >
              The intelligence layer behind how Seasia teams plan, engineer,
              test, release, and govern enterprise software.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-0 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4 gap-0">
            {deliveryLayers.map((layer, index) => {
              const LayerIcon = layer.icon;

              return (
                <article
                  key={layer.number}
                  data-aos="fade-up"
                  data-aos-delay={80 + index * 60}
                  className="group relative flex h-fit sm:min-h-[350px] flex-col justify-center overflow-hidden bg-white px-6 py-6 shadow-[0_4px_24px_rgba(0,0,0,0.06)] transition-colors duration-300  sm:min-h-[350px] sm:px-8 sm:py-7"
                >
                  <div className="flex items-center justify-between gap-2 mb-8">

                    <div
                      className="relative z-[1] text-[#337BFF] transition-colors duration-300 [&_svg]:h-11 [&_svg]:w-11 [&_path]:transition-colors [&_path]:duration-300"
                      role="img"
                      aria-label={`${layer.title} delivery layer`}
                    >
                      <LayerIcon />
                    </div>

                    <span
                      className="pointer-events-none select-none text-[32px] font-bold leading-none text-[#337BFF]/20 transition-colors duration-300  sm:right-4 sm:text-[52px]"
                      aria-hidden
                    >
                      {layer.number}
                    </span>


                  </div>

                  <h4 className="relative z-[1] text-base !font-semibold leading-snug text-[#141414] transition-colors duration-300  sm:!text-[24px]">
                    {layer.title}
                  </h4>

                  <p className="relative z-[1] mt-3 text-[13px] leading-[1.65] text-[#4a4a4a] transition-colors duration-300  sm:text-[14px] ">
                    {layer.description}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:mt-10 sm:gap-5 lg:grid-cols-3 xl:grid-cols-6">
            {toolchainTools.map((tool, index) => {
              const ToolIcon = tool.icon;

              return (
                <Link
                  key={tool.name}
                  href={tool.link}
                  data-aos="fade-up"
                  data-aos-delay={120 + index * 50}
                  className="group relative flex min-h-[200px] flex-col rounded-xl border border-transparent bg-white px-5 py-6 shadow-[0_4px_20px_rgba(0,0,0,0.06)] transition-all duration-300 hover:border-blue-500 hover:bg-[#337BFF] sm:min-h-[220px] sm:px-5 sm:py-6"
                >
                  <span aria-hidden="true">
                    <BtnArrowBlue
                      className="absolute right-4 top-4 h-7 w-7 -rotate-45 shrink-0 text-[#337BFF] transition-colors duration-300 group-hover:text-white [&_path]:fill-current"
                    />
                  </span>

                  <div
                    className="relative z-[1] mb-4 flex h-10 w-10 items-center justify-start text-[#337BFF] transition-colors duration-300 group-hover:text-white [&_svg]:h-10 [&_svg]:w-10 group-hover:[&_path]:fill-white"
                    role="img"
                    aria-label={`${tool.name} tool icon`}
                  >
                    <ToolIcon />
                  </div>

                  <p className="relative z-[1] flex-1 text-left text-[13px] leading-[1.6] text-[#4a4a4a] transition-colors duration-300 group-hover:text-white sm:text-[14px]">
                    <span className="font-bold text-[#141414] transition-colors duration-300 group-hover:text-white">
                      {tool.name}:
                    </span>{" "}
                    <br />
                    {tool.description.trim()}
                  </p>

                
                </Link>
              );
            })}
          </div>
        </AOSWrapper>
      </div>
    </section>
  );
};

export default AiDeliveryToolchainSection;
