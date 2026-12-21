import UsaEcommerceHero from "./UsaEcommerceHero";
import UsaEcommerceTrusted from "./UsaEcommerceTrusted";
import UsaEcommerceChallenge from "./UsaEcommerceChallenge";
import UsaEcommerceHowWeWork from "./UsaEcommerceHowWeWork";
import UsaEcommerceAi from "./UsaEcommerceAi";
import UsaEcommerceProof from "./UsaEcommerceProof";
import UsaEcommerceWhy from "./UsaEcommerceWhy";
import UsaEcommerceTestimonials from "./UsaEcommerceTestimonials";
import UsaEcommerceFaq from "./UsaEcommerceFaq";
import UsaEcommerceCta from "./UsaEcommerceCta";
import "./usa-ecommerce-hero.css";
import "./usa-ecommerce-sections.css";
import "./usa-ecommerce-theme.css";

export const metadata = {
  title: "Custom E-Commerce Development - USA | Seasia",
  description:
    "Custom e-commerce development for U.S. brands that have outgrown the template. Custom platforms, headless storefronts, and AI-powered commerce experiences.",
  keywords:
    "USA ecommerce development, US ecommerce, custom ecommerce USA, headless commerce USA, Magento Shopify custom development",
  alternates: {
    canonical: "https://www.seasiainfotech.com/us/ecommerce-development",
  },
  openGraph: {
    title: "Custom E-Commerce Development - USA | Seasia",
    description:
      "Custom e-commerce development for U.S. brands that have outgrown the template.",
    url: "https://www.seasiainfotech.com/us/ecommerce-development",
    siteName: "Seasia Infotech",
    type: "website",
    images: [
      {
        url: "https://www.seasiainfotech.com/images/usa/usa-ecom-banner.png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Custom E-Commerce Development - USA | Seasia",
    description:
      "Custom e-commerce development for U.S. brands that have outgrown the template.",
  },
};

export default function UsEcommerceDevelopmentPage() {
  return (
    <main className="usa-ecommerce-page overflow-x-hidden">
      <UsaEcommerceHero />
      <UsaEcommerceTrusted />
      <UsaEcommerceChallenge />
      <UsaEcommerceHowWeWork />
      <UsaEcommerceAi />
      <UsaEcommerceProof />
      <UsaEcommerceWhy />
      <UsaEcommerceTestimonials />
      <UsaEcommerceFaq />
      <UsaEcommerceCta />
    </main>
  );
}
