import Link from "next/link";
import "@/app/ae/ecommerce-development/dubai-uae-thank-you.css";

const ECOMMERCE_HOME = "/ae/ecommerce-development";

export const metadata = {
  title: "Thank You | UAE E-Commerce Development | Seasia",
  description:
    "Your e-commerce technology project request has been received. Our team will review your requirements and contact you within one business day.",
  robots: {
    index: false,
    follow: false,
  },
};

function CheckMark() {
  return (
    <div className="dubai-uae-thankyou-mark" aria-hidden="true">
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <path
          d="M8.5 18.5L15 25L27.5 11.5"
          stroke="#ffffff"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export default function AeEcommerceThankYouPage() {
  return (
    <main className="dubai-uae-thankyou">
      <div className="dubai-uae-thankyou-card">
        <CheckMark />
        <h1>
          Thanks, your <span>e-commerce</span> project request is in.
        </h1>
        <p>
          Your e-commerce technology project request has been received. Our team will
          review your requirements and contact you within one business day to confirm
          your 30-minute consultation.
        </p>
        <Link href={ECOMMERCE_HOME} className="dubai-uae-thankyou-home">
          Back to Home
        </Link>
      </div>
    </main>
  );
}
