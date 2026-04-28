import { useEffect, useState } from "react";
import { siteData } from "../data/siteData";
import { FiPhoneCall, FiMapPin, FiMenu, FiX } from "react-icons/fi";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "gallery", label: "Gallery" },
  { id: "reviews", label: "Reviews" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setOpen(false);
  };

  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
      <div className="container nav__inner">
        <button className="nav__brand" onClick={() => goTo("home")} aria-label="Go to home">
          <span className="nav__brandTitle">{siteData.brand}</span>
          <span className="nav__brandSub">{siteData.tagline}</span>
        </button>

        <nav className="nav__links">
          {links.map((l) => (
            <button key={l.id} className="nav__link" onClick={() => goTo(l.id)}>
              {l.label}
            </button>
          ))}
        </nav>

        <div className="nav__actions">
          <a className="btn btn--ghost" href={siteData.cta.secondary.href} target="_blank" rel="noreferrer">
            <FiMapPin /> Directions
          </a>
          <a className="btn btn--primary" href={siteData.cta.primary.href}>
            <FiPhoneCall /> Call
          </a>

          <button className="nav__menuBtn" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {open && (
        <div className="nav__mobile">
          <div className="container nav__mobileInner">
            {links.map((l) => (
              <button key={l.id} className="nav__mobileLink" onClick={() => goTo(l.id)}>
                {l.label}
              </button>
            ))}
            <div className="nav__mobileCtas">
              <a className="btn btn--ghost" href={siteData.cta.secondary.href} target="_blank" rel="noreferrer">
                <FiMapPin /> Directions
              </a>
              <a className="btn btn--primary" href={siteData.cta.primary.href}>
                <FiPhoneCall /> Call Now
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}