import { services } from "../data/siteData.js";
import "../Style/Services.css";

export default function Services() {
  return (
    <section id="services" className="section service-section">
      <div className="section-heading reveal">
        <span className="section-kicker">Our Services</span>
        <h2>Everything your event needs, beautifully arranged.</h2>
      </div>

      <div className="service-grid">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <article className="service-card reveal" key={service.title}>
              <img src={service.image} alt={service.title} loading="lazy" />
              <div className="service-body">
                <span className="service-icon">
                  <Icon size={22} />
                </span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
