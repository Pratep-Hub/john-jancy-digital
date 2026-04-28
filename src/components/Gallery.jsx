import { useEffect, useState } from "react";
import SectionTitle from "./SectionTitle";
import { siteData } from "../data/siteData";
import { FiX } from "react-icons/fi";

export default function Gallery() {
  const categories = siteData.galleryCategories || [];

  const [openCat, setOpenCat] = useState(null);
  const [activeSrc, setActiveSrc] = useState("");

  const openModal = (cat) => {
    setOpenCat(cat);
    setActiveSrc(cat.items?.[0] || cat.cover);
  };

  const closeModal = () => {
    setOpenCat(null);
    setActiveSrc("");
  };

  // ESC key close
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeModal();
    };
    if (openCat) window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openCat]);

  return (
    <section id="gallery" className="section">
      <div className="container">
        <SectionTitle kicker="Gallery" title="Our Works" subtitle={null} />

        {/* 3 cards */}
        <div className="galleryCats">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className="gCard"
              onClick={() => openModal(cat)}
              aria-label={`${cat.title} gallery`}
              title={`Open ${cat.title}`}
            >
              <img src={cat.cover} alt={cat.title} loading="lazy" />
              <div className="gCard__overlay">
                <div className="gCard__title">{cat.title}</div>
                <div className="gCard__hint">Click to view</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Modal */}
      {openCat && (
        <div className="gModal" onMouseDown={closeModal} role="dialog" aria-modal="true">
          <div className="gModal__panel" onMouseDown={(e) => e.stopPropagation()}>
            <div className="gModal__top">
              <div className="gModal__title">{openCat.title}</div>
              <button className="gModal__close" onClick={closeModal} aria-label="Close">
                <FiX />
              </button>
            </div>

            <div className="gModal__preview">
              <img src={activeSrc} alt={openCat.title} />
            </div>

            <div className="gModal__grid">
              {openCat.items?.map((src, idx) => (
                <button
                  type="button"
                  key={idx}
                  className={`gThumb ${src === activeSrc ? "gThumb--active" : ""}`}
                  onClick={() => setActiveSrc(src)}
                  aria-label={`View image ${idx + 1}`}
                >
                  <img src={src} alt={`${openCat.title} ${idx + 1}`} loading="lazy" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}