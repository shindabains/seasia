import Image from "next/image";
import Link from "next/link";
import "./usa-ecommerce-thank-you.css";

const ECOMMERCE_HOME = "/us/ecommerce-development";

export default function UsaEcommerceThankYouHeader() {
  return (
    <header className="usa-ecommerce-thankyou-header">
      <div className="usa-ecommerce-thankyou-header-inner">
        <Link href={ECOMMERCE_HOME} className="usa-ecommerce-thankyou-logo">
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
