import InnerBanner from "../components/InnerBanner";
import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import GlobalTrust from "../components/index/GlobaTrust";
import Link from "next/link";
import FlexiCard from "../components/FlexiCard";
import CaseStudies from "../components/CaseStudies";
import ProvedChips from "../components/ProvedChips";
import FAQAccordion from "../components/FAQAccordion";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import * as Icons1 from "../data/icons";
import Corevalue2 from "../components/Corevalue2";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
import AgileSection from "../components/AgileSection";
import * as PEIcons from "../platform-engineering/icons";

const offerings = [

  {
    id: "01",
    title: "Infrastructure ",
    description:
      "Expertly crafted, scalable, and resilient digital infrastructure tailored to meet the specific needs of your business. ",
    iconName: "infraStructure",
  },
  {
    id: "02",
    title: "Orchestration",
    description:
      "Sophisticated orchestration capabilities to automate and optimize workflows, ensuring your platforms operate seamlessly and efficiently.",
    iconName: "orchestration",
  },
  {
    id: "03",
    title: "Security validation",
    description:
      "Robust security frameworks that protect your platforms against evolving threats, ensuring data integrity and compliance.",
    iconName: "validationSecurity",
  },
  {
    id: "04",
    title: "Audit And Compliance",
    description:
      "As a top ERP software development company in Dubai, we put every single core function your enterprise requires into a comprehensive ERP software solution. ",
    iconName: "auditCompliance",
  },
  {
    id: "05",
    title: "Product Market Fit Assessment",
    description:
      "Insightful analyses to align your platform's development with market demands, ensuring your product meets your target audience's needs.",
    iconName: "productMarket",
  },
  {
    id: "06",
    title: "MVP Strategy & Platform Roadmap Consulting",
    description:
      "Strategic planning services to navigate the path from Minimum Viable Product to full-scale platform, including roadmap development and milestone planning.",
    iconName: "mvpstrategy",
  },

  {
    id: "07",
    title: "Platform Design and Development ",
    description:
      "Innovative platform design and development services that bring your digital vision to life, from initial concept to launch. ",
    iconName: "platformDesign",
  },

  {
    id: "08",
    title: "Integration & Ecosystem Setup ",
    description:
      "Seamless integration of your platform within existing ecosystems, enhancing connectivity and functionality across services.",
    iconName: "integrationEcosystem",
  },
  {
    id: "09",
    title: "Platform Support & Maintenance ",
    description:
      "Ongoing support and maintenance to ensure your platform remains cutting-edge, with regular updates and optimizations. ",
    iconName: "platformSupport",
  },
  {
    id: "10",
    title: "Platform Engineering Training & Support ",
    description:
      "Comprehensive training and support solutions to empower your team with the knowledge and skills needed for sustained success in platform engineering.",
    iconName: "platformDesign",
  },
];

const chipsData = [
  {
    title: "Retail & eCommerce",
    description: "Build scalable, high-performing platforms with microservices, APIs, and automation to deliver unified shopping experiences across channels.",
  },
  {
    title: "Banking, Financial Services & Insurance (BFSI)",
    description: "Design secure, compliant digital platforms with cloud-native infrastructure, faster deployment cycles, and seamless ecosystem integration.",
  },
  {
    title: "Healthcare",
    description: "Develop HIPAA-compliant, data-driven healthcare platforms with reliable infrastructure, workflow automation, and real-time analytics",
  },
  {
    title: "Manufacturing & Industrial",
    description: "Power Industry 4.0 platforms with IoT integration, automated pipelines, and real-time operational monitoring for improved efficiency.",
  },
];

const corevalue2 = [
  {
    icon: Icons1.GDPR,
    title: "Assess",
    description: "We begin by assessing your current digital landscape, identifying gaps, and understanding your business goals to tailor our approach. ",
  },
  {
    icon: Icons1.GDPR,
    title: "Adopt",
    description: "Next, we focus on adopting the right technologies and methodologies, ensuring they align with your strategic objectives and integrate seamlessly with your existing systems.  ",
  },
  {
    icon: Icons1.GDPR,
    title: "Assess",
    description: "Finally, we help you accelerate growth by optimizing processes, implementing best practices, and enabling innovation, driving forward your digital transformation journey.  ",
  },
];

const techStackSoftwareData = [
  {
    category: "Front-end Development",
    items: [
      { name: "HTML", icon: "/images/icons/html.svg" },
      { name: "CSS", icon: "/images/icons/css.svg" },
      { name: "Sketch", icon: "/images/icons/sketch.svg" },
      { name: "Python", icon: "/images/icons/python.svg" },
      { name: "Django", icon: "/images/icons/django.svg" },
      { name: "PostgreSQL", icon: "/images/icons/postgresql.svg" },
      { name: "Ruby on Rails", icon: "/images/icons/ruby-on-rails.svg" },
    ],
  },
  {
    category: "Front-end Development",
    items: [
      { name: "JavaScript", icon: "/images/icons/javaScript.svg" },
      { name: "Angular", icon: "/images/icons/angular.svg" },
      { name: "Java", icon: "/images/icons/java.svg" },
      { name: "Node JS", icon: "/images/icons/nodejs.svg" },
      { name: "Kubernetes", icon: "/images/icons/kubernetes.svg" },
      { name: "MySQL", icon: "/images/icons/mySql.svg" },
      { name: "MongoDB", icon: "/images/icons/mongodb.svg" },
      { name: "Cassandra", icon: "/images/icons/cassandra.svg" },
    ],
  },
  {
    category: "Database",
    items: [
      { name: "React", icon: "/images/icons/react-native.svg" },
      { name: "Figma", icon: "/images/icons/figma.svg" },
      { name: "Ruby", icon: "/images/icons/ruby.svg" },
      { name: "Spring Boot", icon: "/images/icons/springboot.svg" },
    ],
  },
  {
    category: "Mobile App Development",
    items: [
      { name: "Swift", icon: "/images/icons/swift.svg" },
      { name: "Kotlin", icon: "/images/icons/kotlin.svg" },
      { name: "React", icon: "/images/icons/react-native.svg" },
      { name: "Flutter", icon: "/images/icons/flutter.svg" },
    ],
  },
  {
    category: "DevOps",
    items: [
      { name: "Jenkins", icon: "/images/icons/jenkins.svg" },
      { name: "Travis CI", icon: "/images/icons/travisci.svg" },
      { name: "Git", icon: "/images/icons/git.svg" },
      { name: "JUnit", icon: "/images/icons/jUnit.svg" },
    ],
  },
  {
    category: "Cloud Services",
    items: [
      { name: "Pytest", icon: "/images/icons/pytest.svg" },
      { name: "Selenium", icon: "/images/icons/selenium.svg" },
      { name: "Jest", icon: "/images/icons/jest.svg" },
    ],
  },
  {
    category: "Testing and QA",
    items: [
      { name: "AWS", icon: "/images/icons/aws.svg" },
      { name: "Microsoft Azure", icon: "/images/icons/azure.svg" },
      { name: "Google Cloud", icon: "/images/icons/google-cloud.svg" },
      { name: "Terraform", icon: "/images/icons/terraform.svg" },
    ],
  },
];

const faqPlatformEngineering = [
  {
    id: "faq-pe-1",
    question: "What is platform engineering?",
    answer:
      "Platform engineering involves creating and managing the software and infrastructure foundations that applications are built upon. It encompasses the design, development, deployment, and maintenance of cloud-native platforms to maximize scalability, reliability, and efficiency."
  },
  {
    id: "faq-pe-2",
    question: "How does Seasia ensure my platform is secure?",
    answer:
      "We implement comprehensive security validation and testing practices, including regular vulnerability assessments, penetration testing, and security audits. Our frameworks are designed to comply with international standards, ensuring your platform is resilient against threats and your data remains protected."
  },
  {
    id: "faq-pe-3",
    question: "Can Seasia help if I only need assistance with certain aspects of my platform?",
    answer:
      "Absolutely. Our services are modular and can be tailored to meet your specific needs. Whether you're looking for expertise in a particular area like MVP strategy, platform integration, or comprehensive end-to-end platform development and maintenance, Seasia has the flexibility and expertise to support your objectives."
  },
  {
    id: "faq-pe-4",
    question: "How does the process of engaging with Seasia for platform engineering services work?",
    answer:
      "Our engagement process is designed to be seamless and transparent. It starts with a discovery session to understand your needs and goals. Following this, we perform an assessment to identify the best strategies and solutions. We then outline a proposal detailing our approach, timeline, and investment required. Once agreed, we kick off the project, keeping you informed and involved at every step."
  },
  {
    id: "faq-pe-5",
    question: "Do you provide training and support for the platforms you develop?",
    answer:
      "Yes, we offer comprehensive training and support services to ensure your team is well-equipped to manage and optimize the platform."
  }
];



export default function PlatformEngineering() {
  return (
    <main>
      <section className={style.bannerBack.base}>
        <div className="container mx-auto h-full flex items-center">
          <InnerBanner
            highlight=""
            title={
              <>
                Empower Your Digital <br /> Transformation with <br /> <span className="text-primary">Platform Engineering <br /> Services</span>
              </>
            }
            description={
              <>
                Our extensive range of platform engineering services, augmented by our proprietary internal development platforms, aims to construct, enhance, and oversee complex platform solutions. With a focus on leveraging cutting-edge technologies and best practices, Seasia can help you scale your software delivery processes without compromising on quality, efficiency, or security.
              </>
            }
            buttonText="Let’s Talk"
            buttonIcon={<Icons.BtnArrowBlue className="[&_path]:fill-[#337BFF]" />}
            redirectTo="/contact"
          />
        </div>
      </section>

      <div
        className="bg-[url('/images/offeringbg.webp')]  bg-cover "
        style={{ backgroundPosition: "center" }}
      >
        <section
          className="container mx-auto backdrop-blur-lg  bg-white/10  py-16"
          style={{ backdropFilter: "blur(17.5px" }}
        >
          <h2 className="text-center mt-8 px-3 2xl:p-0 mb-3">
            Our Comprehensive Platform Engineering Services
          </h2>
          <p className="text-center">What’s Included :</p>
          <div
            className={`${style.grid.base}  items-start mt-10 offerings-custom 2xl:px-16`}
            style={{ gap: "0" }}
          >
            {offerings.map((offering, index) => {
              const IconComponent = PEIcons[offering.iconName];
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
                  >
                  </FlexiCard>
                </div>
              );
            })}
          </div>
        </section>
        <div className={style.spacer.base}></div>
      </div>

      <section className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
        <div className="container mx-auto">
          <div className="bg-[#00000066] backdrop-blur-lg shadow-2xl bg-black/10 px-3 2xl:p-20">
            <h2 className="text-center text-white mb-3">
              Why Platform Engineering?
            </h2>
            <p className="text-center text-white mb-2"><strong>The Foundation of Digital Excellence</strong></p>
            <p className="text-center text-white">Platform engineering is the bedrock upon which modern digital enterprises stand. Don’t go by our words alone, here are some statistics you might want to consider.</p>
            <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
              <div className={`${style.grid.span(4)} text-white legacy-item`}>
                <FlexiCard
                  title={""}
                  description={
                    <>
                      Organizations that adopt platform engineering practices see, on average, a 40% reduction in time-to-market for new features and products.
                    </>
                  }
                  icon={<Icons.organizationPlatform />}
                />
              </div>

              <div className={`${style.grid.span(4)} text-white legacy-item`}>
                <FlexiCard
                  title={""}
                  description={
                    <>

                      Companies leveraging platform strategies report a 30% increase in operational efficiency.
                    </>
                  }
                  icon={<Icons.leveragePlatform />}
                />
              </div>

              <div className={`${style.grid.span(4)} text-white legacy-item `}>
                <FlexiCard
                  title={""}
                  description={
                    <>
                      Businesses focused on platform security and compliance strategies are 70% less likely to suffer from significant security breaches.
                    </>
                  }
                  icon={<Icons.businessPlatform />}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4">
        <div className="container mx-auto">
          <h3 className="font-bold text-black text-center mb-5">Not sure what role self-service platforms play in <br />today’s digital landscape?</h3>
          <div className="text-center">
            <Link className="btn btn-lg bg-white  btn-outline text-[#2C2C2C] mt-6 " href={""}>
              {" "}
              Let’s Discuss
              <Icons.BtnArrowBlue className={"ms-2 [&_path]:fill-[#337BFF]"} />
            </Link>
          </div>
        </div>
      </section>

      <section className=" px-3 2xl:px-0 bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover">
        <div className="container mx-auto  py-16 sm:py-25 items-center">
          <h2 className="font-bold sm:max-w-[85%] sm:text-center sm:mx-auto sm:mb-3">
            Our 3A Framework for Platform Engineering Success
          </h2>
          <p className="text-center sm:mb-8">This structured approach ensures that we not only meet but exceed your platform engineering needs, paving the way for your business to thrive in the digital era. </p>
          <div className="">
            <div className={`${style.corevalue2.base}`}>
              {corevalue2.map((item, index) => (
                <Corevalue2 isTwoCards={true} key={index} {...item} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <AgileSection
        image="/images/agilePlatform.png"
        title="Why Choose Seasia?"
        highlight=""
        description="Driving Your Success with Expertise, Innovation, and Top-Notch Platform Engineering Tools"
        description2="At Seasia, our commitment to excellence, innovation, and partnership sets us apart. Our team of experts works tirelessly to ensure that your platform not only meets but surpasses industry standards and expectations. We believe in building relationships that go beyond the project, offering continuous support and insight to navigate the ever-evolving digital landscape."

      />

      <section className="bg-[url('/images/digitalFuture.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 2xl:px-0">
        <h2 className="text-center text-white">Let's Build Your Digital Future Together</h2>
        <p className="text-center text-white">Ready to transform your digital capabilities with Seasia’s platform engineering services? Contact us today to start your journey towards digital excellence.</p>
        <div className="text-center  mt-5">
          <Link href="/contact" className="btn btn-lg btn-soft">
            Talk to Us {" "}
            <span className="text-primary ms-6">
              <Icons.BtnArrow />
            </span>
          </Link>
        </div>
      </section>

      <AOSWrapper>
        <TechStackSection title="Technology Stack" techStackData={techStackSoftwareData} />
      </AOSWrapper>

      <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
        <div className="container mx-auto">
          <div
            className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
              }`}
          >
            <div className={`${style.grid.span(5)} text-white self-stretch`}>
              <div className="sticky top-[200px] px-4">
                <h2>
                  Unparalleled Platform
                </h2>
                <h2>Engineering Expertise</h2>
                <h2>Across Every Industry</h2>

                <p>Irrespective of which industry you are looking to disrupt, our software development services will help you make a difference.</p>
                <Link className="btn btn-lg bg-white  btn-outline text-[#2C2C2C] mt-6 " href={""}>
                  {" "}
                  Talk to Experts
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

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover   py-20 px-3 2xl:px-0">
        <div className="container mx-auto">
          <h2 className="text-center">Frequently asked questions</h2>
          <FAQAccordion faqs={faqPlatformEngineering} accordionName="my-accordion-3" />
          <div className="text-center">
            <Link className="btn btn-lg bg-white  btn-outline text-[#2C2C2C] mt-6 " href={""}>
              {" "}
              Contact Experts
              <Icons.BtnArrowBlue className={"ms-2 [&_path]:fill-[#337BFF]"} />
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

    </main>
  );
}
