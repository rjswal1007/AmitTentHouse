import { Facebook, Instagram, MessageCircle } from "lucide-react";
import "../Style/Footer.css";

export default function Footer({ navLinks, contactInfo }) {
  return (
    <footer className="site-footer">
      <div>
        <strong>Amit Tent & Light House</strong>
        <p>Wedding decoration, event tents, stages, lighting, and celebration setups.</p>
      </div>
      <div className="footer-links">
        {navLinks.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </div>
      <div className="social-links" aria-label="Social links">
        <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
          <Instagram size={20} />
        </a>
        <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
          <Facebook size={20} />
        </a>
        <a href={`https://wa.me/${contactInfo.whatsappNumber}`} target="_blank" rel="noreferrer">
          <MessageCircle size={20} />
        </a>
      </div>
    </footer>
  );
}
