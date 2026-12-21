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
import ReviewPlatforms from "../components/ReviewPlatform";
import HeroSection from "../components/HeroSection";

const offerings = [
  {
    id: "01",
    title: "Software Consulting",
    description:
      "At Seasia, we deliver top-tier software it consulting services to assist businesses in navigating technology choices wisely. Our team offers strategic counsel on software selection, optimizing your technology stack, and architecting your systems to ensure your technology Investments are fully aligned with your business goals.",
    iconName: "softwareConsult",
  },
  {
    id: "02",
    title: "Software Product Development",
    description:
      "With a focus on developing high caliber, user-first software products, Seasia turns innovative Ideas into solutions ready for the marketplace. We provide comprehensive services from concept through to completion, crafting cutting-edge and scalable software products designed for your specific audience.",
    iconName: "softwareProdDev",
  },
  {
    id: "03",
    title: "Custom Software Development",
    description:
      "As a custom software development company in California, our services are tailored to create software solutions that meet your unique business requirements precisely. We prioritize developing distinctive, efficient, and adaptable applications that sync perfectly with your operational needs and business objectives.",
    iconName: "customSoftwareDev",
  },
  {
    id: "04",
    title: "Software Integration",
    description:
      "Seasia's software integration expertise is centered on bridging the gap between disparate systems and applications across your organization. Our aim as one of the top California software companies is to boost operational efficiency and streamline data flow, ensuring your software ecosystem operates in harmony to bolster your business processes.",
    iconName: "softwareIntegration",
  },
  {
    id: "05",
    title: "Enterprise Software Development",
    description:
      "We excel in crafting robust and scalable enterprise software solutions that address the Intricate needs of large entities. Our offerings are intended to optimize business operations, elevate productivity, and accommodate the dynamic needs of your enterprise.",
    iconName: "enterpriseSoftwareDev",
  },
  {
    id: "06",
    title: "Custom CRM Development",
    description:
      "Seasia provides tailored CRM Software development services to forge personalized customer relationship managerment systerns. Our custom CRM solutions are built to integrate seamlessly with your specific business workflows, enriching customer engagement, refining sales processes, and elevating overall customer management",
    iconName: "customCrmDev",
  },
  {
    id: "07",
    title: "API Development",
    description:
      "Our API development initiatives are geared towards producing secure, scalable, and high performing APIs that facilitate smooth integration and communication among various software applications. We guarantee our APIs are Tine tuned for peak performance and compatibility, boosting connectivity within your digital infrastructure.",
    iconName: "apiDev",
  },
  {
    id: "08",
    title: "Dedicated Development Team",
    description:
      "We are a software development company that provides dedicated development teams focused on your projects. Our adept professionals are dedicated to yielding superior outcomes, delivering the adaptability and proficiency required to propel your project from inception to successful completion.",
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
    description:
      "Drive digital retail innovation through AR/VR shopping experiences, headless commerce architecture, and AI-driven personalization to boost customer engagement and brand loyalty.",
  },
  {
    title: "Banking, Financial Services & Insurance (BFSI)",
    description:
      " Build cloud-native fintech ecosystems with blockchain-enabled transactions, conversational AI assistants, and intelligent risk-scoring platforms that enhance trust and transparency.",
  },
  {
    title: "Healthcare",
    description:
      "Create smart healthcare ecosystems powered by IoMT (Internet of Medical Things), predictive care analytics, and AI-based diagnostic tools to deliver proactive and patient-centric services.",
  },
  {
    title: "Manufacturing & Industrial",
    description:
      "Enable Industry 4.0 transformation through robotics automation, digital-twin simulations, and machine-learning-based production optimization to achieve operational agility and sustainability.",
  },
   {
    title: "Logistics & Supply Chain",
    description:
      " Power next-generation logistics with real-time visibility platforms, predictive route optimization, and cloud-integrated systems that maximize efficiency and reduce environmental impact.",
  },
   {
    title: "Real Estate & PropTech",
    description:
      "Deliver intelligent property-management solutions using IoT sensors, AI-based investment forecasting, and immersive 3D visualization for smarter property decisions.",
  },
   {
    title: "EdTech & Education",
    description:
      "Build immersive, adaptive learning platforms with AI-driven assessments, gamified modules, and data-based insights that elevate learner engagement and outcomes.",
  },
];

const faqCalifornia = [
  {
    id: "faq-ca-1",
    question:
      "What types of software development services do you offer in California?",
    answer:
      "The comprehensive range of software development services we offer in California includes custom software development, mobile app development, web app development, enterprise software solutions, consulting, and support services. We also cater to a diverse set of industries including technology, healthcare, finance, and education among others.",
  },
  {
    id: "faq-ca-2",
    question:
      "How do you ensure the quality of your software development projects?",
    answer:
      "Quality is at the heart of everything we do at Seasia. We employ SAM (Seasia Agile Model) to ensure high standards of quality and excellence in our projects. Our approach, consisting of rigorous testing, continuous integration, and regular client feedback loops, ensures that the final software product meets our clients’ expectations as well as industry standards set by custom software development companies in California",
  },
  {
    id: "faq-ca-3",
    question:
      "Can Seasia help migrate my existing software applications to newer technologies?",
    answer:
      "Certainly, we specialize in technology migration services. Whether you’re looking to update your legacy systems with the latest technologies or migrate your existing applications to the cloud, our team has the expertise and experience to guide you every step of the way. We will ensure a seamless transition with minimal disruption to your business.",
  },
  {
    id: "faq-ca-4",
    question:
      "How do you handle project communication with clients in California?",
    answer:
      "We understand that transparent and effective communication is the foundation of successful project management at a reliable software development company in California. We assign a dedicated project manager to each project to serve as your point of contact for all communications. We utilize the latest project management tools and methodologies to keep you informed about the project status, milestones, payments, and deliverables.",
  },
  {
    id: "faq-ca-5",
    question: "Do you offer post-launch support, maintenance, and updates?",
    answer:
      "Yes, we offer reliable and affordable post-launch support, maintenance, and updates as a full-fledged software development company in California.",
  },
  {
    id: "faq-ca-6",
    question:
      "How do you ensure the software is secure from cyber threats and vulnerabilities?",
    answer:
      "Seasia Infotech follows several steps to ensure 360-degree security of your software. We do so by identifying key risks and vulnerabilities, using only the best-maintained libraries, and carrying out penetration testing as a part of our cybersecurity and quality assurance services.",
  },
  {
    id: "faq-ca-7",
    question:
      "What makes your company different from other software development companies in California?",
    answer:
      "What makes Seasia Infotech a trusted and distinguished software development company in California is our commitment to quality and excellence. Our combined experience of several decades in software development and consulting sets us ahead of our competition!",
  },
  {
    id: "faq-ca-8",
    question: "What is your approach to software development?",
    answer:
      "Our approach to software development is well-documented under Seasia Agile Model. We have combined the best aspects of different software development methodologies with our proprietary tools to deliver a one-of-a-kind outsourcing experience for our clientele as one of the best custom software development companies in California.",
  },
  {
    id: "faq-ca-9",
    question:
      "Can you recommend tech solutions tailored to the needs of California-based businesses?",
    answer:
      "Yes, we’ve worked on several projects for California-based businesses and would love to share our expertise with you too. Check out our IT consulting services.",
  },
  {
    id: "faq-ca-10",
    question:
      "How do you leverage California’s tech ecosystem and network for project innovation?",
    answer:
      "We leverage California’s tech ecosystem and network for project innovation by participating in tech events to have early insights on latest trends, engaging with innovation hubs, and partnering with California-based research institutions to explore new technologies and methodologies. This helps us offer more personalized and reliable custom software development services in California.",
  },

];

export default function SoftwareDevelopmentCalifornia() {
  return (
    <main>
      <HeroSection
        imageSrc="/images/software-california-new.webp"
        split
        imageBleed
        title={`Top-rated Software Development <span class='text-primary'> Company in California</span>`}
        paragraph={
          <>
            Renowned for our dedication to providing advanced custom software
            development services in California, Seasia combines an in-depth
            knowledge of technology with a zeal for innovation. Our expertise in
            collaborating with vibrant startups to Fortune 500 companies cements
            our status as a distinguished name among software companies in
            California.
            <br />
            Look no further than Seasia as your go-to source for
            comprehensive software development in California.
          </>
        }
        paragraph1=""
        buttonText="Request a Quote"
        buttonLink="/contact"
        paddingY="2xl:py-7 py-16"
      />

      <section data-scroll-section className="bg-white py-16 pb-4">
        <div className="container mx-auto">
          <h2 className="text-black text-center mb-5 max-sm:px-10">
            Partnership we’re Proud of
          </h2>
          <p className="max-w-5xl text-center mx-auto mb-5 max-sm:px-8">
            Over the years, Seasia has helped several industry leaders across
            the globe extend their development. Our technical expertise and
            flexibility make outsourcing a breeze, enabling our partners to
            deliver better.
          </p>
          <GlobalTrust />
        </div>
      </section>

      <section className="bg-[url('/images/scrollback.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 2xl:px-0">
        <h2 className="text-center text-white">
          Step into the future with California's finest <br />
          software development services
        </h2>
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
            Our Service Offerings as the <br />
            Best Software Developers in California
          </h2>
          <p className="text-center max-sm:px-8">
            Our expansive array of custom software development services in
            California positions us to adeptly meet your business needs with
            unmatched skill and insight.
          </p>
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
    
        </section>
        <div className={style.spacer.base}></div>
      </div>

      <section className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
        <div className="container mx-auto">
          <div className="bg-[#00000066] backdrop-blur-lg shadow-2xl bg-black/10 px-3 2xl:p-20">
            <h2 className="text-center text-white">
              Why Choose Seasia as Your Software <br /> Company in California?
            </h2>

            <div className={`${style.grid.base} mt-1 xl:mt-20 legacy`}>
              <div className={`${style.grid.span(3)} text-white legacy-item`}>
                <FlexiCard
                  title={""}
                  description={
                    <>
                      {" "}
                      <span className="font-[600]">
                        Tailored Solutions for Diverse Needs -
                      </span>{" "}
                      At Seasia, we reject the notion of one-size-fits-all.
                      Recognizing the distinct nature of each project, we are
                      committed to developing tailored solutions that perfectly
                      match your specific business needs and objectives.
                    </>
                  }
                  icon={<Icons.tailoredSol />}
                />
              </div>

              <div className={`${style.grid.span(3)} text-white legacy-item`}>
                <FlexiCard
                  title={""}
                  description={
                    <>
                      <span className="font-[600]">
                        Demonstrated History of Success -
                      </span>
                      Our extensive portfolic is a testament to our capability.
                      With a track record of successful collaborations in a
                      variety of sectors, our top-ranked California software
                      company has consistently demonstrated our capacity to
                      deliver outcomes that surpass our clients' expectations.
                    </>
                  }
                  icon={<Icons.demonstratedHistory />}
                />
              </div>

              <div
                className={`${style.grid.span(3)} text-white legacy-item border-r border-r-[#434343]`}
              >
                <FlexiCard
                  title={""}
                  description={
                    <>
                      <span className="font-[600]">
                        Focus on Client Satisfaction -
                      </span>
                      We prioritize building enduring Partnershi Our approach is
                      deeply client-focused, ensuring we understand your
                      requirements, engage you at every step of the development
                      journey, and deliver a final product that truly reflects
                      your vision.
                    </>
                  }
                  icon={<Icons.clientSatisfication />}
                />
              </div>
              <div className={`${style.grid.span(3)} text-white legacy-item`}>
                <FlexiCard
                  title={""}
                  description={
                    <>
                      <span className="font-[600]">
                        Rooted in California, with a Global Outlook -
                      </span>
                      While our software is firmly established in California,
                      our work is informed by a global outlook. This powerful
                      combination of local expertise and international
                      perspective guarantees that your software stands out on
                      the world stage.
                    </>
                  }
                  icon={<Icons.rootedCalifornia />}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16 pb-5">
        <div className="container mx-auto flex flex-col md:grid md:grid-cols-2 max-md:text-left max-md:px-8">
          <div>
            <h2>Proof That Reads in Outcomes, Not Scope. </h2>
            <p>
              Seasia is a trusted IT software development
              company that has been delivering top-notch software consulting and
              solutions to businesses across the world for over two decades now.
            </p>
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
        image="/images/agileCalifornia.png"
        btnText="Request a Quote"
        title="Seasia Agile Model:"
        highlight="Pioneering Quality & Innovation"
        description="Leveraging our extensive expertise in employing the Agile methodology and the operational excellence achieved through CMMI Level 5 standards, we introduced the Seasia Agile Model to overcome the shortcomings of traditional models."
        description2="Since adopting SAM and its suite of advanced tools for process enhancement, we've seen unprecedented improvements in client satisfaction levels across California."
      />

      <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
        <div className="container mx-auto">
          <div
            className={`${style.grid.base} ${
              chipsData.length > 3 ? "items-start" : "items-center"
            }`}
          >
            <div className={`${style.grid.span(5)} text-white self-stretch`}>
              <div className="sticky top-[200px] px-4">
                <h2>California Software</h2>
                <h2>Development for</h2>
                <h2> Every Industry </h2>
                <p>
                  As a reputed custom software development company in
                  California, we understand the unique software requirements of
                  every industry. 
                </p>
                <Link
                  className="btn btn-lg bg-white  btn-outline text-[#2C2C2C] mt-6 "
                  href={"/industries"}
                >
                  {" "}
                  View More Industries
                  <Icons.BtnArrowBlue
                    className={"ms-2 [&_path]:fill-[#337BFF]"}
                  />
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
          <FAQAccordion faqs={faqCalifornia} accordionName="my-accordion-3" />
       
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
