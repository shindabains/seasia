import Image from "next/image";
import Link from "next/link";
import "./usa-healthcare-thank-you.css";

const HEALTHCARE_HOME = "/us/healthcare-software-development";

export default function UsaHealthcareThankYouHeader() {
  return (
    <header className="usa-healthcare-thankyou-header">
      <div className="usa-healthcare-thankyou-header-inner">
        <Link href={HEALTHCARE_HOME} className="usa-healthcare-thankyou-logo">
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
