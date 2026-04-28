import SectionTitle from "./SectionTitle";
import { siteData } from "../data/siteData";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionTitle
          kicker="About"
          title="Professional Studio Work"
          subtitle="Quality, affordable pricing, and quick response."
        />

        <div className="grid2">
          <div className="card">
            <h3>Why choose us</h3>
            <ul className="list">
              <li>Good quality output & neat finishing</li>
              <li>Quick response and friendly support</li>
              <li>Affordable packages (based on requirement)</li>
              <li>Located in Koothur, Trichy</li>
            </ul>
          </div>

          <div className="card">
            <h3>Studio Note</h3>
            {siteData.about.map((p, idx) => (
              <p key={idx} className="para">{p}</p>
            ))}
            <div className="mini">
              <div className="mini__label">Phone</div>
              <div className="mini__value">{siteData.phoneDisplay}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}