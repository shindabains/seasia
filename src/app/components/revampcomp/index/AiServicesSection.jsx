import Link from "next/link";
import AOSWrapper from "../../AOSWrapper";
import {
  HomeAiCognitive,
  HomeAppDev,
  HomeCloudInfra,
} from "../../Homepageicon";
import { BtnCircleChevron } from "../../icons/home";

const FeatureArrow = () => (
  <span className="mt-[2px] shrink-0 text-[15px] text-white" aria-hidden>
    <svg width="19" height="15" viewBox="0 0 19 15" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M18.3252 8.07112C18.7157 7.6806 18.7157 7.04743 18.3252 6.65691L11.9612 0.292946C11.5707 -0.0975785 10.9375 -0.0975785 10.547 0.292946C10.1565 0.68347 10.1565 1.31664 10.547 1.70716L16.2038 7.36401L10.547 13.0209C10.1565 13.4114 10.1565 14.0446 10.547 14.4351C10.9375 14.8256 11.5707 14.8256 11.9612 14.4351L18.3252 8.07112ZM0 7.36401V8.36401H17.6181V7.36401V6.36401H0V7.36401Z" fill="white"/>
</svg>

  </span>
);

export const defaultAiServicesContent = {
  ariaLabel: "AI services for modern enterprises",
  heading: "AI Services for Modern Enterprises",
  description:
    "Focused enterprise solutions built around what modern businesses are prioritizing most: AI, scalability, and operational efficiency.",
  services: [
    {
      id: "generative-ai",
      Icon: HomeAiCognitive,
      title: "Generative AI & LLM Development",
      subtitle: "Build Custom AI Products That Actually Work",
      description:
        "From RAG-powered knowledge systems and AI copilots to autonomous agent frameworks and domain-specific LLMs, we develop AI solutions that combine advanced reasoning, enterprise integrations, and operational scalability.",
      features: [
        "LLM & Generative AI solutions",
        "RAG & document intelligence platforms",
        "Agentic AI systems",
        "AI chatbots and copilots",
        "Enterprise AI workflow automation",
      ],
      ctaLabel: "EXPLORE SERVICES",
      href: "/ai-cognitive-technology",
    },
    {
      id: "custom-software",
      Icon: HomeAppDev,
      title: "Custom Software Engineering",
      subtitle: "Software Built for Business, Not Off-the-Shelf",
      description:
        "Whether you're modernizing legacy infrastructure, replacing disconnected workflows, or creating new digital products, we design & engineer scalable enterprise AI & custom software solutions built around your operational goals.",
      features: [
        "Legacy Modernization & Platform",
        "Reengineering",
        "Enterprise Workflow Automation",
        "AI-Native Product Development",
        "Cloud-Native & Distributed Systems",
      ],
      ctaLabel: "SEE OUR WORK",
      href: "/software-development-services",
    },
    {
      id: "cloud-devsecops",
      Icon: HomeCloudInfra,
      title: "Cloud Modernization & DevSecOps",
      subtitle: "Migrate. Modernize. Secure. Zero Downtime.",
      description:
        "Our cloud and platform engineering teams help organizations improve reliability, strengthen security, accelerate releases, and build infrastructure capable of supporting the next generation of AI-driven initiatives.",
      features: [
        "Cloud & Platform Modernization",
        "DevSecOps Transformation",
        "Multi-Cloud Architecture (AWS, Azure, GCP)",
        "Security & Compliance Engineering",
        "Infrastructure as Code & Automation",
      ],
      ctaLabel: "TALK TO A CLOUD EXPERT",
      href: "/cloud-modernization-services",
    },
  ],
};

const ServiceCard = ({ service, aosDelay }) => {
  const { Icon, title, subtitle, description, features, ctaLabel, href } =
    service;

  return (
    <article
      data-aos="fade-up"
      data-aos-delay={aosDelay}
      className="flex h-full flex-col bg-[#040526] px-6 py-8 sm:px-8 sm:py-10 border-r-0"
    >
      <div className="mb-6 flex h-[52px] w-[52px] items-center [&_path]:fill-white [&_svg]:h-full [&_svg]:w-full">
        <Icon />
      </div>

      <h5 className="!text-[24px] !font-bold leading-snug text-white sm:text-[22px]">
        {title}
      </h5>
      <p className="mt-2 !text-[18px] font-semibold leading-snug text-white/90">
        {subtitle}
      </p>
      <p className="mt-4 flex-grow text-[14px] leading-[1.75] text-[#b8b8b8] sm:text-[15px]">
        {description}
      </p>

      <ul className="mt-6 space-y-2.5">
        {features.map((feature) => (
          <li key={feature} className="flex items-center gap-2.5">
            <FeatureArrow />
            <span className="text-[18px] leading-[1.6] text-[#d4d4d4] ">
              {feature}
            </span>
          </li>
        ))}
      </ul>

      <Link
        href={href}
        className="mt-8 inline-flex items-center gap-2 text-[16px] font-bold uppercase tracking-[0.06em] text-white transition-colors border border-white rounded-full w-max px-5 py-3 sm:text-[16px]"
      >
        {ctaLabel}
        <BtnCircleChevron className="h-6 w-6 shrink-0" />
      </Link>
    </article>
  );
};

const AiServicesSection = ({
  ariaLabel = defaultAiServicesContent.ariaLabel,
  heading = defaultAiServicesContent.heading,
  description = defaultAiServicesContent.description,
  services = defaultAiServicesContent.services,
}) => {
  return (
    <section
      data-scroll-section
      aria-label={ariaLabel}
      className="relative bg-[#040526] bg-cover bg-center bg-no-repeat py-16 sm:py-20 lg:py-24"
      style={{ backgroundImage: "url('/images/ai-service-modern.png')" }}
    >
      <div className="container mx-auto px-4 md:px-12 2xl:px-12">
        <AOSWrapper>
          <div className="mx-auto max-w-[1060px] text-center">
            <h2
              data-aos="fade-up"
              className="text-[28px] font-bold leading-[1.2] tracking-tight text-white sm:text-[34px] lg:text-[40px]"
            >
              {heading}
            </h2>
            <p
              data-aos="fade-up"
              data-aos-delay="60"
              className="mx-auto mt-4 max-w-[960px] text-[15px] leading-[1.75] text-[#b8b8b8] sm:mt-5 sm:text-base"
            >
              {description}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 lg:grid-cols-3 lg:gap-5 lg:divide-x lg:divide-white/10">
            {services.map((service, index) => (
              <ServiceCard
                key={service.id}
                service={service}
                aosDelay={80 + index * 60}
              />
            ))}
          </div>
        </AOSWrapper>
      </div>
    </section>
  );
};

export default AiServicesSection;
