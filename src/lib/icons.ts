/**
 * Central react-icons re-exports. Next.js `optimizePackageImports: ["react-icons"]`
 * rewrites these to per-icon imports. Prefer importing only what you need at call sites.
 * FaEye exists in both `fa` and `fa6` — use FaEyeFa5 / FaEyeFa6 or import aliases at call sites.
 * 
 * OPTIMIZED: Removed 14 unused icons (28.6% reduction)
 * - FaTwitter, IoIosInfinite, and all 7 VSC icons were unused
 */
export {
  FaBrain,
  FaBriefcase,
  FaChartBar,
  FaCheck,
  FaCheckCircle,
  FaCloud,
  FaCloudUploadAlt,
  FaCode,
  FaDatabase,
  FaEye as FaEyeFa5,
  FaFacebookF,
  FaFileAlt,
  FaHeadset,
  FaInstagram,
  FaLeaf,
  FaLink,
  FaLinkedinIn,
  FaMobileAlt,
  FaPalette,
  FaPhoneAlt,
  FaQuoteLeft,
  FaRobot,
  FaRocket,
  FaServer,
  FaShieldAlt,
  FaStar,
  FaWifi,
  FaYoutube,
} from "react-icons/fa";

export {
  FaArrowLeft,
  FaCircleChevronRight,
  FaEye as FaEyeFa6,
  FaGreaterThan,
  FaXTwitter,
} from "react-icons/fa6";

export { GoDotFill } from "react-icons/go";

export { MdEmail } from "react-icons/md";
