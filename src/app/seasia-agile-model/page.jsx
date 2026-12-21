"use client";
import * as style from "../components/primitives/common.js";
import * as Icons from "../components/icons.jsx";
import Link from "next/link";
import Image from "next/image";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

import React from "react";
const uniqueTools = [
  { top: "Infra Lens" },
  { top: "Prodacker" },
  { top: "PRISM" },
  { top: "Bugbot" },
  { top: "Raptor Vista" },
  { top: "Mobo Raptors" },
  { top: "Infra Lens" },
  { top: "Seasia Tracker" },
  { top: "Revizo Board" },
  { top: "Releasaurs" },
  { top: "Code Naut" },
  { top: "DevOps Genie" },
];

const otherTools = [
  "Jira",
  "Teams",
  "Azure",
  "AWS",
  "N Unit",
  "Trello",
  "Slack",
  "Rally",
  "Asana",
  "Figma",
  "Figjam",
  "Miro",
  "GCP",
  "Git Lab",
  "Jenkins",
  "Cypress",
  "Selenium",
  "Tableu",
  "Balsmiq",
  "Splunk",
  "Mantis",
  "Burp Suite",
  "ELK Stack",
  "Wire Shark",
  "Bit Bucket",
  "Tensor Flow",
  "Metasploit",
  "Terra Form",
  "Amazon Sagemaker",
  "Azure-Data Bricks",
];
const workflowData = [
  {
    tools: ["Leads Portal"],
    process: "Discovery & Client Onboarding",
    activities: [
      "Kick Off",
      "Stakeholder Introduction",
      "PRISM and Prodacker Introduction ",
      "Proposal and Contract",
      "Agreements (NDA)",
      "Requirement Elicitation",
      "UX Analysis",
    ],
    valueAdditions: [
      "AI driven Lead Scoring",
      "Potential Spam Detection",
      "Plus Time Saving Using Smart Autoreply Engine",
      "Sales Increase with Data Driven Insights",
    ],
  },

  {
    tools: ["Prodacker"],
    process: "Planning & Design",
    activities: [
      "Project Planning",
      "Security Planning",
      "QA Planning",
      "Tech Evaluation",
      "Architecture Design",
      "Domain Modelling",
    ],
    valueAdditions: [
      "Efficient Planning Using Prodacker as Multitude of Apps",
      "More Optimized Resource Allocation",
    ],
  },

  {
    tools: [
      "Prodacker-Helpdesk",
      "PRISM",
      "Bugbot",
      "Raptor Vista",
      "Mobo Raptors",
      "Inventory Management",
    ],
    process: "Project Execution",
    activities: [
      "Define Backlog",
      "Sprint Planning",
      "Daily Scrum        ",
      "Sprint Review",
      "Sprint Retro",
      "Client Engagement through PRISM",
    ],
    valueAdditions: [
      "Efficient Execution Using Prodacker as a Multitude of Apps.",
      "Managed to Stabilize Effort Variance ",
      "Managed to Stabilize Schedule Variance ",
      "Test Precision with our Test Automation Framework",
      "Efficient Testing Speed and 100% Accuracy with AI Enabled Suite",
      "Improved performance with AI Enabled Tracking Tool and Recommendations",
    ],
  },

  {
    tools: ["Seasia Tracker", "Prodacker", "PRISM", "Raptor Insight"],
    process: "Monitoring and Controlling",
    activities: [
      "Task Tracking",
      "Activities Tracking",
      "Screen Shot ",
      "Time tracking",
      "AI/ML model implementation for resource behaviour and time spent on screen",
      "Payment Tracking through PRSIM",
      "RISK Mitigation through PRISM",
      "Client Escalation through PRISM",
    ],
    valueAdditions: [
      "Upward Trend in Client Satisfaction Index",
      "Rise in Client Retention",
      "Managed to Stabilize Schedule Variance ",
      "Improved Client Satisfaction through Proactive Engagement  ",
      "Pathbreaking  insights with consolidated Manual, Automated and Performance Test Dashboards",
      "Early Detection of Unethical Activity with the Help of Tracker Results in Higher Security",
    ],
  },

  {
    tools: ["Infra Lens", "Revizo Board", "Releasaurs", "Code Naut"],
    process: "Deployment",
    activities: ["Dev Ops ", "Data Migration"],
    valueAdditions: [
      "Comprehensive Overview of N Number of Production, Non Production Environments",
      "Smart Database Snapshot and Clones Enabling Better Backup Recovery and Testing Scenarios   ",
      "Decline in Incorrect Code Deployment Due To Human Error",
      "Detailed History of Deployment Process \nHelps in Better Decision Making and Tracking ",
      "Less Production Issues by Enabling Post Deployment Validation",
      "Unwanted Cloud Charges with the Help of Infra Auditing",
    ],
  },

  {
    tools: ["Prodacker", "Devops Genie", "Inventory Management"],
    process: "Support and Maintenance",
    activities: [
      "Dev Support for stipulated Time",
      "Yearly Maintenance support",
      "Server and Infrastructure Maintenance",
    ],
    valueAdditions: [
      "Faster Ticket Closure",
      "Software Version Compliance Maintenance ",
      "Backward Compatibility",
    ],
  },

  {
    tools: ["Prodacker", "Seasia Tracker"],
    process: "Dashboard and Reporting",
    activities: [
      "Task Report",
      "Resource Allocation Report",
      "Milestone Reports",
      "Attendance Report",
      "Work Dairy",
      "Reward Points report",
      "Activity Reports",
    ],
    valueAdditions: [
      "Hawk’s Eye Progress View at All Levels",
      "Upward Trend in Client Happiness Index  By Tracking  KPI’s to Evaluate Project Health",
      "Better Decision Making with the Help of Data Driven Insights",
    ],
  },

  {
    tools: ["Prodacker", "PRISM", "Seasia Tracker"],
    process: "Continuous Improvement",
    activities: [
      "Lesson Learnt from previous projects ",
      "Effort Variance report",
      "Schedule Variance Report",
      "Various performance matrices derived from Prodacker , derived from Prodacker , PRSIM and Tracker",
    ],
    valueAdditions: [
      "Faster Risk Mitigation Using AI Based Recommendations",
      "Enables Continuous Feedbacks and Reviews",
    ],
  },
];

export default function OurBlog() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname === "/sam-page") {
      document.body.style.backgroundColor = "white";
    } else {
      document.body.style.backgroundColor = "";
    }

    return () => {
      document.body.style.backgroundColor = "";
    };
  }, [pathname]);

  return (
    <main className="">
      <section className="container mx-auto mt-20 px-4 lg:px-0 ">
        <div className="">
          <h1 className="text-[#4284F4] font-bold">Seasia Agile Model (SAM)</h1>
          <p className="">
            With the expertize of CMMI Level 5 processes and Agile methodology
            for many years, we researched the best framework and models,
            analyzed their output, and rectified <br />
            their gaps and we created our own framework, SAM (Seasia Agile
            Model)
          </p>
        </div>
      </section>

      <section className="container mx-auto mt-6 px-4 lg:px-0 ">
        <h4 className="md:!text-[30px] !font-medium ">
          Tools that Set Us Apart
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-6 ">
          {uniqueTools.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center bg-[#FFFFFF1A] px-10 py-5 shadow-lg backdrop-blur-[15px] "
              style={{
                boxsahadow: "0px 4px 20px 6px #0000000A",
              }}
            >
              <div className="text-[18px] font-medium">{item.top}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="container mx-auto my-10 px-4 lg:px-0 ">
        <h4 className="md:!text-[30px] !font-medium mb-4">
          Other Industry Tools We Use
        </h4>

        <div className="flex flex-wrap gap-5">
          {otherTools.map((tool, index) => (
            <div
              key={index}
              className="px-8 py-3 border border-[#4284F433] rounded-full bg-[#BED5FF1A] text-[14px] shadow-sm"
            >
              {tool}
            </div>
          ))}
        </div>
      </section>

      {/* Grid Section */}
      {/* Grid Section */}
      <section className="container mx-auto my-20 ">
        {/* Mobile Version */}
        <div className="block md:hidden space-y-4 bg-[#4284F4] px-3 pb-6">
            <div className="bg-[#4284F4] text-white p-6 font-medium text-2xl">
            Tools
          </div>
          {workflowData.map((row, index) => (
            <MobileCard key={index} row={row} />
          ))}
        </div>

        {/* Desktop Version */}
        <div className="px-4 lg:px-0 ">
            <div className="hidden md:grid grid-cols-1 lg:grid-cols-4 ">
          {/* Header Row */}
          <div className="bg-[#4284F4] text-white p-6 font-medium text-2xl">
            Tools
          </div>
          <div className="p-6 font-semibold text-[#4284F4] text-2xl bg-[#F9F9F9] ">
            Process
          </div>
          <div className="p-6 font-semibold text-[#4284F4] text-2xl border-t border-l border-r border-[#D9D9D9]">
            Activities
          </div>
          <div className="p-6 font-semibold text-[#4284F4] text-2xl border-t border-r border-[#D9D9D9]">
            Value Addition
          </div>

          {workflowData.map((row, index) => (
            <React.Fragment key={index}>
              {/* Tools Column */}
              <div className="bg-[#4284F4] p-4 !pr-10 flex flex-col items-end relative">
                <div className="flex flex-col gap-4 w-full items-start p-4 bg-[#5591f5] rounded-2xl relative">
                  {row.tools.map((tool, tIndex) => (
                    <div key={tIndex}>
                      <div className="text-white px-5 py-4 rounded-full text-base font-medium border border-[#FFFFFF4D]">
                        {tool}
                      </div>
                    </div>
                  ))}
                  <div className="absolute top-7 -right-2 w-8 h-8 bg-[#5591f5] transform -translate-y-1/2 rotate-45 z-0"></div>
                </div>
              </div>

              {/* Process Column */}
              <div className="relative pb-6 px-12 flex justify-between bg-[#F9F9F9]">
                <div className="absolute left-5 top-0 bottom-0 w-px border-l-2 border-dashed border-gray-300"></div>
                <div className="absolute left-2 top-4 w-7 h-7 rounded-full bg-[#4284F4] shadow-sm z-10"></div>
                <h3 className="font-bold !text-[18px] text-gray-800">
                  {row.process}
                </h3>
                <div className="text-[#4284F4] font-bold text-xl">{">>"}</div>
              </div>

              {/* Activities */}
              <div className="px-4 pb-6 flex flex-col border-l border-r border-[#D9D9D9]">
                <ul className="space-y-3">
                  {row.activities.map((act, aIndex) => (
                    <li
                      key={aIndex}
                      className="flex items-start gap-3 text-sm text-gray-600"
                    >
                      <span className="mt-2.5 w-2 h-2 bg-black"></span>
                      <span className="text-lg">{act}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Value Additions */}
              <div className="px-4 pb-6 flex flex-col border-l border-r border-[#D9D9D9]">
                <ul className="space-y-3">
                  {row.valueAdditions.map((va, vIndex) => (
                    <li
                      key={vIndex}
                      className="flex items-start gap-3 text-sm text-gray-600"
                    >
                      <span className="mt-2.5 w-2 h-2 bg-black"></span>
                      <span className="text-lg">{va}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </React.Fragment>
          ))}
        </div>
            </div>
        
      </section>
    </main>
  );
}
function MobileCard({ row }) {
  const [open, setOpen] = React.useState(false);

  return (
    <div className="bg-[#337BFF33] overflow-hidden  border border-[#ffffffce]">
      {/* Header */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center px-4 py-4 text-white font-medium text-lg text-start"
      >
        <span>{row.tools.join(", ")}</span>

        <span
          className={`transform transition-transform duration-300 ${
            open ? "rotate-90" : "rotate-0"
          }`}
        >
         <svg width="20" height="20" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0 8.5C0 10.1811 0.498516 11.8245 1.43251 13.2223C2.3665 14.6202 3.69402 15.7096 5.24719 16.353C6.80036 16.9963 8.50943 17.1646 10.1583 16.8367C11.8071 16.5087 13.3217 15.6992 14.5104 14.5104C15.6992 13.3217 16.5087 11.8071 16.8367 10.1583C17.1646 8.50943 16.9963 6.80036 16.353 5.24719C15.7096 3.69402 14.6202 2.3665 13.2223 1.43251C11.8245 0.498516 10.1811 0 8.5 0C6.24641 0.00243743 4.08581 0.898753 2.49228 2.49228C0.898753 4.08581 0.00243743 6.24641 0 8.5ZM10.2956 4.45754L12.8357 6.99762C13.0331 7.19495 13.1896 7.42923 13.2964 7.68707C13.4033 7.94491 13.4582 8.22126 13.4582 8.50035C13.4582 8.77944 13.4033 9.0558 13.2964 9.31364C13.1896 9.57148 13.0331 9.80575 12.8357 10.0031L10.2956 12.5425L10.2779 12.5595C10.2116 12.627 10.1325 12.6805 10.0452 12.717C9.9579 12.7534 9.86417 12.772 9.76957 12.7716C9.67496 12.7712 9.58139 12.7519 9.49438 12.7147C9.40736 12.6776 9.32867 12.6234 9.26294 12.5554C9.19721 12.4873 9.14578 12.4068 9.11169 12.3186C9.07759 12.2303 9.06151 12.1361 9.06441 12.0416C9.06731 11.947 9.08912 11.854 9.12856 11.768C9.168 11.682 9.22427 11.6048 9.29404 11.5409L11.6266 9.20833L4.25 9.21329C4.06214 9.21329 3.88197 9.13866 3.74913 9.00582C3.61629 8.87299 3.54167 8.69282 3.54167 8.50496C3.54167 8.31709 3.61629 8.13693 3.74913 8.00409C3.88197 7.87125 4.06214 7.79662 4.25 7.79662L11.6259 7.79167L9.29404 5.45912C9.22639 5.39378 9.17242 5.31562 9.1353 5.2292C9.09818 5.14278 9.07864 5.04984 9.07782 4.95578C9.077 4.86173 9.09493 4.76846 9.13054 4.68141C9.16616 4.59436 9.21875 4.51527 9.28526 4.44876C9.35177 4.38225 9.43085 4.32966 9.51791 4.29404C9.60496 4.25843 9.69823 4.2405 9.79228 4.24132C9.88633 4.24214 9.97928 4.26168 10.0657 4.2988C10.1521 4.33593 10.2303 4.38989 10.2956 4.45754Z" fill="white"/>
</svg>

        </span>
      </button>

      {/* Content */}
      {open && (
        <div className="bg-[#337BFF33] p-4 space-y-4">
          {/* Process */}
          <div>
            <h6 className="text-white font-semibold text-lg mb-3">Process</h6>
            <p className="text-white">{row.process}</p>
          </div>

          {/* Activities */}
          <div>
            <h6 className="text-white font-semibold text-lg mb-3">Activities</h6>
            <ul className="space-y-1 text-white">
              {row.activities.map((a, i) => (
                <li key={i} className="flex gap-2">
                  <span className="w-2 h-2 bg-[white] rounded-full mt-2"></span>
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Value Addition */}
          <div>
            <h6 className="text-white font-semibold text-lg mb-3">
              Value Addition
            </h6>
            <ul className="space-y-1 text-white">
              {row.valueAdditions.map((v, i) => (
                <li key={i} className="flex gap-2">
                  <span className="w-2 h-2 bg-[white] rounded-full mt-2"></span>
                  <span>{v}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
