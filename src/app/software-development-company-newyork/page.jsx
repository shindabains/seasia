import InnerBanner from "../components/InnerBanner";
import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import GlobalTrust from "../components/index/GlobaTrust";
import Link from "next/link";
import FlexiCard from "../components/FlexiCard";
import CaseStudies from "../components/CaseStudies";
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";
import ProvedChips from "../components/ProvedChips";
import FAQAccordion from "../components/FAQAccordion";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import AgileSection from "../components/AgileSection";
import HeroSection from "../components/HeroSection";

const offerings = [
  {
    id: "01",
    title: "Software Consulting",
    description:
      "Seasia offers expert software consulting services to guide businesses in making informed technology decisions. Our team provides strategic advice on software selection, technology stack optimization, and system architecture to ensure your tech investments align with your business objectives.",
    iconName: "softwareConsult",
  },
  {
    id: "02",
    title: "Software Product Development",
    description:
      "Specializing in creating high-quality, user-centric software products, Seasia transforms ideas into market-ready solutions. From initial concept to final product, we offer end-to-end services to develop innovative and scalable software products tailored to your target audience.",
    iconName: "softwareProdDev",
  },
  {
    id: "03",
    title: "Custom Software Development",
    description:
      "Our custom software development service in NYC is dedicated to designing and building tailored software solutions that precisely meet your specific business needs. We focus on creating unique, efficient, and flexible applications that align perfectly with your operational requirements and business goals.",
    iconName: "customSoftwareDev",
  },
  {
    id: "04",
    title: "Software Integration",
    description:
      "Seasia’s software integration services focus on seamlessly connecting disparate systems and applications within your organization. Our goal is to improve operational efficiency and data flow, ensuring your software ecosystem works cohesively to support your business processes.",
    iconName: "softwareIntegration",
  },
  {
    id: "05",
    title: "Enterprise Software Development",
    description:
      "We specialize in developing robust and scalable enterprise software solutions that cater to the complex needs of large organizations. Our services are designed to enhance business operations, improve productivity, and support your enterprise’s evolving requirements.",
    iconName: "enterpriseSoftwareDev",
  },
  {
    id: "06",
    title: "Custom CRM Development",
    description:
      "Seasia offers custom CRM development services to create personalized customer relationship management solutions. Our bespoke CRMs are designed to fit your unique business processes, enhancing customer interactions, streamlining sales, and improving overall customer management.",
    iconName: "customCrmDev",
  },
  {
    id: "07",
    title: "API Development",
    description:
      "Our API development services focus on creating secure, scalable, and efficient APIs that enable seamless integration and communication between different software applications. We ensure that our APIs are optimized for performance and compatibility, enhancing connectivity across your digital ecosystem.",
    iconName: "apiDev",
  },
  {
    id: "08",
    title: "Dedicated Development Team",
    description:
      "Seasia provides dedicated development teams to work exclusively on your projects. Our skilled professionals are committed to delivering high-quality results, offering the flexibility and expertise needed to drive your project’s success from start to finish.",
    iconName: "dedicatedDevTeam",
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

const chipsData = [
  {
    title: "Retail & eCommerce",
    description: "Build scalable web & mobile commerce platforms, integrate bespoke CRM/API systems, and deliver personalized shopping experiences and loyalty programmers.",
  },
  {
    title: "Banking, Financial Services & Insurance (BFSI)",
    description: "Develop secure fintech applications, custom CRM/ERP, payment gateway integrations and data analytics for credit-scoring, fraud detection and regulatory compliance.",
  },
  {
    title: "Healthcare",
    description: "Provide enterprise-grade software for patient-management systems, telehealth platforms, data analytics and AI-enabled diagnostics to improve care delivery.",
  },
  {
    title: "Manufacturing & Industrial",
    description: "Implement custom software for IoT integration, system architecture redesign, legacy system modernisation, predictive maintenance and performance analytics.",
  },
  {
    title: "Logistics & Supply Chain",
    description: "Design and develop routing & fleet-management systems, data-integration across platforms, mobile/web apps to streamline operations and enable real-time tracking.",
  },
  {
    title: "Real Estate & PropTech",
    description: "Create smart property-management solutions, IoT/AI powered dashboards, mobile apps with tenant-analytics and investment intelligence.",
  },
  {
    title: "EdTech & Education",
    description: "Build adaptive learning platforms, mobile/web applications, analytics-driven student engagement tools and LMS integration to transform education delivery.",
  },
];

const faqData = [
  {
    question: "What software development services do you offer?",
    answer:
      "We offer a comprehensive range of software development services, including custom software development, mobile app development, web application development, e-commerce solutions, cloud application development, and more.",
  },
  {
    question: "What industries do you cater to with your software development expertise?",
    answer:
      "We serve a diverse range of industries, including but not limited to healthcare, finance, e-commerce, education, logistics, and manufacturing. Our adaptable solutions are tailored to meet the unique needs of each industry.",
  },
  {
    question: "How do you ensure the security of software solutions?",
    answer:
      "Security is a top priority for us. We implement industry-best practices to secure software solutions, including data encryption, regular security audits, compliance with relevant standards, and thorough testing to identify and mitigate vulnerabilities.",
  },
  {
    question: "What is your approach to user experience and user interface design?",
    answer:
      "We emphasize user-centric design in our projects. Our dedicated UI/UX designers work closely with clients to create intuitive and visually appealing interfaces that enhance user engagement and satisfaction.",
  },
  {
    question: "How does Seasia ensure transparent communication throughout the development process?",
    answer:
      "Transparent communication is at the core of our process. We provide regular project updates, hold regular meetings, and maintain open channels of communication to ensure that clients are well-informed and involved at every stage.",
  },
  {
    question: "Can Seasia provide ongoing support and maintenance after the software is developed?",
    answer:
      "Absolutely. We offer post-development support and maintenance services to ensure that your software stays up-to-date, secure, and optimized for performance.",
  },
  {
    question: "How can I get started with Seasia for my software development project?",
    answer:
      <>
        Getting started is simple. Reach out to us through our contact page, and one of our representatives will be in touch shortly to discuss your requirements, provide an initial consultation, and guide you through the next steps of the process. Also,{" "}
        <a
          href="https://techbehemoths.com/company/seasia-infotech"
          target="_blank"
          rel="noopener"
          data-techbehemoths-verification
          className="text-primary"
        >
          Verified on TechBehemoths
        </a>
      </>,
  },
];

export default function SoftwareDevelopmentNewyork() {
  return (
    <main>
       <HeroSection
        imageSrc="/images/software-newyork-new.webp"
        split
        imageBleed
        title={`Top-rated Software Development <span class='text-primary'> Company in New York</span>`}
        paragraph={<>Known for our commitment to delivering cutting edge custom software development services in New York, Seasia blends a deep understanding of technology with a passion for innovation. Our experience working with dynamic startups to Fortune 500 companies establishes us as a trusted name among New York software development companies. <br/>
Choose Seasia as your one-stop destination for all things software development.</>}
        paragraph1=""
        buttonText="Request a Quote"
        buttonLink="/contact"
        paddingY="2xl:py-7 py-16"
      />

      <section data-scroll-section className="bg-white py-16 pb-4">
        <div className="container mx-auto">
          <h2 className="text-black text-center mb-5 text-balance max-sm:px-10">Partnership we’re Proud of</h2>
          <p className="max-w-5xl text-center mx-auto mb-5 max-sm:px-8">Over the years, Seasia has helped several industry leaders across the globe extend their development. Our technical expertise and flexibility make outsourcing a breeze, enabling our partners to deliver better.</p>
          <GlobalTrust />
        </div>
      </section>

      <section className="bg-[url('/images/scrollback.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 2xl:px-0">
        <h2 className="text-center text-white">To Connect with us, Please Click below</h2>
        <div className="text-center  mt-5">
          <Link href="/contact" className="btn btn-lg btn-soft">
            Discuss Your Project{" "}
            <span className="text-primary ms-6">
              <Icons.BtnArrow />
            </span>
          </Link>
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
          <h2 className="text-center mt-8 px-3 2xl:p-20 mb-3">
            Services We Offer as <br />
            Best New York Software Developers
          </h2>
          <p className="text-center max-sm:px-8">Our comprehensive suite of custom software development services enables us to cater to your business needs with unparalleled expertise and experience. </p>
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
                  >
                    {/* <Link href={"/"} className="text-primary font-[600] flex">
                      Read More <Icons.BtnArrow className={"ms-4"} />
                    </Link> */}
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
          <div className="bg-black/10 backdrop-blur-lg shadow-2xl px-3 2xl:p-20">
            <h2 className="text-center text-white">
              Why Choose Seasia as Your Software <br /> Company in New York?
            </h2>
            <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
              <div className={`${style.grid.span(3)} text-white legacy-item`}>
                <FlexiCard
                  title={""}
                  description={
                    <>
                      {" "}
                      <span className="font-[600]">
                        Customized Solutions for Every Need -
                      </span>{" "}
                      At Seasia, we don't believe in one-size-fits-all. Every project is unique, and we dedicate ourselves to crafting custom solutions that align perfectly with your specific business requirements and goals.
                    </>
                  }
                  icon={<Icons.customSolNeed />}
                />
              </div>

              <div className={`${style.grid.span(3)} text-white legacy-item`}>
                <FlexiCard
                  title={""}
                  description={
                    <>
                      <span className="font-[600]">
                        Client-Centric Approach -
                      </span>
                      We believe in building lasting relationships. Our client-centric approach means we listen to your needs, keep you involved throughout the development process and ensure that the final product aligns with your vision.
                    </>
                  }
                  icon={<Icons.clientCentricApproach />}
                />
              </div>

              <div className={`${style.grid.span(3)} text-white legacy-item border-r border-r-[#434343]`}>
                <FlexiCard
                  title={""}
                  description={
                    <>
                      <span className="font-[600]">
                        Proven Track Record of Success -
                      </span>
                      Our portfolio speaks volumes. With a history of successful projects across various industries, we have proven our ability to deliver results that not only meet but exceed client expectations.
                    </>
                  }
                  icon={<Icons.provenTrackRecord />}
                />
              </div>
              <div className={`${style.grid.span(3)} text-white legacy-item`}>
                <FlexiCard
                  title={""}
                  description={
                    <>
                      <span className="font-[600]">
                        Local Presence, Global Perspective -
                      </span>
                      While based in the United States, we bring a global perspective to our work. This unique blend of local presence and international insights ensures your software is globally competitive.
                    </>
                  }
                  icon={<Icons.localPresenceGlobal />}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16 pb-5">
        <div className="container mx-auto flex flex-col md:grid md:grid-cols-2 max-md:text-left max-md:px-8">
          <div>
            <h2>Real Stories, Real Impact</h2>
            <p>A unified, enterprise-grade suite of proprietary AI tools that accelerates software delivery, enhances system reliability, and significantly reduces time-to-value across the development lifecycle. </p>
          </div>
          <div className=" text-left md:text-end max-md:mt-5">
            <Link className="btn btn-lg bg-white btn-outline" href={"/case-study"}>
              {" "}
              View More
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover bg-fixed py-20">
        <CaseStudies title="" />
      </section>

     

      <AgileSection
        image="/images/agileNewyork.png"
        btnText="Request a Quote"
        title="Seasia Agile Model: Our Commitment To"
        highlight="Quality & Excellence"
        description2="Ever since we switched to SAM and the comprising tools for refining our processes, our client satisfaction rates have reached new highs."
        description="Building upon our experience working with the Agile methodology and the efficiency that comes with mastering CMMI Level 5 processes, we created Seasia Agile Model to address the limitations of existing models."
      />

      <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
        <div className="container mx-auto">
          <div
            className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
              }`}
          >
            <div className={`${style.grid.span(5)} text-white self-stretch`}>
              <div className="sticky top-[200px] px-4">
                <h2>
                  New York Software
                </h2>
                <h2>Development for</h2>
                <h2> Every Industry </h2>
                <p>As a reputed custom software development company in New York, we understand the unique software requirements of every industry. </p>
                <Link className="btn btn-lg bg-white  btn-outline text-[#2C2C2C] mt-6 " href={"/industries"}>
                  {" "}
                  View More Industries
                  <Icons.BtnArrowBlue className={"ms-2 [&_path]:fill-[#337BFF]"} />
                </Link>
              </div>
            </div>

            <div className={`${style.grid.span(7)} text-white `}>
              <ProvedChips data={chipsData} />
            </div>
          </div>
        </div>
      </section>


      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover   py-20 px-3 2xl:px-0">
        <div className="container mx-auto">
          <h2 className="text-center">Frequently asked questions</h2>
          <FAQAccordion faqs={faqData} accordionName="my-accordion-3" />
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
