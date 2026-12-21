import Link from "next/link";
import "@/app/us/healthcare-software-development/usa-healthcare-thank-you.css";

const HEALTHCARE_HOME = "/us/healthcare-software-development";

export const metadata = {
  title: "Thank You | Healthcare Software Development | Seasia",
  description:
    "Your healthcare technology project request has been received. Our team will review your requirements and contact you within one business day.",
  robots: {
    index: false,
    follow: false,
  },
};

function CheckMark() {
  return (
    <div className="usa-healthcare-thankyou-mark" aria-hidden="true">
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

export default function UsHealthcareThankYouPage() {
  return (
    <main className="usa-healthcare-thankyou">
      <div className="usa-healthcare-thankyou-card">
        <CheckMark />
        <h1>
          Thanks, your <span>healthcare</span> project request is in.
        </h1>
        <p>
          Your healthcare technology project request has been received. Our team will
          review your requirements and contact you within one business day to confirm
          your 30-minute consultation.
        </p>
        <Link href={HEALTHCARE_HOME} className="usa-healthcare-thankyou-home">
          Back to Home
        </Link>
      </div>
    </main>
  );
}
