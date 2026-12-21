import Script from "next/script";
import HomeClient from "./HomePageLogos";

/** ISR: cache homepage shell at the CDN / server to improve TTFB for repeat visitors */
export const revalidate = 3600;

export const metadata = {
  title: "Enterprise AI Solutions & Custom Software Development | Seasia",
  description:
    "Seasia builds secure, scalable enterprise AI and custom software solutions that empower global businesses to innovate, automate operations, and drive confident growth.",
  keywords:
    "Enterprise AI Solutions, AI Solutions Company, Custom Software Development, Enterprise Software Development Company, AI & ML Development Company, Digital Transformation Services",
  alternates: {
    canonical: "https://www.seasiainfotech.com/",
  },
  openGraph: {
    title: "Enterprise AI & Custom Software Development | Seasia",
    description:
      "Seasia helps enterprises build secure, scalable AI and software solutions that drive automation, innovation, and long-term business growth.",
    url: "https://www.seasiainfotech.com/",
    siteName: "Seasia Infotech",
    type: "website",
    images: [
      {
        url: "https://www.seasiainfotech.com/images/screen2.webp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Enterprise AI & Custom Software Development | Seasia",
    description:
      "Seasia helps enterprises build secure, scalable AI and software solutions that drive automation, innovation, and long-term business growth.",
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://www.seasiainfotech.com/#webpage",
  url: "https://www.seasiainfotech.com/",
  name: "Enterprise AI Solutions & Custom Software Development | Seasia",
  inLanguage: "en",
  description:
    "Seasia builds secure, scalable enterprise AI and custom software solutions that empower global businesses to innovate, automate operations, and drive confident growth.",
  isPartOf: {
    "@type": "WebSite",
    "@id": "https://www.seasiainfotech.com/#website",
    url: "https://www.seasiainfotech.com/",
    name: "Seasia Infotech",
    inLanguage: "en",
  },
  about: {
    "@type": "Organization",
    "@id": "https://www.seasiainfotech.com/#organization",
    name: "Seasia Infotech",
    url: "https://www.seasiainfotech.com/",
    logo: "https://www.seasiainfotech.com/logo.svg",
    sameAs: [
      "https://www.linkedin.com/company/seasia-infotech/",
      "https://www.facebook.com/SeasiaInfotechIndia/",
      "https://x.com/seasiainfotech",
      "https://www.instagram.com/seasiainfotech/",
      "https://www.youtube.com/channel/UCbd65iTSUbz0uRMHcXNOw-w",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-7973257640",
      contactType: "sales",
      areaServed: ["US", "UK", "IN", "UAE", "EU"],
      availableLanguage: "en",
    },
    address: [
      {
        "@type": "PostalAddress",
        streetAddress: "5858 Horton Street, Suite 101",
        addressLocality: "Emeryville",
        addressRegion: "California",
        postalCode: "94608",
        addressCountry: {
          "@type": "Country",
          name: "US",
        },
      },
      {
        "@type": "PostalAddress",
        streetAddress: "C-136, Industrial Area",
        addressLocality: "Phase 8",
        addressRegion: "Chandigarh",
        postalCode: "160071",
        addressCountry: {
          "@type": "Country",
          name: "IN",
        },
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "120",
      bestRating: "5",
    },
    review: [
      {
        "@type": "Review",
        datePublished: "2024-06-14",
        reviewBody:
          "Seasia delivered a highly scalable AI-driven solution that transformed our operational efficiency. Their team was proactive, responsive, and exceptionally skilled.",
        author: {
          "@type": "Person",
          name: "AnnMarie Stephens",
        },
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
          bestRating: "5",
        },
      },
      {
        "@type": "Review",
        datePublished: "2024-09-01",
        reviewBody:
          "Their enterprise software expertise is unmatched. Seasia handled complex integrations smoothly and improved our overall performance metrics significantly.",
        author: {
          "@type": "Person",
          name: "Vish Walia",
        },
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
          bestRating: "5",
        },
      },
    ],
  },
  mainEntity: {
    "@type": "Organization",
    "@id": "https://www.seasiainfotech.com/#organization",
  },
};

export default function Home() {
  return (
    <>
      {/* JSON-LD Structured Data */}
      <Script
        id="website-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />
      <main id="main-content">
        <HomeClient />
      </main>
    </>
  );
}
