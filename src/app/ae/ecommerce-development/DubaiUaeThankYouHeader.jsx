import Image from "next/image";
import Link from "next/link";
import "./dubai-uae-thank-you.css";

const ECOMMERCE_HOME = "/ae/ecommerce-development";

export default function DubaiUaeThankYouHeader() {
  return (
    <header className="dubai-uae-thankyou-header">
      <div className="dubai-uae-thankyou-header-inner">
        <Link href={ECOMMERCE_HOME} className="dubai-uae-thankyou-logo">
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
