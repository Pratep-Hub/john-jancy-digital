import { useMemo, useState } from "react";
import SectionTitle from "./SectionTitle";
import { siteData } from "../data/siteData";
import { FiClock, FiMail, FiMapPin, FiPhoneCall, FiSend } from "react-icons/fi";

function isValidEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
}

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const canSubmit = useMemo(() => {
    return name.trim().length >= 2 && isValidEmail(email) && message.trim().length >= 5;
  }, [name, email, message]);

  const onSubmit = (e) => {
    e.preventDefault();

    if (!siteData.ownerEmail) {
      setStatus("Owner email set pannala. siteData.js la ownerEmail add pannunga.");
      return;
    }

    if (!canSubmit) {
      setStatus("Please fill Name, valid Email, and Message (min 5 letters).");
      return;
    }

    const subject = encodeURIComponent(`New Enquiry - ${siteData.brand}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n\n---\nSent from ${siteData.brand} website`
    );

    const mailtoUrl = `mailto:${siteData.ownerEmail}?subject=${subject}&body=${body}`;

    setStatus("Opening your email app...");
    window.location.assign(mailtoUrl);
  };

  return (
    <section id="contact" className="section section--alt">
      <div className="container">
        <SectionTitle
          kicker="Contact"
          title="Get in touch"
          subtitle="Send a message or visit the studio."
        />

        <div className="grid2 contactGrid">
          {/* LEFT */}
          <div className="card">
            <h3>Location</h3>

            <div className="contactRow">
              <FiMapPin />
              <div>
                <div className="contactLabel">Address</div>
                <div className="contactValue">
                  {siteData.addressLine1}, {siteData.addressLine2}
                </div>
              </div>
            </div>

            <div className="contactRow">
              <FiPhoneCall />
              <div>
                <div className="contactLabel">Phone</div>
                <a className="contactValue link" href={siteData.cta.primary.href}>
                  {siteData.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="contactRow">
              <FiClock />
              <div>
                <div className="contactLabel">Hours</div>
                {siteData.businessHours.map((h) => (
                  <div key={h.day} className="contactValue">
                    {h.day}: {h.time}
                  </div>
                ))}
              </div>
            </div>

            <div className="contactRow">
              <FiMail />
              <div>
                <div className="contactLabel">Email</div>
                <div className="contactValue">{siteData.ownerEmail || "Not set"}</div>
              </div>
            </div>

            <div className="contactCtas">
              <a className="btn btn--primary" href={siteData.cta.primary.href}>
                <FiPhoneCall /> Call
              </a>
              <a className="btn btn--ghost" href={siteData.cta.secondary.href} target="_blank" rel="noreferrer">
                <FiMapPin /> Directions
              </a>
            </div>

            <div className="contactMap">
              <iframe
                title="Studio Map"
                src={siteData.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>

          {/* RIGHT */}
          <div className="card">
            <h3>Send Message</h3>

            <form className="contactForm" onSubmit={onSubmit}>
              <div className="field">
                <label>Your Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="field">
                <label>Your Email</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="field">
                <label>Message</label>
                <textarea
                  placeholder="Tell us what you need (service, date, etc.)"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={6}
                />
              </div>

              <div className="formActions">
                <button className="btn btn--primary" type="submit" disabled={!canSubmit}>
                  <FiSend /> Submit
                </button>
              </div>

              {status && <div className="formStatus">{status}</div>}

              {/* backup link (if submit blocked by mail handler) */}
              <a
                className="formAltLink"
                href={`mailto:${siteData.ownerEmail || ""}`}
              >
                If mail not opening, click here
              </a>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}