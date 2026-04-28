import { CalendarCheck, ChevronRight } from "lucide-react";
import "../Style/Home.css";

export default function Home() {
  return (
    <section id="home" className="hero">
      <div className="hero-overlay" />
      <div className="hero-content reveal">
        <span className="eyebrow">Wedding . Celebration . Event Decor</span>
        <h1>Amit Tent & Light House</h1>
        <p className="tagline">Making Your Events Grand & Memorable</p>
        <p className="hero-copy">
          Premium tent, lighting, stage, and decoration services for weddings,
          birthdays, parties, and every special gathering.
        </p>
        <div className="hero-actions">
          <a className="btn primary" href="#booking">
            Book Now <CalendarCheck size={18} />
          </a>
          <a className="btn secondary" href="#gallery">
            View Gallery <ChevronRight size={18} />
          </a>
        </div>
      </div>
      <div className="hero-badges" aria-label="Service highlights">
        <span>Wedding Decor</span>
        <span>Luxury Tents</span>
        <span>Event Lighting</span>
      </div>
    </section>
  );
}
