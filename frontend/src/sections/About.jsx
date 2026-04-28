import "../Style/About.css";

export default function About() {
  return (
    <section id="about" className="section split-section">
      <div className="section-copy reveal">
        <span className="section-kicker">About Us</span>
        <h2>Beautiful event spaces, planned with care.</h2>
        <p>
          Amit Tent & Light House provides complete event decoration and tent services for
          weddings, receptions, parties, religious ceremonies, and corporate
          gatherings. Our work brings together thoughtful planning, reliable setup,
          beautiful decor, and a polished guest experience.
        </p>
        <p>
          From the first conversation to the final setup, we focus on quality
          materials, timely execution, clean finishing, and customer satisfaction.
        </p>
      </div>
      <div className="about-panel reveal">
        <div>
          <strong>10+</strong>
          <span>Years of event experience</span>
        </div>
        <div>
          <strong>500+</strong>
          <span>Celebrations decorated</span>
        </div>
        <div>
          <strong>100%</strong>
          <span>Focus on quality service</span>
        </div>
      </div>
    </section>
  );
}
