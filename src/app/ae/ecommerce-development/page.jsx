import DubaiUaeHero from "./DubaiUaeHero";
import DubaiUaeTrusted from "./DubaiUaeTrusted";
import DubaiUaeChallenge from "./DubaiUaeChallenge";
import DubaiUaeHowWeWork from "./DubaiUaeHowWeWork";
import DubaiUaeAi from "./DubaiUaeAi";
import DubaiUaeProof from "./DubaiUaeProof";
import DubaiUaeWhy from "./DubaiUaeWhy";
import DubaiUaeTestimonials from "./DubaiUaeTestimonials";
import DubaiUaeFaq from "./DubaiUaeFaq";
import DubaiUaeCta from "./DubaiUaeCta";
import DubaiUaeScrollContact from "./DubaiUaeScrollContact";
import "./dubai-uae-hero.css";
import "./dubai-uae-sections.css";

export const metadata = {
  title: "Custom E-Commerce Solutions for Dubai & UAE | Seasia",
  description:
    "Custom e-commerce development for UAE brands that have outgrown the marketplace and the template. Headless storefronts, custom platforms, and marketplace-ready commerce.",
  keywords:
    "Dubai ecommerce development, UAE ecommerce, custom ecommerce Dubai, headless commerce UAE, Magento Shopify custom development",
  alternates: {
    canonical: "https://www.seasiainfotech.com/ae/ecommerce-development",
  },
  openGraph: {
    title: "Custom E-Commerce Solutions for Dubai & UAE | Seasia",
    description:
      "Custom e-commerce development for UAE brands that have outgrown the marketplace and the template.",
    url: "https://www.seasiainfotech.com/ae/ecommerce-development",
    siteName: "Seasia Infotech",
    type: "website",
    images: [
      {
        url: "https://www.seasiainfotech.com/images/dubai/dubai-banner.png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Custom E-Commerce Solutions for Dubai & UAE | Seasia",
    description:
      "Custom e-commerce development for UAE brands that have outgrown the marketplace and the template.",
  },
};

export default function DubaiUaePage() {
  return (
    <main className="dubai-uae-page overflow-x-hidden">
      <DubaiUaeHero />
      <DubaiUaeTrusted />
      <DubaiUaeChallenge />
      <DubaiUaeHowWeWork />
      <DubaiUaeAi />
      <DubaiUaeProof />
      <DubaiUaeWhy />
      <DubaiUaeTestimonials />
      <DubaiUaeFaq />
      <DubaiUaeCta />
      <DubaiUaeScrollContact />
    </main>
  );
}
