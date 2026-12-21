import { FaPhoneAlt, MdEmail } from "@/lib/icons";

export default function UsaHealthcareFooterBar() {
  return (
    <footer className="usa-healthcare-footer-bar" aria-label="Copyright">
      <div className="usa-healthcare-footer-bar-inner">
        <p className="usa-healthcare-footer-copy">
          Copyright @ All Rights Reserved by Seasia Infotech
        </p>
        <nav className="usa-healthcare-footer-legal" aria-label="Legal">
          <a
            href="https://www.seasiainfotech.com/privacy-policy"
            className="usa-healthcare-footer-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            Privacy Policy
          </a>
          <a
            href="https://www.seasiainfotech.com/terms-conditions"
            className="usa-healthcare-footer-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            Terms &amp; Conditions
          </a>
        </nav>
        <div className="usa-healthcare-footer-contacts">
          <a href="tel:+14084305350" className="usa-healthcare-footer-link">
            <FaPhoneAlt aria-hidden="true" />
            <span>+1 408 430 5350</span>
          </a>
          <a
            href="mailto:info@seasiainfotech.com"
            className="usa-healthcare-footer-link"
          >
            <MdEmail aria-hidden="true" />
            <span>info@seasiainfotech.com</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
