"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  FaBrain,
  FaBriefcase,
  FaChartBar,
  FaCheckCircle,
  FaCloud,
  FaCloudUploadAlt,
  FaCode,
  FaDatabase,
  FaEyeFa5 as FaEye,
  FaFileAlt,
  FaHeadset,
  FaLeaf,
  FaLink,
  FaMobileAlt,
  FaPalette,
  FaRobot,
  FaRocket,
  FaServer,
  FaShieldAlt,
  FaWifi,
} from "@/lib/icons";

const SkillMatrixClient = () => {
  const containerRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [screenSize, setScreenSize] = useState("md");
  const totalTooltips = 20;

  // Titles for each outer circle (excluding circle 1)
  const titles = [
    "Machine Learning & LLMs",
    "NLP & Computer Vision",
    "Cloud Services",
    "Cloud Modernization",
    "Cybersecurity",
    "Sustainable IT",
    "Enterprise Apps",
    "Product Engineering",
    "Automation & RPA",
    "Data & BI",
    "IoT & Digital Twins",
    "Blockchain & Web3",
    "UI/UX Design",
    "Quality Engineering",
    "DevOps & SRE",
    "Mobile Development",
    "Digital Transformation",
    "Managed IT Services",
    "Business Analysis",
    "Database Services",
  ];

  // Icons for each service
  const icons = [
    FaBrain, // Machine Learning & LLMs
    FaEye, // NLP & Computer Vision
    FaCloud, // Cloud Services
    FaCloudUploadAlt, // Cloud Modernization
    FaShieldAlt, // Cybersecurity
    FaLeaf, // Sustainable IT
    FaBriefcase, // Enterprise Apps
    FaCode, // Product Engineering
    FaRobot, // Automation & RPA
    FaChartBar, // Data & BI
    FaWifi, // IoT & Digital Twins
    FaLink, // Blockchain & Web3
    FaPalette, // UI/UX Design
    FaCheckCircle, // Quality Engineering
    FaServer, // DevOps & SRE
    FaMobileAlt, // Mobile Development
    FaRocket, // Digital Transformation
    FaHeadset, // Managed IT Services
    FaFileAlt, // Business Analysis
    FaDatabase, // Database Services
  ];

  useEffect(() => {
    const updateDimensions = () => {
      requestAnimationFrame(() => {
        if (containerRef.current) {
          const width = containerRef.current.offsetWidth;
          const height = containerRef.current.offsetHeight;
          setDimensions({ width, height });

          const windowWidth = window.innerWidth;
          if (windowWidth >= 1536) {
            setScreenSize("2xl");
          } else if (windowWidth >= 1280) {
            setScreenSize("xl");
          } else if (windowWidth >= 768) {
            setScreenSize("md");
          } else {
            setScreenSize("sm");
          }
        }
      });
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  // Center circle properties - responsive sizing
  const centerX = dimensions.width / 2;
  const centerY = dimensions.height / 2;
  const centerCircleRadius =
    screenSize === "sm"
      ? 80
      : screenSize === "md"
        ? 70
        : screenSize === "xl"
          ? 140
          : 120; // 2xl and above
  const tooltipRadius =
    Math.min(dimensions.width, dimensions.height) *
    (screenSize === "sm"
      ? 0.28
      : screenSize === "md"
        ? 0.25
        : screenSize === "xl"
          ? 0.38
          : 0.35); // 2xl and above

  // Calculate positions for tooltips in a circular pattern
  // We skip index 0 (circle 1), so we use indices 1-20 for 20 circles
  const getTooltipPosition = (index, total) => {
    // Adjust index: we're using indices 1-20, but need to calculate angle for 20 evenly spaced positions
    // Map index 1-20 to positions 0-19 for angle calculation
    const positionIndex = index - 1;
    const angle = (positionIndex / total) * 2 * Math.PI - Math.PI / 2; // Start from top
    // Extend circles (adjusted indices: what was 2, 11, 12, 21 are now at indices 1, 10, 11, 20)
    // Circle 1 (index 1) and IoT & Digital Twins (index 11) get extra extension for spacing
    // Circle 2 (index 2) and Blockchain & Web3 (index 12) get 1/3 of that
    const extendedRadius =
      index === 1 || index === 11
        ? tooltipRadius * 1.25 // 25% further out for circle 1 and IoT & Digital Twins
        : index === 2 || index === 12
          ? tooltipRadius * 1.0833 // ~8.33% further out for circle 2 and Blockchain & Web3 (1/3 of 25%)
          : index === 10 || index === 20
            ? tooltipRadius * 1.15 // 15% further out for others
            : tooltipRadius;
    const x = centerX + extendedRadius * Math.cos(angle);
    const y = centerY + extendedRadius * Math.sin(angle);
    return { x, y, angle };
  };

  // Determine tooltip direction based on index and angle
  const getTooltipDirection = (index, angle) => {
    // Circles 2 to 10 (indices 1 to 9) use RIGHT tooltip
    if (index >= 1 && index <= 9) {
      return "RIGHT";
    }

    // Circles 12 to 21 (indices 11 to 20) use LEFT tooltip
    if (index >= 11 && index <= 20) {
      return "LEFT";
    }

    // For remaining circle (11), use angle-based direction
    // Normalize angle to 0-2π
    const normalizedAngle =
      ((angle % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);

    // Convert to degrees for easier comparison
    const degrees = (normalizedAngle * 180) / Math.PI;

    // Determine direction based on angle
    // Top: 315-45 degrees (or -45 to 45)
    // Right: 45-135 degrees
    // Bottom: 135-225 degrees
    // Left: 225-315 degrees

    if ((degrees >= 315 && degrees <= 360) || (degrees >= 0 && degrees < 45)) {
      return "TOP";
    } else if (degrees >= 45 && degrees < 135) {
      return "RIGHT";
    } else if (degrees >= 135 && degrees < 225) {
      return "BOTTOM";
    } else {
      return "LEFT";
    }
  };

  // Mobile list view for screens below md
  if (screenSize === "sm") {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center p-4 sm:p-6">
        {/* Global SVG gradient definition for icons */}
        <svg width="0" height="0" style={{ position: "absolute" }}>
          <defs>
            <linearGradient id="iconGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#9FAFEA" />
              <stop offset="100%" stopColor="#4284F4" />
            </linearGradient>
          </defs>
        </svg>

        {/* SKILL MATRIX Title */}
        <motion.div
          className="w-full max-w-md mb-8 mt-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div
            className="w-full rounded-full flex flex-col items-center justify-center relative mx-auto"
            style={{
              background: "linear-gradient(0deg, #9FAFEA 0%, #4284F4 100%)",
              padding: "5px",
              maxWidth: "200px",
            }}
          >
            <div className="w-full rounded-full flex flex-col items-center justify-center relative bg-white py-4">
              <motion.span
                className="text-black font-bold text-lg uppercase tracking-tight"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                SKILL
              </motion.span>
              <motion.span
                className="text-black font-bold text-lg uppercase tracking-tight"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                MATRIX
              </motion.span>
            </div>
          </div>
        </motion.div>

        {/* Services List */}
        <div className="w-full max-w-md space-y-3">
          {titles.map((title, index) => {
            const IconComponent = icons[index];
            return (
              <motion.div
                key={`mobile-item-${index}`}
                className="flex items-center gap-3 p-3 rounded-lg bg-white border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.4 + index * 0.05,
                }}
                whileHover={{
                  scale: 1.02,
                  transition: { duration: 0.2 },
                }}
              >
                <div
                  className="w-10 h-10 rounded-full border border-gray-300 bg-white flex items-center justify-center flex-shrink-0"
                  style={{
                    background:
                      "linear-gradient(0deg, #9FAFEA 0%, #4284F4 100%)",
                    padding: "2px",
                  }}
                >
                  <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                    <IconComponent
                      className="w-5 h-5"
                      style={{
                        fill: "url(#iconGradient)",
                        color: "#4284F4",
                      }}
                    />
                  </div>
                </div>
                <span className="text-sm font-medium text-gray-800 flex-1">
                  {title}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-8 overflow-hidden">
      {/* Global SVG gradient definition for icons */}
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="iconGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#9FAFEA" />
            <stop offset="100%" stopColor="#4284F4" />
          </linearGradient>
        </defs>
      </svg>
      <div
        ref={containerRef}
        className={`relative w-full ${screenSize === "xl" ? "max-w-[1600px]" : "max-w-[1400px]"} mx-auto ${
          screenSize === "sm"
            ? "h-[85vh]"
            : screenSize === "md"
              ? "h-[80vh]"
              : screenSize === "xl"
                ? "h-[95vh]"
                : "h-[90vh]"
        }`}
      >
        {/* SVG for dashed lines */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ zIndex: 1 }}
        >
          {/* Gradient definition matching the main circle border */}
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#9FAFEA" />
              <stop offset="100%" stopColor="#4284F4" />
            </linearGradient>
          </defs>
          {Array.from({ length: totalTooltips }, (_, i) => {
            const index = i + 1; // Skip index 0, use indices 1-20
            const { x, y } = getTooltipPosition(index, totalTooltips);
            const circleRadius =
              screenSize === "sm"
                ? 16
                : screenSize === "md"
                  ? 14
                  : screenSize === "xl"
                    ? 28
                    : 24; // Responsive circle radius

            // Calculate connection point on center circle
            const dx = x - centerX;
            const dy = y - centerY;
            const distance = Math.sqrt(dx * dx + dy * dy);
            const unitX = dx / distance;
            const unitY = dy / distance;

            const centerConnectionX = centerX + unitX * centerCircleRadius;
            const centerConnectionY = centerY + unitY * centerCircleRadius;
            const tooltipConnectionX = x - unitX * circleRadius;
            const tooltipConnectionY = y - unitY * circleRadius;

            // Calculate line length for animation
            const lineLength = Math.sqrt(
              Math.pow(tooltipConnectionX - centerConnectionX, 2) +
                Math.pow(tooltipConnectionY - centerConnectionY, 2),
            );

            return (
              <g key={`line-group-${index}`}>
                <motion.line
                  key={`line-${index}`}
                  x1={centerConnectionX}
                  y1={centerConnectionY}
                  x2={tooltipConnectionX}
                  y2={tooltipConnectionY}
                  stroke="#808080"
                  strokeWidth={
                    screenSize === "sm"
                      ? "0.5"
                      : screenSize === "md"
                        ? "0.5"
                        : screenSize === "xl"
                          ? "1.5"
                          : "1"
                  }
                  strokeDasharray="5,5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.3 + index * 0.05,
                    ease: "easeOut",
                  }}
                />
                {/* Animated circle traveling along the line with gradient color - continuous pulse */}
                <motion.circle
                  cx={centerConnectionX}
                  cy={centerConnectionY}
                  r={
                    screenSize === "sm"
                      ? "2"
                      : screenSize === "md"
                        ? "2"
                        : screenSize === "xl"
                          ? "4"
                          : "3"
                  }
                  fill="url(#gradient)"
                  initial={{
                    cx: centerConnectionX,
                    cy: centerConnectionY,
                    opacity: 0,
                  }}
                  animate={{
                    cx: [
                      centerConnectionX,
                      tooltipConnectionX,
                      centerConnectionX,
                    ],
                    cy: [
                      centerConnectionY,
                      tooltipConnectionY,
                      centerConnectionY,
                    ],
                    opacity: [0, 1, 1, 0, 0],
                  }}
                  transition={{
                    duration: 4,
                    delay: 1.1 + index * 0.05,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                {/* Blue dot at the end of the line */}
                <motion.circle
                  cx={tooltipConnectionX}
                  cy={tooltipConnectionY}
                  r={
                    screenSize === "sm"
                      ? "3"
                      : screenSize === "md"
                        ? "3"
                        : screenSize === "xl"
                          ? "5"
                          : "4"
                  }
                  fill="#3b82f6"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    duration: 0.3,
                    delay: 1.9 + index * 0.05,
                    ease: "easeOut",
                  }}
                />
              </g>
            );
          })}
        </svg>

        {/* Center Circle */}
        <motion.div
          className="absolute"
          style={{
            left: centerX - centerCircleRadius,
            top: centerY - centerCircleRadius,
            width: centerCircleRadius * 2,
            height: centerCircleRadius * 2,
            zIndex: 10,
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {/* Gradient border wrapper */}
          <div
            className="w-full h-full rounded-full flex flex-col items-center justify-center relative"
            style={{
              background: "linear-gradient(0deg, #9FAFEA 0%, #4284F4 100%)",
              padding:
                screenSize === "sm"
                  ? "10px"
                  : screenSize === "md"
                    ? "8px"
                    : screenSize === "xl"
                      ? "20px"
                      : "16px",
            }}
          >
            <div className="w-full h-full rounded-full flex flex-col items-center justify-center relative bg-white">
              <motion.span
                className={`text-black font-bold uppercase tracking-tight ${
                  screenSize === "sm"
                    ? "text-sm"
                    : screenSize === "md"
                      ? "text-xs"
                      : screenSize === "xl"
                        ? "text-3xl"
                        : "text-xl 2xl:text-2xl"
                }`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                SKILL
              </motion.span>
              <motion.span
                className="text-black font-bold text-2xl sm:text-3xl uppercase tracking-tight"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                MATRIX
              </motion.span>
            </div>
          </div>
        </motion.div>

        {/* Tooltip pairs around the circle */}
        {Array.from({ length: totalTooltips }, (_, i) => {
          const index = i + 1; // Skip index 0, use indices 1-20
          const { x, y, angle } = getTooltipPosition(index, totalTooltips);
          const direction = getTooltipDirection(index, angle);
          const circleRadius =
            screenSize === "sm" ? 16 : screenSize === "md" ? 14 : 20; // Responsive circle radius
          const titleIndex = i; // Index for titles array (0-19)
          const IconComponent = icons[titleIndex]; // Get the icon component for this service

          // Responsive sizes
          const circleSize =
            screenSize === "sm"
              ? "w-8 h-8"
              : screenSize === "md"
                ? "w-7 h-7"
                : screenSize === "xl"
                  ? "w-14 h-14"
                  : "w-10 h-10 2xl:w-12 2xl:h-12";
          const iconSize =
            screenSize === "sm"
              ? "w-3 h-3"
              : screenSize === "md"
                ? "w-3 h-3"
                : screenSize === "xl"
                  ? "w-6 h-6"
                  : "w-4 h-4 2xl:w-5 2xl:h-5";
          const textSize =
            screenSize === "sm"
              ? "text-xs"
              : screenSize === "md"
                ? "text-xs"
                : screenSize === "xl"
                  ? "text-base"
                  : "text-sm 2xl:text-base";
          const gapSize =
            screenSize === "sm"
              ? "gap-2"
              : screenSize === "md"
                ? "gap-2"
                : screenSize === "xl"
                  ? "gap-4"
                  : "gap-2.5 2xl:gap-3";
          const tooltipPadding =
            screenSize === "sm"
              ? "px-2 py-0.5"
              : screenSize === "md"
                ? "px-2 py-0.5"
                : screenSize === "xl"
                  ? "px-4 py-1.5"
                  : "px-2.5 py-1 2xl:px-3";

          // Render tooltip based on direction
          const renderTooltip = () => {
            switch (direction) {
              case "RIGHT":
                return (
                  <div
                    className={`flex items-center ${gapSize}`}
                    style={{
                      transform: `translate(-${circleRadius}px, -${circleRadius}px)`,
                    }}
                  >
                    {/* Circle */}
                    <motion.div
                      className={`${circleSize} rounded-full border border-gray-400 text-black bg-white flex items-center justify-center font-semibold cursor-pointer`}
                      initial={{ opacity: 1, scale: 1 }}
                      whileHover={{
                        opacity: [1, 0.3, 1, 0.3, 1],
                        scale: [1, 1.1, 1, 1.1, 1],
                      }}
                      transition={{
                        duration: 1.2,
                        repeat: 2,
                        times: [0, 0.25, 0.5, 0.75, 1],
                        ease: "easeInOut",
                      }}
                    >
                      <IconComponent
                        className={iconSize}
                        style={{
                          fill: "url(#iconGradient)",
                          color: "#4284F4",
                        }}
                      />
                    </motion.div>
                    {/* Tooltip */}
                    <div
                      className={`${tooltipPadding} rounded shadow text-nowrap bg-white ${textSize}`}
                    >
                      {titles[titleIndex]}
                    </div>
                  </div>
                );
              case "LEFT":
                return (
                  <div
                    className={`flex items-center ${gapSize}`}
                    style={{
                      transform: `translate(calc(-100% + ${circleRadius}px), -${circleRadius}px)`,
                    }}
                  >
                    {/* Tooltip */}
                    <div
                      className={`${tooltipPadding} rounded shadow text-nowrap bg-white ${textSize}`}
                    >
                      {titles[titleIndex]}
                    </div>
                    {/* Circle */}
                    <motion.div
                      className={`${circleSize} rounded-full border border-gray-400 text-black bg-white flex items-center justify-center font-semibold cursor-pointer`}
                      initial={{ opacity: 1, scale: 1 }}
                      whileHover={{
                        opacity: [1, 0.3, 1, 0.3, 1],
                        scale: [1, 1.1, 1, 1.1, 1],
                      }}
                      transition={{
                        duration: 1.2,
                        repeat: 2,
                        times: [0, 0.25, 0.5, 0.75, 1],
                        ease: "easeInOut",
                      }}
                    >
                      <IconComponent
                        className={iconSize}
                        style={{
                          fill: "url(#iconGradient)",
                          color: "#4284F4",
                        }}
                      />
                    </motion.div>
                  </div>
                );
              case "TOP":
                return (
                  <div
                    className={`flex flex-col items-center ${gapSize}`}
                    style={{
                      transform: `translate(-${circleRadius}px, calc(-100% + ${circleRadius}px))`,
                    }}
                  >
                    {/* Tooltip */}
                    <div
                      className={`${tooltipPadding} rounded shadow text-nowrap bg-white ${textSize}`}
                    >
                      {titles[titleIndex]}
                    </div>
                    {/* Circle */}
                    <motion.div
                      className={`${circleSize} rounded-full border border-gray-400 text-black bg-white flex items-center justify-center font-semibold cursor-pointer`}
                      initial={{ opacity: 1, scale: 1 }}
                      whileHover={{
                        opacity: [1, 0.3, 1, 0.3, 1],
                        scale: [1, 1.1, 1, 1.1, 1],
                      }}
                      transition={{
                        duration: 1.2,
                        repeat: 2,
                        times: [0, 0.25, 0.5, 0.75, 1],
                        ease: "easeInOut",
                      }}
                    >
                      <IconComponent
                        className={iconSize}
                        style={{
                          fill: "url(#iconGradient)",
                          color: "#4284F4",
                        }}
                      />
                    </motion.div>
                  </div>
                );
              case "BOTTOM":
                return (
                  <div
                    className={`flex flex-col items-center ${gapSize}`}
                    style={{
                      transform: `translate(-${circleRadius}px, -${circleRadius}px)`,
                    }}
                  >
                    {/* Circle */}
                    <motion.div
                      className={`${circleSize} rounded-full border border-gray-400 text-black bg-white flex items-center justify-center font-semibold cursor-pointer`}
                      initial={{ opacity: 1, scale: 1 }}
                      whileHover={{
                        opacity: [1, 0.3, 1, 0.3, 1],
                        scale: [1, 1.1, 1, 1.1, 1],
                      }}
                      transition={{
                        duration: 1.2,
                        repeat: 2,
                        times: [0, 0.25, 0.5, 0.75, 1],
                        ease: "easeInOut",
                      }}
                    >
                      <IconComponent
                        className={iconSize}
                        style={{
                          fill: "url(#iconGradient)",
                          color: "#4284F4",
                        }}
                      />
                    </motion.div>
                    {/* Tooltip */}
                    <div
                      className={`${tooltipPadding} rounded shadow text-nowrap bg-white ${textSize}`}
                    >
                      {titles[titleIndex]}
                    </div>
                  </div>
                );
              default:
                return null;
            }
          };

          return (
            <motion.div
              key={`tooltip-${index}`}
              className="absolute"
              style={{
                left: x,
                top: y,
                zIndex: 5,
              }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                duration: 0.5,
                delay: 0.6 + index * 0.05,
                ease: "easeOut",
              }}
            >
              {renderTooltip()}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default SkillMatrixClient;
