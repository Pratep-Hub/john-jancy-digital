import { siteData } from "../data/siteData";
import { FiPhoneCall, FiStar } from "react-icons/fi";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <div className="pill">
            <FiStar /> {siteData.highlight}
          </div>

          <h1 className="hero__title">{siteData.brand}</h1>
          <p className="hero__subtitle">
            {siteData.tagline} • {siteData.addressLine1}, {siteData.addressLine2}
          </p>

          {/* Only Call button */}
          <div className="hero__cta">
            <a className="btn btn--primary" href={siteData.cta.primary.href}>
              <FiPhoneCall /> {siteData.phoneDisplay}
            </a>
          </div>

          <div className="hero__meta">
            {siteData.businessHours.map((h) => (
              <div key={h.day} className="metaCard">
                <div className="metaCard__label">{h.day}</div>
                <div className="metaCard__value">{h.time}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="hero__art" aria-hidden="true">
          <div className="heroCard">
            <div className="heroCard__top">
              <div className="dot dot--red" />
              <div className="dot dot--yellow" />
              <div className="dot dot--green" />
            </div>
            <div className="heroCard__body">
              <div className="heroCard__big">Studio</div>
              <div className="heroCard__small">Photo • Video • Printing</div>
              <div className="heroCard__line" />
              <div className="heroCard__small">
                Neat work • Good quality • Best response
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero__bg" />
    </section>
  );
}