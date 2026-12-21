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
        iconName: "CloudMigration",
        title: "Cloud Migration (AWS • Azure • GCP) ",
        href:"/cloud-migration-services",
        description:
            "Effortlessly migrate workloads, data, and applications with zero downtime, paving the way for a powerful enterprise cloud transformation and advanced cloud optimization strategies.  ",
    },
    {
        id: "13634",
        iconName: "ServerLess",
        title: "Serverless & Cloud-Native App Development ",
        href:"/cloud-native-applications",
        description:
            "Harness the power of event-driven microservices that seamlessly auto-scale, reduce costs, and accelerate your time-to-market. ",
    },
    {
        id: "13s634",
        iconName: "CICD",
        title: "CI/CD & DevOps Implementation ",
        href:"/devops-services",
        description:
            "Automated pipelines, infrastructure-as-code, and agile development for cloud modernization, boosting release velocity. ",
    },
    {
        id: "13sws634",
        iconName: "CloudSecurity",
        title: "Cloud Security & Compliance ",
        href:"/cloud-security-compliance",
        description:
            "Multi-layered security, continuous monitoring, and frameworks aligned to ISO 27001, HIPAA, and GDPR to develop secure and compliant cloud applications. ",
    }
];



const CloudInfraCard = () => {

    return (

        <div className="container mx-auto bg-white/50 backdrop-blur-lg py-16">

            <h2 className="text-center px-0 md:px-50" >Our Cloud & Infrastructure Modernization Capabilities</h2>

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
             Start Your Cloud Build
              <Icons.BtnArrowBlue className={"ms-2"} />
            </Link>
          </div>
        

        </div>

    );
};

export default CloudInfraCard;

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