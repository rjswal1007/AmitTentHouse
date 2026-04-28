import { CheckCircle2, MessageCircle } from "lucide-react";
import "../Style/Form.css";
import "../Style/Booking.css";

export default function Booking({ contactInfo, status, onSubmit }) {
  const whatsappText = encodeURIComponent(
    "Hello Amit Tent & Light House, I want to book decoration services for my event."
  );

  return (
    <section id="booking" className="section booking-section">
      <div className="booking-copy reveal">
        <span className="section-kicker">Online Booking</span>
        <h2>Tell us about your event.</h2>
        <p>
          Share your event date, location, and decor requirements. We will confirm
          availability and guide you with suitable setup options.
        </p>
        <a
          className="whatsapp-link"
          href={`https://wa.me/${contactInfo.whatsappNumber}?text=${whatsappText}`}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={20} />
          Contact via WhatsApp
        </a>
      </div>

      <form className="form-card reveal" onSubmit={onSubmit}>
        <label>
          Name
          <input name="name" type="text" placeholder="Your full name" required />
        </label>
        <label>
          Phone Number
          <input name="phone" type="tel" placeholder="+91 98765 43210" required />
        </label>
        <label>
          Event Type
          <select name="eventType" required defaultValue="">
            <option value="" disabled>
              Select event
            </option>
            <option>Wedding</option>
            <option>Reception</option>
            <option>Birthday Party</option>
            <option>Corporate Event</option>
            <option>Other Celebration</option>
          </select>
        </label>
        <label>
          Event Date
          <input name="eventDate" type="date" required />
        </label>
        <label>
          Location
          <input name="location" type="text" placeholder="Event city / venue" required />
        </label>
        <label className="full">
          Requirements / Message
          <textarea
            name="message"
            rows="5"
            placeholder="Tell us about tent, stage, lighting, catering setup, guest count..."
            required
          />
        </label>
        <button className="btn primary full" type="submit">
          Submit Booking Request <CheckCircle2 size={18} />
        </button>
        {status && <p className="form-status">{status}</p>}
      </form>
    </section>
  );
}
