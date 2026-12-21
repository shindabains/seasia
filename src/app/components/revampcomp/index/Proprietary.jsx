"use client";
import { motion } from "framer-motion";
import * as style from "../../primitives/common";
import Link from "next/link";
import * as Icons from "../../Homepageicon";
import PropTypes from "prop-types";
import FlexiCard from "../../FlexiCard";

export const Toolchain = [
  {
    id: "13ssww634",
    iconName: "deliveryPhilosophy",
    title: "SAM – Our Delivery Philosophy ",
    description:
      "Seasia Agile Model (SAM) is our collaborative delivery ecosystem that brings client stakeholders, Seasia experts, and our smart AI toolchain into a single, data‑driven loop. By uniting Scrum rigor with real‑time analytics, SAM powers continuous planning, predictive risk control, and automated governance, delivering production‑ready value at enterprise scale. ",
    link: "./seasia-agile-model",
  },

  {
    id: "1362334",
    iconName: "deliveryNerveCenter",
    title: "Prodacker – Delivery Nerve-Center ",
    description:
      "An intelligent project-governance platform that unifies project planning, communication threads, ticket queues, progress tracking, and KPI dashboards into a single command center to give clients real-time visibility, audit-ready metrics, and confidence in on-time, on-budget delivery. ",
    link: "./prodacker",
  },
  {
    id: "13sww634",
    iconName: "bugBotAutonomous",
    title: "BugBot – Autonomous Quality Guard ",
    description:
      " BugBot is an AI-powered QA copilot that automates test creation, data generation, visual checks, and bug tracking to streamline workflows, enhance collaboration, and enable faster delivery of high-quality, reliable software. The tool cuts QA cycles by up to 40%.    ",
    link: "./bugbot",
  },
  {
    id: "13433334",
    iconName: "cloudCostIntelle",
    title: "InfraLens – Cloud & Cost Intelligence ",
    description:
      "InfraLens provides real-time, enterprise-wide visibility into your cloud estate - aggregating Azure VMs, App Services, and storage into a centralized intelligence dashboard. It’s an intelligent tool that tracks resource utilization, forecasts costs, and eliminates spend with precision.  ",
    link: "./infralens",
  },
];

const Proprietary = ({ title, discription, icon }) => {
  return (
    <div className={`${style.grid.base} h-full `}>
      <div className={`${style.grid.span(4)} px-2  sm:px-5 sm:pt-5 `}>
        <div className="flex items-center h-full 2xl:pe-15">
          <motion.div className="flex flex-col justify-start">
            <div className="mt-8 mb-0 sm:mb-4 md:mt-0 [&_svg]:w-[70px] flex justify-start sm:scale-100 shrink-0">
              {icon}
            </div>
            <h2 className="mt-8 sm:mt-0 sm:my-5 px-2 sm:px-0  2xl:max-w-[60%] grow sm:block">
              {title}
            </h2>
            <p className="px-2 sm:px-0 mb-6 sm:mb-5">{discription}</p>
          </motion.div>
        </div>
      </div>
      {/* <div className={`${style.grid.span(1)}`} /> */}
      <motion.div className={`${style.grid.span(8)} px-5 sm:px-0 pb-4 sm:pb-0`}>
        <div
          className={`${style.grid.base}  items-start offerings-odd mb-10 sm:mb-0`}
          style={{ gap: "0" }}
        >
          {Toolchain.map((offering, index) => {
            const IconComponent = Icons[offering.iconName];
            return (
              <Link
                className={`${style.grid.span(
                  6
                )} items group transition-colors text-black! hover:text-white! py-8 sm:py-0 px-5 sm:px-0 hover:bg-[#4284F4] `}
                key={offering.id}
                href={offering.link}
              >
                <FlexiCard
                  title={offering.title}
                  description={offering.description}
                  icon={<IconComponent />}
                  iconPosition="sm:right"
                />
              </Link>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
};

Proprietary.propTypes = {
  title: PropTypes.string.isRequired,
  discription: PropTypes.string.isRequired,
  icon: PropTypes.elementType.isRequired,
};

export default Proprietary;

//  <div className={`${style.section} ${style.grid.base} ${style.Proprietary.base}`}></div>
