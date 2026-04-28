import { siteData } from "../data/siteData";
import { FaWhatsapp, FaInstagram, FaTelegramPlane } from "react-icons/fa";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__left">
          <div className="footer__brand">{siteData.brand}</div>
          <div className="footer__sub">
            {siteData.addressLine1}, {siteData.addressLine2}
          </div>
        </div>

        <div className="footer__right">
          <a className="footer__link" href={`tel:${siteData.phoneE164}`}>
            {siteData.phoneDisplay}
          </a>

          <div className="footer__social" aria-label="Social links">
            {siteData.socials?.whatsapp?.href && (
              <a
                className="footer__icon"
                href={siteData.socials.whatsapp.href}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                title="WhatsApp"
              >
                <FaWhatsapp />
              </a>
            )}

            {siteData.socials?.instagram?.href && (
              <a
                className="footer__icon"
                href={siteData.socials.instagram.href}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                title="Instagram"
              >
                <FaInstagram />
              </a>
            )}

            {siteData.socials?.telegram?.href && (
              <a
                className="footer__icon"
                href={siteData.socials.telegram.href}
                target="_blank"
                rel="noreferrer"
                aria-label="Telegram"
                title="Telegram"
              >
                <FaTelegramPlane />
              </a>
            )}
          </div>

          <div className="footer__copy">
            © {year} {siteData.brand}. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}