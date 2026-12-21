import Link from "next/link";
import AOSWrapper from "../../AOSWrapper";
import {
  HomeAiCognitive,
  HomeAppDev,
  HomeCloudInfra,
  HomeDataAnalytics,
  HomeEnterpriseCyber,
  HomeQAAIPower,
} from "../../Homepageicon";
import { BtnCircleChevron } from "../../icons/home";

const enterpriseServices = [
  {
    id: "ai-cognitive",
    icon: HomeAiCognitive,
    title: "AI & Cognitive Technologies",
    description:
      "Embed GenAI, machine learning, NLP, and computer vision into real workflows, not isolated experiments.",
    href: "/ai-cognitive-technology",
  },
  {
    id: "enterprise-app",
    icon: HomeAppDev,
    title: "Enterprise Application Engineering",
    description:
      "Build mobile, web, and API-first products with scalable architectures, secure integrations, and outcome-measured milestones.",
    href: "/enterprise-application-development",
  },
  {
    id: "cloud-infra",
    icon: HomeCloudInfra,
    title: "Cloud & Infrastructure",
    description:
      "Modernize, migrate, and operate on AWS, Azure, or GCP with DevOps-native pipelines and zero-trust architecture.",
    href: "/cloud-modernization-services",
  },
  {
    id: "data-analytics",
    icon: HomeDataAnalytics,
    title: "Data, Analytics & BI",
    description:
      "Turn operational data into decision systems through dashboards, predictive models, DataOps pipelines, and business intelligence platforms.",
    href: "/bi-data-analytics",
  },
  {
    id: "quality-engineering",
    icon: HomeQAAIPower,
    title: "Quality Engineering",
    description:
      "Use AI-powered testing, automated regression, quality intelligence, and release intelligence to ship with confidence.",
    href: "/quality-engineering-services",
  },
  {
    id: "cybersecurity",
    icon: HomeEnterpriseCyber,
    title: "Cybersecurity & Compliance",
    description:
      "Strengthen enterprise systems with AI threat detection, IAM, compliance automation, and secure-by-design engineering for regulated industries.",
    href: "/cyber-security-services",
  },
];

const Services = () => {
  return (
    <div className="container mx-auto bg-white/50 backdrop-blur-lg py-12 sm:py-16">
      <AOSWrapper>
        <div className="mx-auto max-w-container text-center">
          <h2
            data-aos="fade-up"
            className="text-[28px] font-bold leading-[1.2] tracking-tight text-[#141414] sm:text-[34px] lg:text-[38px] xl:text-[40px]"
          >
           Deep Expertise  Across <br /> Every Layer of The Enterprise Stack
          </h2>
          <p
            data-aos="fade-up"
            data-aos-delay="60"
            className="mx-auto mt-4 max-w-[720px] text-[15px] leading-[1.75] text-[#5a5a5a] sm:mt-5 sm:text-base"
          >
            Whether you engage through an AI Pod or a custom engagement, you
            access 25+ years of proven engineering depth across
            business-critical capabilities.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 index-services-enterprise sm:mt-12">
          {enterpriseServices.map((service, index) => {
            const IconComponent = service.icon;

            return (
              <article
              key={service.id}
              data-aos="fade-up"
              data-aos-delay={80 + index * 60}
              className={`
                serv-item flex flex-col border-gray-200 sm:p-12 p-5 py-12
            
                /* Mobile & Tablet → only bottom border */
                border-x-0 border-t-0 border-b
            
                /* Reset everything on xl */
                xl:border-0
            
                /* XL → bottom border only for first row */
                ${index < 3 ? "xl:border-b" : ""}
            
                /* XL → left & right border only for center column */
                ${index % 3 === 1 ? "xl:border-l xl:border-r" : ""}
              `}
            >
                <div className="flex flex-row sm:flex-col gap-5 itmes-center sm:items-start ">
                  <div
                    className="mb-0 flex min-h-[52px] items-center"
                    role="img"
                    aria-label={`${service.title} icon`}
                  >
                    {IconComponent ? <IconComponent /> : null}
                  </div>

                  <h5 className="text-lg self-center sm:self-start !font-bold leading-snug text-[#141414]">
                    {service.title}
                  </h5>
                </div>

                <p className="mt-3 flex-grow text-[15px] leading-[1.7] text-[#4a4a4a]">
                  {service.description}
                </p>

                <Link
                  href={service.href}
                  className="mt-6 inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.04em] text-[#141414] transition-colors hover:text-[#337BFF]"
                >
                  VIEW SERVICES
                  <BtnCircleChevron className="h-6 w-6 shrink-0" />
                </Link>
              </article>
            );
          })}
        </div>
      </AOSWrapper>
    </div>
  );
};

export default Services;
