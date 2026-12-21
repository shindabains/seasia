// components/FlexiCard.jsx
import React from "react";
import PropTypes from "prop-types";
import * as Icons from "../data/icon-shav";
import FlexiCard from "../components/FlexiCard";
import Link from "next/link";

// const CloudFlexiCard = ({ title, description, icon, iconPosition = "left", children }) => {
//   return (
//     <div className="flex flex-col gap-3">
//       {/* Icon + Title Row */}
//       <div
//         className={`flex items-center mb-2 gap-3 ${iconPosition === "right" ? "flex-row-reverse" : "flex-row"
//           }`}
//       >
//         {icon && <div className="text-primary text-3xl">{icon}</div>}

//       </div>

//       {title && <h5 className="!font-bold">{title}</h5>}

//       {/* Description */}
//       {description && <p>{description}</p>}

//       {/* Children (optional extra content) */}
//       {children}
//     </div>
//   );
// };

// // ✅ Prop validation
// CloudFlexiCard.propTypes = {
//   title: PropTypes.string.isRequired,
//   description: PropTypes.string,
//   icon: PropTypes.node,
//   iconPosition: PropTypes.oneOf(["left", "right"]),
// };

// export default CloudFlexiCard;

const offerings = [
    {
        id: "134334",
        iconName: "Digital1",
        title: "AI-Driven Robotic Process Automation (RPA) Services ",
        href: "/rpa-solutions",
        description:
            "Automate high-volume, complex, and repetitive tasks across departments by deploying intelligent bots, freeing your workforce to focus on high-value innovation and customer engagement. ",
    },
    {
        id: "13634",
        iconName: "Digital2",
        title: "Next-Gen Business Process Management Automation  ",
        href: "/bpm-automation",
        description:
            "Optimize, orchestrate, and monitor end-to-end workflows with advanced business process management tools for compliance, clarity, and continuous improvement, empowering decision-makers and reducing inefficiencies.  ",
    },
    {
        id: "13s634",
        iconName: "Digital3",
        title: "Document Intelligence & Smart Capture ",
        href: "/document-processing-services",
        description:
            "Leverage AI-powered technology for comprehensive information management by automating document capture, extraction, and analysis, geared towards a dramatic reduction in manual workload for document-intensive business areas.  ",
    },
    {
        id: "13sws634",
        iconName: "Digital4",
        title: "IoT Systems for Smart Operations ",
        href: "/iot-solutions",
        description:
            "Create a Smart Digital Ecosystem by connecting assets, facilities, and supply chains. Real-time IoT platforms bring predictive insights, operational visibility, and data-driven actions to every corner of your business.  ",
    }
];



const Digitalcard = () => {

    return (

        <div className="container mx-auto bg-white/50 backdrop-blur-lg py-16">

            <h2 className="text-center px-0 md:px-50" >Core Transformation & Automation Capabilities</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 index-services-1 !border-b-0 mt-10">

                {offerings.map((offering, index) => {
                    const IconComponent = Icons[offering.iconName];
                    return (
                        <div
                            className="serv-item"
                            key={offering.id}
                        >
                            <FlexiCard
                                title={offering.title}
                                description={offering.description}
                                icon={<IconComponent />}
                                iconPosition="left"
                            >

                                <Link href={offering.href} className="text-primary font-[600] flex">
                                    Read More <Icons.BtnArrow className={"ms-4"} />
                                </Link>

                            </FlexiCard>
                        </div>
                    );
                })}

            </div>
            <div className="text-center mt-12">
            <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
              {" "}
             Transform Your Business
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        

        </div>

    );
};

export default Digitalcard;

// extra use case buttom p h1 etc
{/* <FlexiCard
  title="InfraLens – Cloud & Cost Intelligence "
  description="InfraLens provides real-time, enterprise-wide visibility into your cloud estate - aggregating Azure VMs, App Services, and storage into a centralized intelligence dashboard. It’s an intelligent tool that tracks resource utilization, forecasts costs, and eliminates spend with precision.  "
  icon={<FaUser />}
  iconPosition="left"
>
  <button className="btn btn-primary mt-4">Upgrade Now</button>
</FlexiCard> */}


//  <FlexiCard
//   title="InfraLens – Cloud & Cost Intelligence "
//   description="InfraLens provides real-time, enterprise-wide visibility into your cloud estate - aggregating Azure VMs, App Services, and storage into a centralized intelligence dashboard. It’s an intelligent tool that tracks resource utilization, forecasts costs, and eliminates spend with precision.  "
//   icon={<FaUser />}
//   iconPosition="left"
// />