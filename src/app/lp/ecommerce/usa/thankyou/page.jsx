import Link from "next/link";
import "@/app/us/ecommerce-development/usa-ecommerce-thank-you.css";

const ECOMMERCE_HOME = "/us/ecommerce-development";

export const metadata = {
  title: "Thank You | USA E-Commerce Development | Seasia",
  description:
    "Your e-commerce technology project request has been received. Our team will review your requirements and contact you within one business day.",
  robots: {
    index: false,
    follow: false,
  },
};

function CheckMark() {
  return (
    <div className="usa-ecommerce-thankyou-mark" aria-hidden="true">
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <path
          d="M9 18.5L15.2 24.5L27 12.5"
          stroke="#3b6fe8"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export default function UsEcommerceThankYouPage() {
  return (
    <main className="usa-ecommerce-thankyou">
      <div className="usa-ecommerce-thankyou-card">
        <CheckMark />
        <h1>
          Thanks, your <span>e-commerce</span> project request is in.
        </h1>
        <p>
          Your e-commerce technology project request has been received. Our team will
          review your requirements and contact you within one business day to confirm
          your 30-minute consultation.
        </p>
        <Link href={ECOMMERCE_HOME} className="usa-ecommerce-thankyou-home">
          Back to Home
        </Link>
      </div>
    </main>
  );
}
