import { FaPhoneAlt, MdEmail } from "@/lib/icons";

export default function UsaEcommerceFooterBar() {
  return (
    <footer className="usa-ecommerce-footer-bar" aria-label="Copyright">
      <div className="usa-ecommerce-footer-bar-inner">
        <p className="usa-ecommerce-footer-copy">
          Copyright @ All Rights Reserved by Seasia Infotech
        </p>
        <nav className="usa-ecommerce-footer-legal" aria-label="Legal">
          <a
            href="https://www.seasiainfotech.com/privacy-policy"
            className="usa-ecommerce-footer-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            Privacy Policy
          </a>
          <a
            href="https://www.seasiainfotech.com/terms-conditions"
            className="usa-ecommerce-footer-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            Terms &amp; Conditions
          </a>
        </nav>
        <div className="usa-ecommerce-footer-contacts">
          <a href="tel:+917973257640" className="usa-ecommerce-footer-link">
            <FaPhoneAlt aria-hidden="true" />
            <span>+91-79-732-57640</span>
          </a>
          <a
            href="mailto:info@seasiainfotech.com"
            className="usa-ecommerce-footer-link"
          >
            <MdEmail aria-hidden="true" />
            <span>info@seasiainfotech.com</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
