import AeHealthcareHero from "./AeHealthcareHero";
import AeHealthcareTrusted from "./AeHealthcareTrusted";
import AeHealthcareCapabilities from "./AeHealthcareCapability";
import AeHealthcareHowWeWork from "./AeHealthcareHowWeWork";
import AeHealthcareProof from "./AeHealthcareProof";
import AeHealthcareWhy from "./AeHealthcareWhy";
import AeHealthcareTestimonials from "./AeHealthcareTestimonials";
import AeHealthcareFaq from "./AeHealthcareFaq";
import AeHealthcareCta from "./AeHealthcareCta";
import AeHealthcareScrollContact from "./AeHealthcareScrollContact";
import "./ae-healthcare-hero.css";
import "./ae-healthcare-sections.css";
import "./ae-healthcare-theme.css";

export const metadata = {
  title: "Healthcare Software Development - UAE | Seasia",
  description:
    "Custom healthcare software development for the UAE. Clinical platforms, NABIDH, Malaffi and Riayati integrations, and clinical AI built for production.",
  keywords:
    "UAE healthcare software development, Dubai healthcare software, NABIDH integration, Malaffi integration, Riayati integration, clinical AI UAE",
  alternates: {
    canonical: "https://www.seasiainfotech.com/ae/healthcare-software-development",
  },
  openGraph: {
    title: "Healthcare Software Development - UAE | Seasia",
    description:
      "Deploy compliant healthcare platforms and clinical AI for UAE regulatory, interoperability, and data requirements.",
    url: "https://www.seasiainfotech.com/ae/healthcare-software-development",
    siteName: "Seasia Infotech",
    type: "website",
    images: [
      {
        url: "https://www.seasiainfotech.com/images/usa-ecom/usa-healthcare-banner.webp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Healthcare Software Development - UAE | Seasia",
    description:
      "Deploy compliant healthcare platforms and clinical AI for the UAE.",
  },
};

export default function AeHealthcareSoftwareDevelopmentPage() {
  return (
    <main className="ae-healthcare-page overflow-x-clip">
      <AeHealthcareHero />
      <AeHealthcareTrusted />
      <AeHealthcareCapabilities />
      <AeHealthcareHowWeWork />
      <AeHealthcareProof />
      <AeHealthcareWhy />
      <AeHealthcareTestimonials />
      <AeHealthcareFaq />
      <AeHealthcareCta />
      <AeHealthcareScrollContact />
    </main>
  );
}
