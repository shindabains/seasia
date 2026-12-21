import { FaPhoneAlt, MdEmail } from "@/lib/icons";

export default function DubaiUaeFooterBar() {
  return (
    <footer className="dubai-uae-footer-bar" aria-label="Copyright">
      <div className="dubai-uae-footer-bar-inner">
        <p className="dubai-uae-footer-copy">
          Copyright @ All Rights Reserved by Seasia Infotech
        </p>
        <nav className="dubai-uae-footer-legal" aria-label="Legal">
          <a
            href="https://www.seasiainfotech.com/privacy-policy"
            className="dubai-uae-footer-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            Privacy Policy
          </a>
          <a
            href="https://www.seasiainfotech.com/terms-conditions"
            className="dubai-uae-footer-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            Terms &amp; Conditions
          </a>
        </nav>
        <div className="dubai-uae-footer-contacts">
          <a href="tel:+917973257640" className="dubai-uae-footer-link">
            <FaPhoneAlt aria-hidden="true" />
            <span>+91-79-732-57640</span>
          </a>
          <a
            href="mailto:info@seasiainfotech.com"
            className="dubai-uae-footer-link"
          >
            <MdEmail aria-hidden="true" />
            <span>info@seasiainfotech.com</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
