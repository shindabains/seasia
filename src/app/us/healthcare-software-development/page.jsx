import UsaHealthcareHero from "./UsaHealthcareHero";
import UsaHealthcareTrusted from "./UsaHealthcareTrusted";
import UsaHealthcareCapabilities from "./UsaHealthcareCapability";
import UsaHealthcareHowWeWork from "./UsaHealthcareHowWeWork";
import UsaHealthcareProof from "./UsaHealthcareProof";
import UsaHealthcareWhy from "./UsaHealthcareWhy";
import UsaHealthcareTestimonials from "./UsaHealthcareTestimonials";
import UsaHealthcareFaq from "./UsaHealthcareFaq";
import UsaHealthcareCta from "./UsaHealthcareCta";
import UsaHealthcareScrollContact from "./UsaHealthcareScrollContact";
import "./usa-healthcare-hero.css";
import "./usa-healthcare-sections.css";
import "./usa-healthcare-theme.css";

export const metadata = {
  title: "Healthcare Software Development - USA | Seasia",
  description:
    "Custom healthcare software development for U.S. organizations. Platforms, integrations, and clinical systems built for production.",
  keywords:
    "USA healthcare software development, custom healthcare software, EHR development, healthcare app development USA",
  alternates: {
    canonical: "https://www.seasiainfotech.com/us/healthcare-software-development",
  },
  openGraph: {
    title: "Healthcare Software Development - USA | Seasia",
    description:
      "Custom healthcare software development for U.S. organizations.",
    url: "https://www.seasiainfotech.com/us/healthcare-software-development",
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
    title: "Healthcare Software Development - USA | Seasia",
    description:
      "Custom healthcare software development for U.S. organizations.",
  },
};

export default function UsHealthcareSoftwareDevelopmentPage() {
  return (
    <main className="usa-healthcare-page overflow-x-clip">
      <UsaHealthcareHero />
      <UsaHealthcareTrusted />
      <UsaHealthcareCapabilities />
      <UsaHealthcareHowWeWork />
      <UsaHealthcareProof />
      <UsaHealthcareWhy />
      <UsaHealthcareTestimonials />
      <UsaHealthcareFaq />
      <UsaHealthcareCta />
      <UsaHealthcareScrollContact />
    </main>
  );
}
