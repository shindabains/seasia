import Image from "next/image";
import Link from "next/link";
import "./ae-healthcare-thank-you.css";

const HEALTHCARE_HOME = "/ae/healthcare-software-development";

export default function AeHealthcareThankYouHeader() {
  return (
    <header className="ae-healthcare-thankyou-header">
      <div className="ae-healthcare-thankyou-header-inner">
        <Link href={HEALTHCARE_HOME} className="ae-healthcare-thankyou-logo">
          <Image
            src="/logo.svg"
            alt="Seasia Infotech"
            width={152}
            height={41}
            priority
            className="h-8 w-auto brightness-0 invert sm:h-9"
          />
        </Link>
      </div>
    </header>
  );
}
