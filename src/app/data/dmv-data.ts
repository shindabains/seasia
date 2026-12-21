
import * as dmvIcons from "../dmv-software/dmvIcons";
export const caseStudiesData = [
    {
           icon: dmvIcons.manual, // Placeholder icon - consider updating to a Server/Database icon
           title: "Manual, Paper-Based Workflows",
           points: ["Slowed down operations and caused data inconsistencies."],
       },
       {
           icon: dmvIcons.legacySystem, // Placeholder icon - consider updating to a Document/Manual icon
           title: "Legacy Systems",
           points: ["The mainframe lacked flexibility, integration, and future-readiness."],
       },
       {
           icon: dmvIcons.legulatoryComp, // Placeholder icon - consider updating to a Settings/Policy icon
           title: "Regulatory Complexities",
           points: ["Constant policy updates made compliance tracking difficult."],
       },
        {
           icon: dmvIcons.Poorcitizen, // Placeholder icon - consider updating to a Settings/Policy icon
           title: "Poor Citizen Experience",
           points: ["Long wait times and limited office hours lowered satisfaction."],
       },
        {
           icon: dmvIcons.infra, // Placeholder icon - consider updating to a Settings/Policy icon
           title: "Infrastructure Overload",
           points: [" High application volumes during renewal seasons caused system slowdowns."],
       },
];
export const chipsData = [
    {
        title: "24/7 Online Licensing & Registration",
        description: "Citizens can apply, renew, and pay anytime, anywhere. ",
    },
    {
        title: "Smart Scheduling & Queue Management",
        description: "Balances in-office traffic and boosts service efficiency.",
    },
    {
        title: "Automated Testing Management",
        description: "Conducts secure theory tests with instant result generation.",
    },
    {
        title: "Compliance Dashboard",
        description: "Generates audit-ready reports in real time.",
    },
    {
        title: "Fraud Prevention & Security",
        description: "Advanced identity verification and data encryption. ",
    },
     {
        title: "Vehicle Management System",
        description: "A unified vehicle registration management software for ownership tracking and renewals.",
    },
     
     
];

export const healthcareData = {
    imageSrc: "/images/dmv4.png",
    title1: "Impact and Measurable Results", // Retaining the original title structure
    description: "The implementation of Seasia’s DMV compliance and fraud prevention software brought measurable improvements in efficiency, reliability, and trust making the DMV a model of digital governance.",

    points: [
        {
            heading:"",
            text: "65% reduction in citizen wait times",
        },
        {
            heading: "",
            text: "40% improvement in employee task efficiency",
        },
        {
            heading: "",
            text: "30% faster application processing",
        },
        {
            heading: "",
            text: "Zero compliance errors since deployment",
        },
          {
            heading: "",
            text: "50% increase in citizen satisfaction scores ",
        }, 
       
    ]

};