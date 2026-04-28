import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import "../Style/Form.css";
import "../Style/Contact.css";

export default function Contact({ contactInfo, status, onSubmit }) {
  const phoneHref = `tel:${contactInfo.phoneNumber.replaceAll(" ", "")}`;

  return (
    <section id="contact" className="section contact-section">
      <div className="section-heading reveal">
        <span className="section-kicker">Contact</span>
        <h2>Ready to plan a grand celebration?</h2>
      </div>

      <div className="contact-layout">
        <div className="contact-details reveal">
          <a href={phoneHref}>
            <Phone size={20} />
            <span>{contactInfo.phoneNumber}</span>
          </a>
          <a
            href={`https://wa.me/${contactInfo.whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={20} />
            <span>WhatsApp Amit Tent & Light House</span>
          </a>
          <a href={`mailto:${contactInfo.email}`}>
            <Mail size={20} />
            <span>{contactInfo.email}</span>
          </a>
          <div>
            <MapPin size={20} />
            <span>{contactInfo.address}</span>
          </div>
          <iframe
            title="Amit Tent & Light House map"
            loading="lazy"
            src="https://www.google.com/maps?q=Amit%20Tent%20House&output=embed"
          />
        </div>

        <form className="form-card reveal" onSubmit={onSubmit}>
          <label>
            Name
            <input name="name" type="text" placeholder="Your name" required />
          </label>
          <label>
            Phone Number
            <input name="phone" type="tel" placeholder="+91 98765 43210" required />
          </label>
          <label>
            Email
            <input name="email" type="email" placeholder="you@example.com" />
          </label>
          <label className="full">
            Message
            <textarea
              name="message"
              rows="5"
              placeholder="How can we help with your event?"
              required
            />
          </label>
          <button className="btn primary full" type="submit">
            Send Message <Mail size={18} />
          </button>
          {status && <p className="form-status">{status}</p>}
        </form>
      </div>
    </section>
  );
}
