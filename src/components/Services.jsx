import SectionTitle from "./SectionTitle";
import { siteData } from "../data/siteData";

export default function Services() {
  return (
    <section id="services" className="section section--alt">
      <div className="container">
        <SectionTitle
          kicker="Services"
          title="What we do"
          subtitle="Choose the service you need — contact us for pricing."
        />

        <div className="cards3">
          {siteData.services.map((s) => (
            <div key={s.title} className="card card--hover">
              <h3>{s.title}</h3>
              <p className="para">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}