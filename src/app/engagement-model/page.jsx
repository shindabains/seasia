import InnerBanner from "../components/InnerBanner";
import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
import AgileSection from "../components/AgileSection";
import AgileSectionReverse from "../components/AgileSectionReverse";

import * as engagementIcons from "../engagement-model/icons";
import Corevalue2 from "../components/Corevalue2";

const corevalue2 = [
    {
        icon: engagementIcons.technologyPartnership,
        title: "Unmatched Expertise",
        description: "Committed To Delivering Excellence, Seasia Carries Forward The Legacy Of Being A Brand That Carries CMMi Level 5 Certification.",
    },
    {
        icon: engagementIcons.businessPart,
        title: "Revolutionizing IT",
        description: "Access All The Advanced IT Solutions And Tech Expertise That You Need To Transform Business Outcomes, Regardless Of Your Global Location.",
    },
    {
        icon: engagementIcons.strategyAlliance,
        title: "Unparalleled Accuracy",
        description: "From Selecting The Appropriate Tools To Employing Dedicated Frameworks. We Empower You To Fortify Your Development Lifecycle.",
    },
    {
        icon: engagementIcons.enterprisePart,
        title: "Nurturing Digital Success",
        description: "Embrace Genuine Digital Transformation With Top-Tier IT Experts Enabling You To Develop Highly Functional And Performance-Driven Solutions",
    },
];

export default function EngagementModel() {
    return (
        <main>
            <section className={style.bannerBack.base}>
                <div className="container mx-auto h-full flex items-center 2xl:px-10 md:px-12 px-6">
                    <InnerBanner
                        highlight=""
                        title={
                            <>
                                Engage as you want for<br /> maximum  <span className="text-primary">productivity </span>
                            </>
                        }
                        description={
                            <>
                                Designed to deliver maximum liberty to our clients, our business model have been crafted with a focus on operational flexibility.
                            </>
                        }
                        buttonText="Learn More"
                        buttonIcon={<Icons.BtnArrowBlue className="[&_path]:fill-[#337BFF]" />}
                        redirectTo="/contact"
                    />
                </div>
            </section>

            <AgileSection
                image="/images/fixedPrice.png"
                title="Fixed Price"
                line={true}
                highlight=""
                description="This model is ideal for individuals and businesses aiming to meet their objectives within the defined project scope. We provide expe support throughout the collaboration process, from project analys to planning. With the fixed price model, you can expect transparen and reasonable costs, as we assist you in achieving measured milestones with corresponding invoicing."
                listHeading={"When to consider:"}
                listItems={[
                    "When you're tackling pre-planned and short-term projects",
                    "Well-suited for projects with clearly defined specifications",
                    "Projects where there is no room for changes in requirements",
                ]}

            />
            <AgileSectionReverse
                image="/images/timeMaterial.png"
                title="Time & Material"
                line={true}
                highlight=""
                description="If you require a dedicated team of resources for ongoing IT support during the development phase, this model is for you. Our Test Lead ensures seamless communication, efficient process management, and effective team collaboration, regardless of time zones. The time & material model encompasses everything from knowledge transfer within teams to a client-controlled environment."
                listHeading={"When to consider:"}
                listItems={[
                    "Best suited for projects with fluctuating requirements.",
                    "When you need flexibility for project off-loading.",
                    "Time & Material Contracts allow for negotiations based on evolving needs.",
                ]}

            />
            <AgileSection
                image="/images/managedIt.png"
                title="Managed IT Services"
                line={true}
                highlight=""
                description="If you're seeking a blend of technical expertise and operational flexibility, we offer assistance in scoping while affording you the opportunity to interview and select your team members. Monitor task progression and development lifecycle with access to timesheets. With detailed records of work hours and performance metrics (provided on a monthly/weekly basis), you only pay for the resources you utilize."
                listHeading={"When to consider:"}
                listItems={[
                    "Applicable to a wide range of project requirements.",
                    "When you require rapid team scaling without the hassle of recruitment.",
                    "When your business demands a fully dedicated staff.",
                ]}

            />
            <AgileSectionReverse
                image="/images/staffAugmentation.png"
                title="Staff Augmentation"
                line={true}
                highlight=""
                description="If you find yourself facing skill gaps within your in-house team, we provide access to seasoned on-site and offshore experts. Whether it's meeting productivity targets or improving operational efficiency, we alleviate the burdens of the hiring and recruitment process. Additionally, when scalability is required, we supply skilled and culturally adaptable staff."
                listHeading={"When to consider:"}
                listItems={[
                    "Well-suited for long-term projects with substantial requirements.",
                    "When you require supplementary workforce with specific skills and expertise.",
                    "When cost-effectiveness and full project control are paramount.",
                ]}

            />
            <section className=" px-3 2xl:px-0 bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover">
                <div className="container mx-auto  py-16 sm:py-25 items-center">
                    <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-6 mb-6">

                        {/* Left Heading */}
                        <h2 className="text-3xl md:text-4xl font-bold text-black">
                            How We Collaborate
                        </h2>

                        {/* Right Description */}
                        <p className="text-black text-base leading-relaxed">
                            As a premier partner for digital transformation, Seasia Infotech has built
                            lasting relationships with both global brands and top technology innovators.
                        </p>

                    </div>

                    <div className="">
                        <div className={`${style.corevalue2.base}`}>
                            {corevalue2.map((item, index) => (
                                <Corevalue2 isTwoCards={true} key={index} {...item} />
                            ))}
                        </div>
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
