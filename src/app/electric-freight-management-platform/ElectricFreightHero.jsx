import HeroSection from "../components/HeroSection";
import { heroContent } from "./caseStudyData";

export default function ElectricFreightHero() {
  const { imageSrc, title, paragraph, buttonText, buttonLink } = heroContent;

  return (
    <HeroSection
      imageSrc={imageSrc}
      title={title}
      paragraph={paragraph}
      buttonText={buttonText}
      buttonLink={buttonLink}
      paddingY="2xl:py-7 py-16"
      blurEffect=""
    />
  );
}
