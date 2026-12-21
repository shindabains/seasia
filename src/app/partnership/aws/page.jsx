import Link from "next/link";
import AOSWrapper from "../../components/AOSWrapper";
import Feature from "../../components/Feature";
import FlexiCard from "../../components/FlexiCard";
import * as Icons from "../../components/icons";
import * as style from "../../components/primitives/common";

const StrokeIcon = ({ children, size = 52, color = "#141414" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const outcomes = [
  {
    title: "Well-Architected by design",
    description:
      "Solutions follow the AWS Well-Architected Framework across security, reliability, performance, cost and operational excellence.",
    icon: (
      <StrokeIcon>
        <path d="M12 3 4 7v5c0 5 3.4 7.6 8 9 4.6-1.4 8-4 8-9V7l-8-4Z" />
        <path d="m9 12 2 2 4-4" />
      </StrokeIcon>
    ),
  },
  {
    title: "Faster, lower-risk migration",
    description:
      "Proven tooling and playbooks move applications, databases and data to AWS with minimal disruption.",
    icon: (
      <StrokeIcon>
        <path d="M7 7h10" />
        <path d="m13 3 4 4-4 4" />
        <path d="M17 17H7" />
        <path d="m11 13-4 4 4 4" />
      </StrokeIcon>
    ),
  },
  {
    title: "Security and compliance built in",
    description:
      "Identity, encryption, threat detection and governance guardrails are part of the foundation, not an afterthought.",
    icon: (
      <StrokeIcon>
        <rect x="5" y="11" width="14" height="9" rx="1.5" />
        <path d="M8 11V8a4 4 0 0 1 8 0v3" />
      </StrokeIcon>
    ),
  },
  {
    title: "Cost visibility and control",
    description: "FinOps practices keep spend predictable and reduce waste as you scale.",
    icon: (
      <StrokeIcon>
        <path d="M4 19V5" />
        <path d="M4 19h16" />
        <path d="m7 14 4-4 3 3 5-6" />
      </StrokeIcon>
    ),
  },
  {
    title: "Always-on resilience",
    description: "Backup, disaster recovery and observability keep critical systems available.",
    icon: (
      <StrokeIcon>
        <path d="M3 12h4l2-5 4 10 2-5h6" />
      </StrokeIcon>
    ),
  },
  {
    title: "Access to AWS innovation",
    description:
      "Adopt the latest AWS services, including generative AI, without rebuilding from scratch.",
    icon: (
      <StrokeIcon>
        <path d="M12 3v4" />
        <path d="M12 17v4" />
        <path d="m5.6 5.6 2.8 2.8" />
        <path d="m15.6 15.6 2.8 2.8" />
        <path d="M3 12h4" />
        <path d="M17 12h4" />
        <path d="m5.6 18.4 2.8-2.8" />
        <path d="m15.6 8.4 2.8-2.8" />
      </StrokeIcon>
    ),
  },
];

const services = [
  {
    title: "Cloud strategy and landing zone",
    description: "Multi-account foundations with governance, networking, and security baselines.",
  },
  {
    title: "Migration and modernization",
    description: "Rehost, replatform and refactor applications, databases and data to AWS.",
  },
  {
    title: "Containers and serverless engineering",
    description: "Cloud-native applications on EKS, ECS and Lambda built for scale.",
  },
  {
    title: "DevOps and infrastructure automation",
    description: "CI/CD pipelines and infrastructure as code for fast, repeatable delivery.",
  },
  {
    title: "Data engineering and analytics",
    description: "Data lakes, warehouses and streaming pipelines that turn data into insight.",
  },
  {
    title: "AI and machine learning",
    description: "Generative AI and ML solutions built on Bedrock and SageMaker AI.",
  },
  {
    title: "Security and governance",
    description: "Continuous compliance, threat detection and policy enforcement.",
  },
  {
    title: "Managed operations, FinOps and DR",
    description: "24x7 monitoring, cost optimization, backup and disaster recovery.",
  },
];

const serviceIcons = [
  <StrokeIcon key="s1" size={60} color="#fff"><path d="M4 7h16v10H4z" /><path d="M8 21h8" /><path d="M12 17v4" /></StrokeIcon>,
  <StrokeIcon key="s2" size={60} color="#fff"><path d="M7 7h10" /><path d="m13 3 4 4-4 4" /><path d="M17 17H7" /><path d="m11 13-4 4 4 4" /></StrokeIcon>,
  <StrokeIcon key="s3" size={60} color="#fff"><path d="M4 8h16" /><path d="M6 8v8h12V8" /><path d="M9 12h6" /></StrokeIcon>,
  <StrokeIcon key="s4" size={60} color="#fff"><circle cx="12" cy="12" r="3" /><path d="M12 3v2" /><path d="M12 19v2" /><path d="m5 5 1.5 1.5" /><path d="m17.5 17.5 1.5 1.5" /><path d="M3 12h2" /><path d="M19 12h2" /></StrokeIcon>,
  <StrokeIcon key="s5" size={60} color="#fff"><path d="M4 19V5" /><path d="M4 19h16" /><path d="m7 14 4-4 3 3 5-6" /></StrokeIcon>,
  <StrokeIcon key="s6" size={60} color="#fff"><path d="M12 3v4" /><path d="M12 17v4" /><path d="m5.6 5.6 2.8 2.8" /><path d="m15.6 15.6 2.8 2.8" /><path d="M3 12h4" /><path d="M17 12h4" /></StrokeIcon>,
  <StrokeIcon key="s7" size={60} color="#fff"><path d="M12 3 4 7v5c0 5 3.4 7.6 8 9 4.6-1.4 8-4 8-9V7l-8-4Z" /></StrokeIcon>,
  <StrokeIcon key="s8" size={60} color="#fff"><path d="M3 12h4l2-5 4 10 2-5h6" /></StrokeIcon>,
];

const stack = [
  { title: "Compute and serverless", description: "Amazon EC2, AWS Lambda, AWS Fargate, AWS Batch, EC2 Auto Scaling" },
  { title: "Containers and Kubernetes", description: "Amazon EKS, Amazon ECS, Amazon ECR" },
  { title: "Storage", description: "Amazon S3, Amazon EBS, Amazon EFS, Amazon FSx, Amazon S3 Glacier" },
  { title: "Databases and caching", description: "Amazon RDS, Amazon Aurora, Amazon DynamoDB, Amazon ElastiCache, Amazon DocumentDB" },
  { title: "Networking and content delivery", description: "Amazon VPC, Amazon Route 53, Amazon CloudFront, Elastic Load Balancing, AWS Transit Gateway, AWS Direct Connect, AWS VPN, AWS PrivateLink" },
  { title: "DevOps and infrastructure automation", description: "AWS CodePipeline, AWS CodeBuild, AWS CodeDeploy, AWS CloudFormation, AWS CDK, AWS Systems Manager" },
  { title: "Security and compliance", description: "AWS IAM, AWS KMS, AWS Secrets Manager, AWS WAF, AWS Shield, Amazon GuardDuty, Amazon Inspector, AWS Security Hub, Amazon Macie" },
  { title: "Cloud governance and management", description: "AWS Organizations, AWS Control Tower, AWS Config, AWS CloudTrail, AWS Service Catalog, AWS Well-Architected Tool" },
  { title: "Observability and SRE", description: "Amazon CloudWatch, AWS X-Ray, Amazon Managed Grafana, Amazon Managed Service for Prometheus, AWS Health" },
  { title: "Application integration and messaging", description: "Amazon API Gateway, Amazon SQS, Amazon SNS, Amazon EventBridge, AWS Step Functions, Amazon MSK" },
  { title: "Migration and modernization", description: "AWS Application Migration Service, AWS Database Migration Service (DMS), AWS DataSync, AWS Transfer Family" },
  { title: "FinOps and cost optimization", description: "AWS Cost Explorer, AWS Budgets, AWS Compute Optimizer, AWS Trusted Advisor, AWS Cost Anomaly Detection, AWS Cost Optimization Hub" },
  { title: "Disaster recovery and business continuity", description: "AWS Backup, AWS Elastic Disaster Recovery, AWS Resilience Hub" },
  { title: "Artificial intelligence and machine learning", description: "Amazon Bedrock, Amazon SageMaker AI, Amazon Q Developer, Amazon Textract, Amazon Comprehend" },
  { title: "Data engineering and analytics", description: "AWS Glue, Amazon Redshift, Amazon Athena, Amazon Kinesis, Amazon EMR, AWS Lake Formation, Amazon OpenSearch Service, Amazon QuickSight, Amazon Managed Workflows for Apache Airflow (MWAA)" },
];

const engagementIcon = (node) => {
  const Icon = () => node;
  return Icon;
};

const partnerPoints = [
  {
    title: "Certified expertise",
    icon: engagementIcon(
      <StrokeIcon size={80}>
        <circle cx="12" cy="8" r="3" />
        <path d="M6 20v-1a6 6 0 0 1 12 0v1" />
        <path d="m9 12 1.2 1.2L13 10" />
      </StrokeIcon>
    ),
    points: ["[XX+] AWS-certified architects and engineers across [CERTIFICATIONS / COMPETENCIES]."],
  },
  {
    title: "Full-lifecycle delivery",
    icon: engagementIcon(
      <StrokeIcon size={80}>
        <path d="M4 7h16v12H4z" />
        <path d="M8 7V5h8v2" />
        <path d="M8 12h8" />
      </StrokeIcon>
    ),
    points: ["Strategy, migration, build, operate and optimize, all under one team."],
  },
  {
    title: "Flexible engagement models",
    icon: engagementIcon(
      <StrokeIcon size={80}>
        <path d="M8 7a3 3 0 1 0-3 3" />
        <path d="M16 17a3 3 0 1 0 3-3" />
        <path d="M8 10h8" />
        <path d="M16 14H8" />
      </StrokeIcon>
    ),
    points: ["Fixed scope, dedicated team or managed services to match how you work."],
  },
  {
    title: "Global delivery",
    icon: engagementIcon(
      <StrokeIcon size={80}>
        <circle cx="12" cy="12" r="8" />
        <path d="M4 12h16" />
        <path d="M12 4a12 12 0 0 1 0 16" />
        <path d="M12 4a12 12 0 0 0 0 16" />
      </StrokeIcon>
    ),
    points: ["Teams and delivery centers aligned to your time zone and market."],
  },
  {
    title: "Long-term partnership",
    icon: engagementIcon(
      <StrokeIcon size={80}>
        <path d="M8 13v-1a4 4 0 0 1 7-2" />
        <path d="m8 13 2 2 6-6" />
        <path d="M4 19h16" />
      </StrokeIcon>
    ),
    points: ["Continuous improvement in security, resilience and cost long after launch."],
  },
];

export default function AwsPartnershipPage() {
  return (
    <main>
      <section className="aw-banner relative overflow-hidden bg-[#EAF3FB] bg-no-repeat">
        <style>{`
          .aw-banner {
            background-image: url("/images/aws/aws-banner.jpg");
            background-size: cover;
            background-position: left center;
          }
          @media (min-width: 64rem) {
            .aw-banner {
              min-height: calc(100vw * 0.85 * 859 / 1831);
              background-image:
                url("/images/aws/aws-banner.jpg"),
                linear-gradient(180deg, #f1f6fc 0%, #e8f2fe 48%, #dae9fe 100%);
              background-size: 85% auto, 100% 100%;
              background-position: right center, center center;
              background-repeat: no-repeat, no-repeat;
            }
            .aw-banner-copy {
              width: 64%;
              display: flex;
              justify-content: center;
              padding-left: 0;
              padding-right: 0;
            }
          }
          .aw-hero-br { display: none; }
          .aw-banner-stack {
            width: min(720px, 100%);
            margin-inline: auto;
          }
          @media (min-width: 64rem) and (max-width: 90rem) {
            .aw-hero-br { display: block; }
            .aw-banner .aw-banner-stack p.aw-hero-lead {
              max-width: 500px;
            }
          }
        `}</style>
        <div className="relative z-10 flex flex-col lg:min-h-[inherit] lg:justify-center">
          <div className="aw-banner-copy w-full px-6 py-10 sm:px-10 lg:px-0 lg:py-14">
            <div className="aw-banner-stack">
              <img
                src="/images/homepage-logos/aws-enhanced.svg"
                alt="Registered AWS Partner"
                width={139}
                height={61}
                className="block h-[61px] w-auto"
              />
              <h1
                className="mt-3 !font-black"
                style={{ fontSize: "clamp(34px, 3.6vw, 56px)", lineHeight: 1.08, color: "#1F2E4D" }}
              >
                Build, Migrate and Scale <br className="aw-hero-br" />
                on <span style={{ color: "#2F6BFF" }}>AWS</span> with Confidence
              </h1>
              <span className="mt-4 block" style={{ width: 56, height: 3, background: "#2F6BFF" }} aria-hidden="true" />
              <p className="aw-hero-lead mt-5 max-w-[640px] text-[16px] leading-[1.6] text-[#1A1A1A] sm:text-[18px]">
                Seasia helps organizations design, modernize, and run secure, resilient and cost-efficient workloads on AWS, from cloud migration and DevOps to data platforms and generative AI.
              </p>
              <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap">
                <Link href="/contact" className="btn btn-primary" style={{ borderRadius: 999 }}>
                  Talk to an AWS expert
                  <Icons.BtnArrow />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <style>{`
          .aw-intro {
            display: grid;
            grid-template-columns: minmax(0, 1fr);
            gap: 32px;
            align-items: center;
          }
          .aw-intro-br { display: none; }
          @media (min-width: 64rem) {
            .aw-intro {
              grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
              gap: 56px;
            }
            .aw-intro-br { display: block; }
          }
        `}</style>
        <div className="container mx-auto px-4">
          <div className="aw-intro">
            <img
              src="/images/aws/aws-team-facing.jpg"
              alt="Engineers reviewing a cloud architecture together"
              width={1024}
              height={768}
              className="h-auto w-full rounded-2xl object-cover"
            />
            <div>
              <h2 style={{ fontSize: "clamp(28px, 2.2vw, 40px)", lineHeight: 1.2, fontWeight: 800, color: "#111827" }}>
                Where AWS Expertise Meets <br className="aw-intro-br" />
                <span style={{ color: "#2F6BFF" }}>Engineering Depth</span>
              </h2>
              <p className="mt-5" style={{ color: "#3A3A3A", lineHeight: 1.6 }}>
                As an AWS partner, Seasia helps businesses move faster and operate smarter in the cloud. We bring architecture expertise, hands-on engineering and operational discipline together, so your cloud investment delivers measurable results rather than just new infrastructure.
              </p>
              <p className="mt-4" style={{ color: "#3A3A3A", lineHeight: 1.6 }}>
                We start with strategy, defining the right architecture, landing zone, and migration path for your goals. Our certified engineers then take over the engineering, building, migrating, and modernizing workloads on AWS. After go-live, we focus on operations and optimization, with monitoring, security, cost control and continuous improvement.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[url('/images/feature-bg.webp')] bg-cover">
        <style>{`
          .aw-outcomes > article { border-bottom: 1px solid #e6e6e6; }
          .aw-outcomes > article:last-child { border-bottom: 0; }
          @media (min-width: 768px) {
            .aw-outcomes > article {
              border-right: 1px solid #e6e6e6;
              border-bottom: 1px solid #e6e6e6;
            }
            .aw-outcomes > article:nth-child(2n) { border-right: 0; }
            .aw-outcomes > article:nth-last-child(-n + 2) { border-bottom: 0; }
          }
          @media (min-width: 1024px) {
            .aw-outcomes > article:nth-child(2n) { border-right: 1px solid #e6e6e6; }
            .aw-outcomes > article:nth-child(3n) { border-right: 0; }
            .aw-outcomes > article:nth-last-child(-n + 2) { border-bottom: 1px solid #e6e6e6; }
            .aw-outcomes > article:nth-last-child(-n + 3) { border-bottom: 0; }
            .aw-outcomes > article:last-child { border-right: 0; }
          }
        `}</style>
        <div className="px-4 py-16 lg:px-8 lg:py-20">
          <div className="container mx-auto bg-white px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
            <h2 className="text-center">Powering Resilient, Secure and Scalable Cloud Operations</h2>
            <p className="mx-auto mt-4 max-w-4xl text-center text-[#5F5F5F]">
              What the Seasia and AWS partnership means for your workloads and your team.
            </p>
            <div className="aw-outcomes mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {outcomes.map((item) => (
                <article key={item.title} className="px-5 py-8 sm:px-6">
                  <div className="mb-4">{item.icon}</div>
                  <h3 className="!text-[18px] !font-[700] !leading-snug xl:!text-[20px]">{item.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#5A5A5A] sm:text-[16px]">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[url('/images/scrollbg.webp')] bg-cover bg-fixed bg-no-repeat py-16 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="bg-black/10 px-4 py-10 shadow-2xl backdrop-blur-lg sm:px-8 xl:p-20">
            <h2 className="text-center text-white">Extending What&apos;s Possible on AWS</h2>
            <p className="mx-auto mt-4 max-w-6xl text-center text-white">
              End-to-end cloud services, from first workload to enterprise-wide platform.
            </p>
            <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
              {services.map((service, index) => (
                <div
                  key={service.title}
                  className={`${style.grid.span(4)} text-white legacy-item ${
                    index < 6 ? "border-b border-[#434343]" : ""
                  }`}
                >
                  <FlexiCard
                    title={service.title}
                    description={service.description}
                    icon={serviceIcons[index]}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="container mx-auto px-4 xl:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="self-stretch lg:col-span-5">
              <div className="sticky top-[200px]">
                <h2 className="text-[#141414]">Engineering Across the AWS Ecosystem</h2>
                <p className="mt-5 text-[#6A6A6A]">
                  Hands-on expertise across the AWS services that modern cloud platforms depend on.
                </p>
              </div>
            </div>
            <div className="hidden lg:col-span-1 lg:block" aria-hidden="true" />
            <ol className="list-none lg:col-span-6">
              {stack.map((item, index) => (
                <li
                  key={item.title}
                  className="mb-6 flex items-start gap-4 border-b border-gray-200 pb-6 last:mb-0 last:border-0 last:pb-0"
                >
                  <span className="shrink-0 font-bold text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="!m-0 !text-[18px] !font-[700] !leading-snug text-[#141414] xl:!text-[20px]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[#6A6A6A]">{item.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-[url('/images/feature-bg.webp')]">
        <AOSWrapper>
          <div className="bg-[#FFFFFF82] py-20 backdrop-blur-lg lg:mx-auto lg:max-w-[1700px]">
            <h2 className="text-center">Your Engineering Partner for AWS Cloud Innovation</h2>
            <p className="mx-auto mt-2 max-w-6xl px-4 text-center font-semibold lg:px-0">
              Deep engineering, disciplined operations and a team that stays accountable after go-live.
            </p>
            <Feature
              title="AWS partnership"
              linkText=""
              linkHref=""
              caseStudies={partnerPoints}
            />
          </div>
        </AOSWrapper>
      </section>

      <section className="bg-white px-4 py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-[#337BFF] px-6 py-14 text-center text-white sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            <img
              src="/images/saleforce-bg.jpg"
              alt=""
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div className="relative">
              <h2 className="mx-auto max-w-4xl text-white">Let&apos;s Build What&apos;s Next on AWS</h2>
              <p className="mx-auto mt-5 max-w-5xl text-white">
                Tell us about your workloads, goals, and timeline. Our AWS team will respond with a clear plan.
              </p>
              <Link
                href="/contact"
                className="mt-8 inline-flex items-center justify-center gap-3 rounded-full bg-white px-4 py-3 text-[15px] font-medium text-[#141414] transition-colors hover:bg-[#F4F7FF] sm:text-base"
              >
                Contact our AWS team
                <span className="text-primary">
                  <Icons.BtnArrow />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
