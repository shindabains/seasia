// export const metadata = {
//   title: "AI/ML Services",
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
    iconName: "ConsultService",
    title: "AI/ML Consulting Services",
    description:
      "Feasibility, roadmap, and ROI for AI/ML in business automation.",
  },
  {
    id: "13634",
    iconName: "ModelDevolopment",
    title: "Machine Learning Model Development",
    description:
      "Custom AI model development for classification, regression, clustering, and anomaly detection.",
  },
  {
    id: "13s634",
    iconName: "NLPService",
    title: "Natural Language Processing (NLP) Services",
    description:
      "Chatbots, assistants, sentiment analysis, and text automation with GPT, BERT, and LLaMA.",
  },
  {
    id: "13sws634",
    iconName: "VisionSol",
    title: "Computer Vision Solutions",
    description:
      "Image analysis, facial recognition, object detection, and video intelligence.",
  },
  {
    id: "13swsss634",
    iconName: "AnalyticService",
    title: "Predictive Analytics Services",
    description:
      "Forecast demand, reduce churn, optimize inventory, and minimize risks with AI-powered predictive analytics.",
  },
  {
    id: "13swssssw634",
    iconName: "AIChatbot",
    title: "AI Chatbot Development",
    description:
      "Conversational AI to improve customer engagement and support.",
  },
  {
    id: "13sdws634",
    iconName: "AIintegration",
    title: "AI Integration Services",
    description:
      "Scalable integration of AI models into CRMs, ERPs, and cloud platforms.",
  },
  {
    id: "13swdesss634",
    iconName: "CustomAI",
    title: "Custom AI Software Development",
    description:
      "Full-cycle AI software and application development for performance and scalability.",
  },
];


const faqs = [
  {
    question: "What types of AI/ML services do you provide?",
    answer:
      "We offer a wide range of services from AI chatbot development to predictive analytics, NLP, computer vision, and deep learning.",
  },
  {
    question:
      "What makes you the best AI/ML development company for enterprises?",
    answer:
      "Our expertise in delivering scalable, secure, and industry-specific AI solutions, combined with a proven track record of successful projects, makes us a trusted partner for enterprises.",
  },
  {
    question: "Do you offer affordable AI/ML consulting for small businesses?",
    answer:
      "Yes, we provide tailored AI/ML consulting services for small businesses, ensuring cost-effective solutions that align with your goals.",
  },
  {
    question: "How secure are your AI solutions?",
    answer:
      "Our AI solutions are built with security-first principles, ensuring data protection and compliance with industry standards like GDPR.",
  },
  {
    question: "Can you integrate AI models with my legacy systems?",
    answer:
      "Absolutely! We specialize in seamless integration of AI models into existing CRMs, ERPs, and other legacy systems.",
  },
  {
    question: "Do you support post-deployment maintenance?",
    answer:
      "Yes, we offer comprehensive post-deployment support, including monitoring, updates, and optimization to ensure long-term success.",
  },
  {
    question: "How long does it take to build an AI solution?",
    answer:
      "The timeline depends on the complexity of the project, but typically ranges from 6 to 12 weeks for PoC/MVP development and up to 6 months for full-scale solutions.",
  },
  {
    question: "What industries do you serve?",
    answer:
      "We serve a variety of industries, including healthcare, retail, finance, logistics, government, and more.",
  },
];

const chipsData = [
  {
    title: "Healthcare",
    description:
      "HIPAA-compliant AI and machine learning development for healthcare from medical imaging to patient risk prediction.",
  },
  {
    title: "Retail & eCommerce",
    description:
      "AI-powered automation for workflow optimization, smart recommendations, visual search, and dynamic pricing.",
  },
  {
    title: "FinTech",
    description:
      "Fraud detection, credit scoring, real-time AML/KYC, and robo-advisory systems.",
  },
  {
    title: "Logistics & Supply Chain",
    description:
      "Optimize routes, warehouse operations, and fleet performance using predictive and computer vision solutions.",
  },
];

const caseStudiesData = [
  {
    title: "50% Faster Claims Processing for an Insurance Provider",
    points: [
      "Seasia implemented AI-driven document processing and machine learning models, reducing manual effort and accelerating claims approval time by 50%.",
    ],
  },
  {
    title: "60% Increase in Sales for an E-Commerce Brand",
    points: [
      "With AI-powered recommendation engines and predictive analytics, Seasia helped the client personalize shopping experiences, driving a 60% boost in sales conversions. ",
    ],
  },
  {
    title: "45% Cost Savings for a Manufacturing Firm",
    points: [
      "By deploying ML-based predictive maintenance models, Seasia minimized equipment downtime and reduced maintenance costs by 45%. ",
    ],
  },
];

const stepsData = [
  {
    icon: Icons.DiscoveryPlanning,
    title: "Discovery & Planning",
    description:
      "Define objectives, compliance needs, and AWS architecture with our AWS Cloud Consulting Services.",
  },
  {
    icon: Icons.ArchitectureDesign,
    title: "Architecture & Design",
    description:
      "Build cloud-native or hybrid architectures optimized for your workloads using AWS Application Development solutions.",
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

const devMethod = [
  {
    icon: Icons.AIMLJourney,
    title: "Blueprinting The Future Of Your AI ML Journey",
    description:
      "Before a single model is built, we set a strong foundation. Our consulting phase focuses on:",
    listItems: [
      "AI Strategy and roadmapping aligned with your business goals",
      "Feasibility Studies and Readiness Assessments",
      "Expert-Led Architecture Review Board comprising technical architects, solution architects, and AI architects to ensure scalable, future-proof designs from day one",
    ],
  },
  {
    icon: Icons.BuildingIntelligent,
    title: "Building Intelligent Solutions With Precision And Purpose",
    description:
      "We believe great AI is built on great data and disciplined execution. Our development phase includes:",
    listItems: [
      "Data collection, cleaning, and preparation to ensure quality inputs",
      "Model prototyping and development tailored to business needs",
      "Iterative validation and enhancement for consistent performance improvement",
    ],
  },
  {
    icon: Icons.SecuringTrust,
    title: "Securing Trust And Excellence In Every AI Model",
    description:
      "We go beyond conventional testing to make sure your AI solutions are robust, ethical, and production-ready through:",
    listItems: [
      "MLOps deployment pipelines for scalable, automated releases",
      "AI ethics testing and hallucination removal for trustworthy outputs",
      "Bias detection and mitigation to ensure fairness and transparency",
      "Compliance and regulatory checks to meet industry standards",
      "Rigorous AI testing frameworks covering performance, security, and reliability",
    ],
  },
];

const needsData = [
  {
    heading: "AI Discovery & PoC Development",
    sections: [
      {
        badge: "Ideal For",
        text: "Startups or SMBs validating use cases.",
      },
      {
        badge: "What's Includes",
        text: "Feasibility analysis, data assessment, and proof-of-concept solutions.",
      },
    ],
  },
  {
    heading: "Full-Cycle AI Software Development",
    sections: [
      {
        badge: "Ideal For",
        text: "Enterprises ready to scale AI tools.",
      },
      {
        badge: "What's Includes",
        text: "Model development, API integration, UI/UX, and analytics dashboards.",
      },
    ],
  },
  {
    heading: "Dedicated AI/ML Development Teams",
    sections: [
      {
        badge: "Ideal For",
        text: "Companies scaling across multiple products.",
      },
      {
        badge: "What's Includes",
        text: "Expert engineers aligned with your sprints and roadmap.",
      },
    ],
  },
  {
    heading: "AI Platform Maintenance & Optimization",
    sections: [
      {
        badge: "Ideal For",
        text: "Businesses with deployed models.",
      },
      {
        badge: "What's Includes",
        text: "Model retraining, monitoring, performance optimization, and compliance updates.",
      },
    ],
  },
];

const whyModernize = [
  {
    id: "1",
    iconName: "SpectrumAIML",
    title: "Full-Spectrum AI/ML Services",
    description:
      "From PoC to production, deployment, and model retraining with custom AI solutions.",
    link: "#",
  },
  {
    id: "2",
    iconName: "CloudEnabledAI",
    title: "Cloud-Enabled AI Systems",
    description:
      "Scalable AI in cloud computing with AWS SageMaker, Azure ML, and Google Vertex AI.",
    link: "#",
  },
  {
    id: "3",
    iconName: "AIMLExpertise",
    title: "Industry-Specific AI/ML Expertise",
    description:
      "AI & ML development services for healthcare, retail, FinTech, logistics, and more.",
    link: "#",
  },
  {
    id: "4",
    iconName: "EndtoEndMLOp",
    title: "End-to-End MLOps",
    description:
      "Automated pipelines for deployment, monitoring, drift detection, and version control.",
    link: "#",
  },
  {
    id: "5",
    iconName: "DeepLearningSol",
    title: "Deep Learning Solutions",
    description:
      "CNNs, RNNs, LSTMs, GANs, and transformers for advanced pattern recognition.",
    link: "#",
  },
  {
    id: "6",
    iconName: "AIMLTalent",
    title: "Expert AI/ML Talent",
    description:
      "Dedicated data scientists, AI architects, and ML engineers delivering results.",
    link: "#",
  },
];

export default function aiCognitiveTechnologies() {
  const techStackAiLearningData = [
    {
      category: "Languages & Frameworks",
      items: [
        { name: "Python", icon: "/images/icons/python.svg" },
        { name: "TensorFlow", icon: "/images/icons/tensorflow.svg" },
        { name: "PyTorch", icon: "/images/icons/pytorch.svg" },
        { name: "Keras", icon: "/images/icons/keras.svg" },
        { name: "OpenCV", icon: "/images/icons/openCv.svg" }
      ]
    },
    {
      category: "NLP & Large Language Models (LLMs)",
      items: [
        { name: "GPT-4", icon: "/images/icons/openAi.svg" },
        { name: "BERT", icon: "" },
        { name: "", icon: "/images/icons/spacy.svg" },
        { name: "NLTK", icon: "/images/icons/nltk.svg" },
        { name: "HuggingFace Transformers", icon: "/images/icons/hugFace.svg" }
      ]
    },
    {
      category: "MLOps Tools",
      items: [
        { name: "MLflow", icon: "/images/icons/mlFlow.svg" },
        { name: "Airflow", icon: "/images/icons/airFlow.svg" },
        { name: "Kubeflow", icon: "/images/icons/Kubeflow.svg" },
        { name: "CI/CD Pipelines", icon: "/images/icons/cicd.svg" }
      ]
    },
    {
      category: "Cloud AI Platforms",
      items: [
        { name: "AWS SageMaker", icon: "/images/icons/sageMaker.svg" },
        { name: "Azure ML", icon: "/images/icons/azureMl.svg" },
        { name: "Google Vertex AI", icon: "/images/icons/googleVertexAi.svg" }
      ]
    },
    {
      category: "Visualization & Analytics",
      items: [
        { name: "Power BI", icon: "/images/icons/powerBi.svg" },
        { name: "Tableau", icon: "/images/icons/tableau.svg" },
        { name: "Google Data Studio", icon: "/images/icons/googleDataStudio.svg" }
      ]
    },
    {
      category: "Third-Party Integrations",
      items: [
        { name: "", icon: "/images/icons/stripe.svg" },
        { name: "", icon: "/images/icons/twilio.svg" },
        { name: "Salesforce", icon: "/images/logos/salesforce.svg" },
        { name: "Snowflake", icon: "/images/icons/snowFlake.svg" },
        { name: "AWS Textract", icon: "/images/icons/textract.svg" }
      ]
    }
  ];

  return (
    <main>
      <section className={style.bannerBack.base}>
        <div className="container mx-auto h-full flex items-center">
          <InnerBanner
            title={
              <>
                AI/ML Services for <br />{" "}
                <span className="text-[#337BFF]">
                  Smarter Business Transformation
                </span>
              </>
            }
            highlight=""
            description="Seasia Infotech delivers custom AI and machine learning solutions that solve real-world challenges. As a trusted AI development company, we build intelligent systems that drive smarter decisions, improve efficiency, and accelerate innovation. Our solutions are tailored to your business goals from AI/ML consulting to AI software and application development."
            buttonText=" AI/ML Consultation"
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
              "150+ AI Software Projects Delivered",
              "GDPR Compliant",
              "Top-Rated AI/ML Consulting Services On Clutch & GoodFirms",
            ]}
          />
        </div>
      </section>

      <div
        className="bg-[url('/images/offeringbg.webp')]  bg-cover "
        style={{ backgroundPosition: "center" }}
      >
        <section
          className="container mx-auto backdrop-blur-lg custom-tailoredsec   bg-white/10 -mt-10 py-16"
          style={{ backdropFilter: "blur(17.5px" }}
        >
          <h2 className="text-center mt-8 px-3 2xl:p-0">
            AI/ML Services Tailored for Business Impact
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
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Let's Discuss{" "}
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </section>
      </div>

      <section className="bg-[url('/images/AIMlDevelop-bg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
        <div className="container mx-auto">
          <div className={`${style.grid.base} items-center`}>
            <div className={`${style.grid.span(4)} p-3 2xl:p-0`}>
              <Icons.DevelopmentAIML />
              <h2 className="text-white">
                Why Seasia Is a Leading AI/ML Development Company?
              </h2>
            </div>
            <div className={`${style.grid.span(1)} `} />
            <div className={`${style.grid.span(7)}`}>
              <div
                className={`${style.grid.base} items-start mt-6 custom-transbox offerings-odd text-white p-6 backdrop-blur-md !border-l-0`}
                style={{ gap: "0" }}
              >
                {whyModernize.map((modernize, index) => {
                  const IconComponent = Icons[modernize.iconName];
                  return (
                    <div
                      className={`${style.grid.span(6)} items`}
                      key={index}
                    >
                      <FlexiCard
                        title={modernize.title}
                        description={modernize.description}
                        icon={<IconComponent />}
                        iconPosition="left"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------  Flexible Engagement  --------- */}

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
        <EveryNeed
          title="Flexible Engagement Models for Your AI Journey"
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

      <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/AI-ML-Industry-img.webp')] bg-cover bg-no-repeat bg-left bg-fixed py-0 px-3">
        <div className="container mx-auto">
          <div
            className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
              }`}
          >
            <div
              className={`${style.grid.span(5)} text-white self-stretch py-20`}
            >
              <h2 className="sticky top-[200px] lg:pe-18 lg:me-10">
                Industry-Specific AI/ML Solutions
              </h2>
            </div>
            <div
              className={`${style.grid.span(7)} text-white bg-[#1B1B1B] p-20`}
            >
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
      {/* <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
        <Process
          title="Our IAM Process: Secure by Design"
          subtitle=""
          steps={stepsData}
        />
      </section> */}

      {/* ---------- Development Methodology -------- */}
      <section className="bg-[url('/images/devmethod-bg.webp')] bg-no-repeat custom-developmethodsec bg-cover bg-fixed py-16">
        <Process
          title="Our Proven AI ML Development Methodology"
          subtitle=""
          steps={devMethod}
        />
        <div className="container mx-auto mt-[40px] lg:mt-[80px]">
          <Image
            src="/images/devmethod-img.svg"
            alt="Tech Ecosystem"
            className="mx-auto w-full"
            width={1200}
            height={600}
          />
        </div>
      </section>

      {/* ---------- AI/ML Technologies & Tools We Utilize -------- */}
      {/* <section className="pt-20">
        <div className="container mx-auto text-center">
          <h2>AI/ML Technologies & Tools We Utilize</h2>
          <div className="mt-6 px-3 2xl:px-0">
            <Image
              src="/images/AIML-techEcosystem.svg"
              alt="Tech Ecosystem"
              className="mx-auto w-full"
              width={1200}
              height={600}
            />
          </div>
        </div>
      </section> */}

      <AOSWrapper>
        <TechStackSection title="AI/ML Technologies & Tools We Utilize" techStackData={techStackAiLearningData} />
      </AOSWrapper>

      <section className="py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Need Help Choosing the{" "}
            <span className="text-primary"> Right AI Stack? </span>
          </h2>

          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Let’s Talk{" "}
              <Icons.BtnArrowBlue className={"ms-2"} />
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
          {/*
*/}
          <FAQAccordion faqs={faqs} accordionName="my-accordion-3" />
        </div>
      </section>

      <section className="py-20 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h2>
            Accelerate Your Business with Custom{" "}
            <span className="text-primary">AI/ML Solutions</span>
          </h2>
          <p className="mt-5 mb-5 w-full 2xl:w-[75%] mx-auto">
            Seasia Infotech delivers custom AI & machine learning solutions for
            startups and enterprise AI/ML platforms, providing intelligent tools
            that drive innovation, enhance efficiency, and fuel business growth.
          </p>
          <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
              Talk to Our AI/ML Experts{" "}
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
