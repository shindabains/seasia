"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import Image from "next/image";
import "swiper/css";
import "swiper/css/pagination";
import * as Icons from "../components/icons";
import Link from "next/link";

const leaders = [
    {
        id: 1,
        name: "RP",
        role: "Chief Executive Officer",
        image: "/images/leaders/rp.webp",
        quote:
            "R P Singh, CEO of Seasia Group, is a London Business School alumnus with a strong background in technology and leadership. He has driven Seasia’s innovation to expand its market reach and product line. His management covers global operations, R&D, and marketing. RP played a pivotal role in achieving CMMi Levels 3 and 5 for Seasia, enhancing quality standards. With degrees in computer applications and business, plus certifications from Red Hat and Microsoft, he has also contributed to academia and non-profits. When away from work, RP enjoys golf and wildlife photography."
    },
    {
        id: 2,
        name: "GV",
        role: "Chief Technology Officer",
        image: "/images/leaders/ganesh-verma.webp",
        quote:
            "Our CTO, Mr. Ganesh Verma, has extensive experience across project life cycles, ensuring business value and stakeholder satisfaction. With a background as a Six Sigma Green Belt, he excels in agile environments, managing scrums, and leading teams to achieve milestones efficiently. GV is focused on business outcomes and proficient in a wide range of technologies. Leading large global teams, he excels in IT project delivery, security practices, and stakeholder communication."
    },
    {
        id: 3,
        name: "Yashu",
        role: "CQO – Seasia, CEO - BugRaptors",
        image: "/images/leaders/yashu.webp",
        quote:
            "Ms. Yashu Kapila, the CQO, holds nearly two decades of experience in the testing landscape. She has fostered a successful, client-focused team of over 200 testers globally. Her competencies span leadership, revenue generation, project management, client satisfaction, and CMMI L5 implementation. She is committed to enabling global business success."
    },
    {
        id: 4,
        name: "Jatinder Bawa",
        role: "Chief Information Officer (CIO)",
        image: "/images/leaders/it.webp",
        quote:
            "A seasoned Infosec expert with 20+ years in IT, Jatinder Bawa specializes in threat management, cloud security, and global IT operations. He holds certifications like DISM, IBM, DNIA, CCNA, and MCPS. He aims to develop a modern cybersecurity portfolio and establish thought leadership in securing enterprise environments."
    },
    {
        id: 5,
        name: "Amit Nanda",
        role: "AVP Cloud Operations",
        image: "/images/leaders/nanda.webp",
        quote:
            "With 20+ years of experience in IT, Networking, Cloud, and DevOps, Amit Nanda is skilled across AWS, Azure, GCP, and DevOps tools such as Jenkins, Kubernetes, Terraform, Docker, and CI/CD pipelines."
    },
    {
        id: 6,
        name: "Gurinder Pal Singh",
        role: "AVP and Tech Architect",
        image: "/images/leaders/gurinderpal.webp",
        quote:
            "GP has 18+ years working in IT with deep experience designing and delivering Java applications from monoliths to microservices. His strong architectural and managerial skills ensure reliable delivery."
    },
    {
        id: 7,
        name: "Amardeep Pundir",
        role: "VP Delivery, Project Management",
        image: "/images/leaders/amardeep-pundir.png",
        quote:
            "Amardeep oversees operations, team growth, tech integration, and client partnerships. His experience in software development, product delivery, and agile project management helps organizations achieve high maturity and efficiency."
    },
    {
        id: 8,
        name: "Anil Rana",
        role: "Chief Revenue Officer",
        image: "/images/leaders/anil-rana.webp",
        quote:
            "With nearly 20 years of industry experience, Anil excels in digital transformation, growth strategy, brand positioning, and managing high-performance teams delivering multimillion-dollar modernization projects."
    },
    {
        id: 9,
        name: "Abhishek Vasudev",
        role: "Chief Creative Officer",
        image: "/images/leaders/abhishek.webp",
        quote:
            "Abhishek has over a decade of UI/UX experience, leading creative teams and delivering design-driven solutions globally. He is passionate about innovative design, art, and user-centric experiences."
    },
    {
        id: 10,
        name: "Gurpreet Singh",
        role: "Head – CoE Blockchain & AI/ML",
        image: "/images/leaders/gurpreet.webp",
        quote:
            "Gurpreet has 16+ years of expertise in AI/ML, Python, Blockchain, DevOps, and cloud technologies. Skilled in Agile methods, CI/CD pipelines, and solution architecture across AWS, Azure, and GCP."
    },
    {
        id: 12,
        name: "Kanika",
        role: "VP Delivery",
        image: "/images/leaders/kanika.webp",
        quote:
            "Kanika is an ISTQB-certified tester with 10+ years of QA experience. She excels in planning, testing, meeting deadlines, and delivering quality under pressure."
    },
    {
        id: 13,
        name: "Ramanjeet Singh",
        role: "Digital Marketing Head",
        image: "/images/leaders/ramanjeet-singh.webp",
        quote:
            "Ramanjeet blends digital marketing with business intelligence to turn data into strategy. He thrives in dynamic environments and focuses on strategic growth, analytics, and innovation."
    },
    {
        id: 14,
        name: "Gary",
        role: "AVP – Sales",
        image: "/images/leaders/garry.webp",
        quote:
            "Gurkirat (Gary) specializes in enterprise sales, strategic planning, market development, and go-to-market execution. His communication and relationship-building skills drive long-term partnerships."
    },
    {
        id: 15,
        name: "Amandeep Arora",
        role: "AVP – Sales",
        image: "/images/leaders/amandeep-arora.webp",
        quote:
            "Amandeep has 11+ years in custom development sales, AI/ML product selling, digital ads, market discovery, and customer acquisition. He is known for strong growth-driven leadership."
    },
    {
        id: 16,
        name: "Parteek Goel",
        role: "Head – CoE QA Automation & Performance",
        image: "/images/leaders/dummy-image.jpg",
        quote:
            "Parteek is a dynamic QA expert specializing in automation, AI, and ML-driven testing. He builds advanced automation frameworks and ensures high software quality standards."
    },
    {
        id: 17,
        name: "Harjodh Singh",
        role: "Head – CoE Cloud Computing",
        image: "/images/leaders/harjotsingh.webp",
        quote:
            "Harjodh has 9+ years of experience in DevOps, Node.js, Angular, React, Python, AI, and cloud engineering. His strong background enables secure and scalable software solutions."
    },
    {
        id: 18,
        name: "Tushar Kashyap",
        role: "Security Testing Manager",
        image: "/images/leaders/tushar.webp",
        quote:
            "Tushar specializes in penetration testing, vulnerability management, risk analysis, and cloud/on-premise security. He ensures compliance and continuous security enhancement."
    },
    {
        id: 19,
        name: "Charanjit Singh",
        role: "Project Manager",
        image: "/images/leaders/charanjit.webp",
        quote:
            "Charanjit is experienced in IoT, Objective-C, iOS development, and project management. He holds an MCA and excels in delivering strong technical and operational results."
    },
    {
        id: 20,
        name: "Amandeep Badhan",
        role: "Project Manager",
        image: "/images/leaders/amandeep-badhan.webp",
        quote:
            "Amandeep is known for strong organizational and problem-solving skills, leading projects from vision to execution with accuracy and consistent results."
    },
    {
        id: 21,
        name: "Sandeep Vashisht",
        role: "QA Manager, Certified Scrum Master",
        image: "/images/leaders/dummy-image.jpg",
        quote:
            "With 15 years in IT, Sandeep excels in QA strategy, mentoring teams, CMS testing, and project planning. He is skilled in Adobe CQ5, Drupal, and enterprise QA processes."
    },
    {
        id: 22,
        name: "Ashish Kainth",
        role: "Project Manager – Frontend",
        image: "/images/leaders/ashish-kainth.png",
        quote:
            "Ashish has 12 years of experience in frontend and XR technologies—including React, React Native, Unity, AR/VR. He leads teams using Agile methodologies with strong technical expertise, delivering immersive and high-performance applications."
    }
];
export default function LeadershipClient() {
    return (
        <section>
            <div className="relative bg-[url('/images/leadership-bg.webp')] bg-no-repeat bg-cover bg-center lg:h-[calc(100vh-88px)] md:h-[calc(100vh-300px)]">
                <div
                    className=" container mx-auto"
                >
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-[#4284F4] opacity-70"></div>

                    {/* Content */}
                    <div className="z-1 relative flex flex-col items-center justify-center text-center px-4 lg:pt-40 pt-20 lg:pb-0 pb-8">
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                            Meet Our Leadership
                        </h2>

                        <Link className="btn btn-lg bg-white  btn-outline text-[#2C2C2C] mt-6 " href={""}>
                            {" "}
                            Start Your AI Journey
                            <Icons.BtnArrowBlue className={"ms-2 [&_path]:fill-[#337BFF]"} />
                        </Link>
                    </div>
                </div>
            </div>


            {/* CONTENT */}
            <div className="relative container mx-auto px-5 lg:px-3 lg:mb-32 mb-8 lg:pt-0 pt-8">

                {/* SLIDER */}
                <div className="lg:-mt-72 md:-mt-32 ">
                    <Swiper
                        observer={false}
                        observeParents={false}
                        modules={[Pagination, Autoplay]}
                        slidesPerView={1}
                        spaceBetween={20}
                        breakpoints={{
                            640: { slidesPerView: 1 },
                            768: { slidesPerView: 2 },
                            1024: { slidesPerView: 3 },
                        }}
                        pagination={{
                            el: ".leadership-pagination",
                            clickable: true,
                            dynamicBullets: true,
                        }}
                        autoplay={{
                            delay: 3000,
                            disableOnInteraction: false,
                        }}
                        loop={true}
                    >
                        {leaders.map((leader) => (
                            <SwiperSlide key={leader.id}>
                                <div className="bg-white rounded-lg shadow-lg overflow-hidden h-full min-h-[635px] flex flex-col">

                                    {/* TOP SECTION */}
                                    <div className="flex items-start justify-between p-5">
                                        <Image
                                            src={leader.image}
                                            width={110}
                                            height={110}
                                            alt={leader.name}
                                            className="w-[110px] h-[110px] rounded-full object-cover object-center"
                                        />

                                        <Image
                                            src="/images/quote-icon.svg"
                                            width={80}
                                            height={70}
                                            alt="quoteimg" />
                                    </div>

                                    {/* DETAILS */}
                                    <div className="p-6 text-left pt-0">
                                        <h5 className="font-bold text-black text-lg">{leader.name}</h5>
                                        <h6 className="text-lg font-bold text-black font-medium mb-4">
                                            {leader.role}
                                        </h6>
                                        <p className="text-sm text-black leading-relaxed">
                                            {leader.quote}
                                        </p>
                                    </div>

                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    <div className="leadership-pagination mt-8 flex justify-center"></div>

                    {/* CUSTOM BULLETS */}

                </div>
            </div>
        </section>
    );
}
