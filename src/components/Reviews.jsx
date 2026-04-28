import SectionTitle from "./SectionTitle";
import { siteData } from "../data/siteData";
import { FiStar } from "react-icons/fi";

export default function Reviews() {
  return (
  <section id="reviews" className="section section--alt reviewsSection">
      <div className="container">
        <div className="reviewsHeader">
          <SectionTitle
            kicker="Reviews"
            title="Customer Reviews"
            subtitle="Quality work • Neat finishing • Quick response"
          />

          <div className="pill" aria-label="Google rating">
            <FiStar /> {siteData.highlight}
          </div>
        </div>

        <div className="cards3">
          {siteData.reviews.map((r, idx) => (
            <div className="card card--hover" key={idx}>
              <div className="reviewTop">
                <div className="reviewName">{r.name}</div>
                <div className="reviewStars" aria-label="5 stars">
                  <FiStar />
                  <FiStar />
                  <FiStar />
                  <FiStar />
                  <FiStar />
                </div>
              </div>

              <p className="para">“{r.text}”</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}