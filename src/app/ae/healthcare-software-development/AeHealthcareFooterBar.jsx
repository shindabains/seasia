import { FaPhoneAlt, MdEmail } from "@/lib/icons";

export default function AeHealthcareFooterBar() {
  return (
    <footer className="ae-healthcare-footer-bar" aria-label="Copyright">
      <div className="ae-healthcare-footer-bar-inner">
        <p className="ae-healthcare-footer-copy">
          Copyright @ All Rights Reserved by Seasia Infotech
        </p>
        <nav className="ae-healthcare-footer-legal" aria-label="Legal">
          <a
            href="https://www.seasiainfotech.com/privacy-policy"
            className="ae-healthcare-footer-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            Privacy Policy
          </a>
          <a
            href="https://www.seasiainfotech.com/terms-conditions"
            className="ae-healthcare-footer-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            Terms &amp; Conditions
          </a>
        </nav>
        <div className="ae-healthcare-footer-contacts">
          <a href="tel:+917973257640" className="ae-healthcare-footer-link">
            <FaPhoneAlt aria-hidden="true" />
            <span>+91-79-732-57640</span>
          </a>
          <a
            href="mailto:info@seasiainfotech.com"
            className="ae-healthcare-footer-link"
          >
            <MdEmail aria-hidden="true" />
            <span>info@seasiainfotech.com</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
