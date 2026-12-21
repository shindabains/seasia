// export const metadata = {
//   title: "Cloud Transformation",
//   description: "Learn more about our cloud transformation services",
// };

import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import Link from "next/link";
import Image from "next/image";
import InnerBanner from "../components/InnerBanner";
import FlexiCard from "../components/FlexiCard";
import FAQAccordion from "../components/FAQAccordion";
import TrustedExcellence from "../components/TrustedExcellence";
import ProvedChips from "../components/ProvedChips";
import ProvenResults from "../components/ProvenResults";
import HomePortfolioSection from "../components/HomePortfolioSection";
import Process from "../components/Process";
import EveryNeed from "../components/EveryNeed";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";

const offerings = [
  {
    id: "134334",
    iconName: "AWSCloudConsulting",
    title: "AWS Cloud Consulting",
    description:
      "Strategy, architecture, cost optimization, best AWS cloud consulting company in USA.",
  },
  {
    id: "13634",
    iconName: "AWSAppDevelopment",
    title: "AWS App Development",
    description: "Serverless apps with Lambda, DynamoDB, S3.",
  },
  {
    id: "13s634",
    iconName: "AWSMigration",
    title: "AWS Migration",
    description: "Database Migration Service with certified developers.",
  },
  {
    id: "13sws634",
    iconName: "AWSManagedServices",
    title: "AWS Managed Services",
    description:
      "24/7 monitoring, backups, disaster recovery for startups and SMBs.",
  },
  {
    id: "13swsss634",
    iconName: "AWSDevOps",
    title: "AWS DevOps",
    description: "CI/CD, IaC, automated testing, container orchestration.",
  },
  {
    id: "13swssssw634",
    iconName: "AWSInfrastructure",
    title: "AWS Infrastructure",
    description: "Secure, scalable, optimized AWS setups.",
  },
];

const faqs = [
  {
    question: "What AWS services do you offer?",
    answer:
      "From AWS cloud consulting and application development to migration, DevOps, and managed services, we cover the full AWS ecosystem.",
  },
  {
    question: "How much does AWS migration cost?",
    answer:
      "The cost depends on the complexity of your workloads and the migration strategy. Contact us for a tailored estimate.",
  },
  {
    question: "Do you provide 24/7 AWS support?",
    answer:
      "Yes, we offer round-the-clock AWS support to ensure your cloud environment runs smoothly and securely.",
  },
  {
    question: "Can you handle AWS security & compliance?",
    answer:
      "Absolutely! We specialize in AWS security and compliance, including encryption, IAM, and adherence to GDPR, HIPAA, and PCI-DSS standards.",
  },
  {
    question: "Do you work with startups and enterprises alike?",
    answer:
      "Yes, we work with businesses of all sizes, from nimble startups to global enterprises, tailoring solutions to meet their unique needs.",
  },
];

const chipsData = [
  {
    title: "Healthcare",
    description:
      "HIPAA-compliant data hosting and telehealth platforms with AWS Cloud Consulting Services.",
  },
  {
    title: "Retail & eCommerce",
    description:
      "Scalable online stores and analytics using AWS Big Data Solutions.",
  },
  {
    title: "FinTech",
    description: "Secure transaction systems and fraud detection.",
  },
  {
    title: "Logistics & Transportation",
    description: "Real-time tracking and predictive route optimization.",
  },
  {
    title: "EdTech",
    description: "Serverless LMS and global content delivery.",
  },
  {
    title: "Real Estate",
    description:
      "Property platforms and 3D visualizations with AWS Application Development.",
  },
];

const caseStudiesData = [
  {
    title: "40% AWS Cost Reduction For A FinTech Firm",
    points: [
      "Seasia migrated critical workloads to AWS Lambda and auto-scaling EC2 instances, helping the client cut infrastructure costs while improving scalability during peak demand.",
    ],
  },
  {
    title: "99.99% Uptime For A Healthcare Provider",
    points: [
      "By designing a secure AWS cloud architecture with automated RDS backups and monitoring, Seasia ensured uninterrupted services and regulatory compliance.",
    ],
  },
  {
    title: "30% Faster Time-To-Market For An E-Commerce Brand",
    points: [
      "Through CI/CD pipelines using AWS CodePipeline and containerization on ECS, Seasia accelerated product launches and improved customer acquisition.",
    ],
  },
];

const stepsData = [
  {
    icon: Icons.DiscoveryPlanning,
    title: "Discovery & Planning",
    description: (
      <>
        Define objectives, compliance needs, and AWS architecture with our AWS{" "}
       
          {" "}
          Cloud Consulting Services.
        
      </>
    ),
  },
  {
    icon: Icons.ArchitectureDesign,
    title: "Architecture & Design",
    description: (
      <>
        Build{" "}
          cloud-native
       {" "}
        or hybrid architectures optimized for your workloads using AWS
        Application Development solutions.
      </>
    ),
  },
  {
    icon: Icons.ImplementationMigration,
    title: "Implementation & Migration",
    description:
      "Set up infrastructure, migrate workloads, and integrate services efficiently.",
  },
  {
    icon: Icons.TestingOptimization,
    title: "Testing & Optimization",
    description:
      "Perform security testing, performance tuning, and cost optimization to ensure peak efficiency.",
  },
  {
    icon: Icons.OngoingManagement,
    title: "Ongoing Management & Scaling",
    description:
      "Benefit from 24/7 monitoring, automation, and feature enhancements with AWS Managed Services.",
  },
  {
    icon: Icons.AgileCloud,
    title: "Agile Cloud Delivery Model",
    description:
      "Utilize an agile approach with transparent communication and cloud KPIs for measurable results.",
  },
];

const needsData = [
  {
    heading: "Strategy & Planning",
    sections: [
      {
        badge: "Best Suited For",
        text: "Organizations starting their cloud journey.",
      },
      {
        badge: "Includes",
        text: "Cloud blueprint, security framework, cost plan.",
      },
    ],
  },
  {
    heading: "Complete Cloud Setup",
    sections: [
      {
        badge: "Best Suited For",
        text: "Enterprises needing full AWS deployment.",
      },
      {
        badge: "Includes",
        text: "Migration, app creation, DevOps, monitoring.",
      },
    ],
  },
  {
    heading: "Dedicated Cloud Teams",
    sections: [
      {
        badge: "Best Suited For",
        text: "Companies managing growing workloads.",
      },
      {
        badge: "Includes",
        text: "Remote certified experts as your extended team.",
      },
    ],
  },
  {
    heading: "Ongoing Managed Support",
    sections: [
      {
        badge: "Best Suited For",
        text: "Businesses requiring continuous AWS care.",
      },
      {
        badge: "Includes",
        text: "24/7 monitoring, backups, patch management, disaster recovery, cost tracking.",
      },
    ],
  },
];

const whyModernize = [
  {
    id: "1",
    iconName: "ExtensiveAWS",
    title: "Extensive AWS Experience ",
    description: "Delivered 200+ projects ensuring smooth cloud adoption",
  },
  {
    id: "2",
    iconName: "ComprehensiveAWS",
    title: "Comprehensive AWS Services ",
    description: (
      <>
        "Cloud strategy, migration,{" "}
       
          application development,
       {" "}
        DevOps, and{" "}
       
          managed solutions
       
        ",
      </>
    ),
  },
];

const whyModernize2 = [
  {
    id: "1",
    iconName: "CertifiedAWS",
    title: "Certified AWS Experts ",
    description:
      "Architects, DevOps engineers, security specialists, and data engineers",
  },
  {
    id: "2",
    iconName: "RobustSecurity",
    title: "Robust Security & Compliance ",
    description: (
      <>
        "Encryption,{" "}
       
          IAM,
       {" "}
        and adherence to GDPR, HIPAA, PCI-DSS",
      </>
    ),
  },
  {
    id: "3",
    iconName: "AdvancedCloudInnovation",
    title: "Advanced Cloud Innovation",
    description: (
      <>
        "AI/ML, IoT,{" "}
        
          Big Data,
       {" "}
        and serverless architectures
      </>
    ),
  },
];

export default function aiCognitiveTechnologies() {
  const awsTechnologiesData = [
    {
      category: "AWS Compute",
      items: [
        { name: "EC2", icon: "/images/icons/amazonEc2.svg" },
        { name: "Lambda", icon: "/images/icons/lambda.svg" },
        { name: "ECS", icon: "/images/icons/ecs.svg" },
        { name: "EKS", icon: "/images/icons/eks.svg" },
      ],
    },
    {
      category: "AWS Storage",
      items: [
        { name: "S3", icon: "/images/icons/s3.svg" },
        { name: "EBS", icon: "/images/icons/ebs.svg" },
        { name: "Glacier", icon: "/images/icons/glacier.svg" },
      ],
    },
    {
      category: "Databases",
      items: [
        { name: "DynamoDB", icon: "/images/icons/dynamoDB.svg" },
        { name: "RDS", icon: "/images/icons/amazonRds.svg" },
        { name: "Aurora", icon: "/images/icons/aurora.svg" },
        { name: "Redshift", icon: "/images/icons/redshift.svg" },
      ],
    },
    {
      category: "DevOps",
      items: [
        { name: "CodePipeline", icon: "/images/icons/codePipeline.svg" },
        { name: "CodeBuild", icon: "/images/icons/codeBuild.svg" },
        { name: "CloudFormation", icon: "/images/icons/cloudFormation.svg" },
        { name: "Terraform", icon: "/images/icons/terraform.svg" },
      ],
    },
    {
      category: "Security & Compliance",
      items: [
        { name: "IAM", icon: "/images/icons/iam.svg" },
        { name: "KMS", icon: "/images/icons/kms.svg" },
        { name: "GuardDuty", icon: "/images/icons/guardDuty.svg" },
        { name: "WAF", icon: "/images/icons/waf.svg" },
      ],
    },
    {
      category: "Analytics & AI",
      items: [
        { name: "Athena", icon: "/images/icons/Athena.svg" },
        { name: "Kinesis", icon: "/images/icons/kinesis.svg" },
        { name: "SageMaker", icon: "/images/icons/sageMaker.svg" },
        { name: "QuickSight", icon: "/images/icons/quickSight.svg" },
      ],
    },
    {
      category: "Networking",
      items: [
        { name: "VPC", icon: "/images/icons/vpc.svg" },
        { name: "Route 53", icon: "/images/icons/route53.svg" },
        { name: "CloudFront", icon: "/images/icons/cloudFront.svg" },
        { name: "API Gateway", icon: "/images/icons/apiGateway.svg" },
      ],
    },
  ];

  return (
    <main>
      <section className={style.bannerBack.base}>
        <div className="container mx-auto h-full flex items-center">
          <InnerBanner
            title={
              <>
                Accelerate Your Cloud Transformation with <br />{" "}
                <span className="text-[#337BFF]">AWS Expertise</span>
              </>
            }
            highlight=""
            description="Seasia Infotech helps businesses from nimble startups to global enterprises utilize Amazon Web Services solutions to build secure, scalable, and cost-efficient cloud environments. Our services span strategic cloud planning, seamless migration, and round-the-clock management."
            buttonText="Request AWS Consultation"
            buttonIcon={<Icons.BtnArrowBlue />}
            redirectTo="/contact"
          />
        </div>
      </section>

      <section className=" bg-[url('/images/glimpse.webp')] bg-no-repeat bg-position">
        <div className="container mx-auto">
          <TrustedExcellence
            title={"Trusted Excellence"}
            items={[
              "Successfully delivered 200+ AWS projects",
              "Team of certified AWS experts",
              "Compliance with ISO 27001 | CMMI Level 5",
            ]}
          />
        </div>
      </section>

      <div
        className="bg-[url('/images/offeringbg.webp')]  bg-cover "
        style={{ backgroundPosition: "center" }}
      >
        <section
          className="container mx-auto backdrop-blur-lg   bg-white/10 -mt-10 py-16"
          style={{ backdropFilter: "blur(17.5px" }}
        >
          <h2 className="text-center mt-8 px-3 2xl:p-0">
            AWS Services We Offer
          </h2>
          <div
            className={`${style.grid.base}  items-start mt-10 offerings-custom 2xl:px-16`}
            style={{ gap: "0" }}
          >
            {offerings.map((offering, index) => {
              const IconComponent = Icons[offering.iconName];
              return (
                <div
                  className={`${style.grid.span(4)} items`}
                  key={offering.id}
                >
                  <FlexiCard
                    title={offering.title}
                    description={offering.description}
                    icon={<IconComponent />}
                    iconPosition="left"
                  ></FlexiCard>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link
              className="btn btn-lg bg-white  btn-outline  "
              href={"/contact"}
            >
              {" "}
              Let's Discuss {" "}
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </section>
        <div className={style.spacer.base}></div>
      </div>

      <section className="bg-[url('/images/whyimg-cloudImg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
        <div className="container mx-auto">
          <div className={`${style.grid.base} items-center`}>
            <div className={`${style.grid.span(4)} p-3 2xl:p-0`}>
              <Icons.AWSSolutions />
              <h2 className="text-white">
                Why Partner with Seasia Infotech for AWS Solutions?
              </h2>
            </div>
            <div className={`${style.grid.span(1)} `} />
            <div className={`${style.grid.span(7)}`}>
              <div className="md:flex items-center mt-6 !border-l-0 offerings-odd bg-[#0F193382] custom-transbox text-white p-10 backdrop-blur-md ">
                <div className={`items-start`} style={{ gap: "0" }}>
                  {whyModernize.map((modernize, index) => {
                    const IconComponent = Icons[modernize.iconName];
                    return (
                      <span
                        className={`items !border-b !pl-4 !border-r-0 !border-[#CDCDCD] last:md:!border-b-0 block`}
                        key={index}
                      >
                        <FlexiCard
                          title={modernize.title}
                          description={modernize.description}
                          icon={<IconComponent />}
                          iconPosition="left"
                        />
                      </span>
                    );
                  })}
                </div>

                <div className={`items-start`} style={{ gap: "0" }}>
                  {whyModernize2.map((modernize, index) => {
                    const IconComponent = Icons[modernize.iconName];
                    return (
                      <span
                        className={`items !border-b !pl-4 md:pl-[60px] !border-r-0 md:!border-l !border-[#CDCDCD] last:!border-b-0 block`}
                        key={index}
                      >
                        <FlexiCard
                          title={modernize.title}
                          description={modernize.description}
                          icon={<IconComponent />}
                          iconPosition="left"
                        />
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------  Flexible Engagement  --------- */}

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <EveryNeed
          title="Choose the Right AWS Engagement Model"
          subtitle=""
          items={needsData}
        />

        <div className="text-center mt-15">
          <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
            {" "}
            Book a Consult
            <Icons.BtnArrowBlue className={"ms-2"} />
          </Link>
        </div>
      </section>

      {/* ---------   Industry Specific  --------- */}

      <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 block lg:hidden">
        <div className="container mx-auto">
          <div
            className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
              }`}
          >
            <div className={`${style.grid.span(5)} text-white self-stretch`}>
              <div className="sticky top-[200px] px-4">
                <h2 className="mb-5 lg:pe-18 lg:me-10">
                  Industry-Specific AWS Solutions
                </h2>
                <Link className="btn btn-lg bg-white  btn-outline text-[#2C2C2C] mt-6 " href={"/industries"}>
                  {" "}
                  Explore more
                  <Icons.BtnArrowBlue className={"ms-2 [&_path]:fill-[#337BFF]"} />
                </Link>
              </div>
            </div>

            <div className={`${style.grid.span(7)} text-white`}>
              <ProvedChips data={chipsData} />
            </div>
          </div>

        </div>
      </section>

      {/* ---------- Client Stories ----------- */}

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat custom-aimlpage-clientsec bg-cover bg-fixed py-20">
        <ProvenResults
          title="Client Stories & Case Studies"
          linkText="Explore All AWS Case Studies"
          linkHref="/case-studies"
          caseStudies={caseStudiesData}
        />
      </section>

      <HomePortfolioSection />

      {/* ---------- Our AWS Service Delivery Process -------- */}
      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
        <Process
          title="Our AWS Service Delivery Process"
          subtitle=""
          steps={stepsData}
        />
      </section>

      {/* ---------- AWS Technologies & Tools We Work With -------- */}

      <AOSWrapper>
        <TechStackSection
          title="AWS Technologies & Tools We Work With"
          techStackData={awsTechnologiesData}
        />
      </AOSWrapper>

      <section className="py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Need Help Choosing The{" "}
            <span className="text-primary"> Right AWS Stack? </span>
          </h2>

          <p className="mt-5 mb-5 w-full 2xl:w-[75%] mx-auto">
            Our AWS Cloud Consulting Services can guide you.
          </p>

          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Request Advisory <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section>

      <section className="cotainer mx-auto ">
        <WhatTheySay />
      </section>

      <section className="container mx-auto ">
        <InsightsResources />
      </section>

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover   py-20 px-3 2xl:px-0">
        <div className="container mx-auto">
          <h2 className="text-center">Frequently asked questions</h2>
          <FAQAccordion faqs={faqs} accordionName="my-accordion-3" />
        </div>
      </section>

      <section className="py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Unlock the Full Potential of Your{" "}
            <span className="text-primary"> AWS Environment </span>
          </h2>
          <p className="mt-5 mb-5 w-full 2xl:w-[75%] mx-auto">
            Seasia Infotech helps you leverage AWS to its fullest—streamlining
            cloud strategy, ensuring security, optimizing costs, and preparing
            your infrastructure for future growth with our AWS Managed Services.
          </p>
          <div className="text-center mt-12">
            
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Speak with Experts{" "}
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

/* <div className="engagemodel">
 <div className={`${style.flexGrid.base} mt-10`}>
            <div className={`${style.flexGrid.item} text-white`}>
              <Icons.Legacy />
              <h5 className="my-4">AI Center of Excellence</h5>
              <ul>
                <li className="mb-4 p-3 bg-primary">
                  <p>You want to build in-house capability.</p>
                </li>
                <li className="mb-4">
                  <p>
                    Includes: Full-time cross-functional squad, shared OKRs.
                  </p>
                </li>
              </ul>
            </div>

            <div className={`${style.flexGrid.item} text-white legacy-item`}>
              <Icons.Legacy />
              <h5 className="my-4">Dedicated AI Team</h5>
              <ul>
                <li className="mb-4 p-3 bg-white/10">
                  <p>Ideal When: You need sustained roadmap execution.</p>
                </li>
                <li className="mb-4">
                  <p>Includes: Hiring support, process playbooks, training.</p>
                </li>
              </ul>
            </div>
            <div className={`${style.flexGrid.item} text-white `}>
              <Icons.Legacy />
              <h5 className="my-4">PoC/MVP Build</h5>
              <ul>
                <li className="mb-4 p-3 bg-primary">
                  <p>Ideal When: You must validate business value fast.</p>
                </li>
                <li className="mb-4">
                  <p>
                    Includes: 8-week sprint, success metrics, executive demo.
                  </p>
                </li>
              </ul>
            </div>

            <div className={`${style.flexGrid.item} text-white  `}>
              <div>
                <Icons.Legacy />
                <h5 className="my-4">PoC/MVP Build</h5>
                <ul>
                  <li className="mb-4 p-3 bg-primary">
                    <p>Ideal When: You must validate business value fast.</p>
                  </li>
                  <li className="mb-4">
                    <p>
                      Includes: 8-week sprint, success metrics, executive demo.
                    </p>
                  </li>
                </ul>
              </div>
            </div>

            <div className={`${style.flexGrid.item} text-white `}>
              <Icons.Legacy />
              <h5 className="my-4">On-Demand Prompt Engineering</h5>
              <ul>
                <li className="mb-4 p-3 bg-primary">
                  <p>Ideal When: Your team needs expert LLM tuning.</p>
                </li>
                <li className="mb-4">
                  <p>Includes: Hourly or sprint-based micro-engagements.</p>
                </li>
              </ul>
            </div>
          </div>
</div> */
