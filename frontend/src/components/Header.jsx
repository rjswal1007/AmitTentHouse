import { useState } from "react";
import { Menu, Phone, Sparkles, X } from "lucide-react";
import "../Style/Header.css";

export default function Header({ navLinks, contactInfo }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const phoneHref = `tel:${contactInfo.phoneNumber.replaceAll(" ", "")}`;

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Amit Tent & Light House home">
        <span className="brand-mark">
          <Sparkles size={20} />
        </span>
        <span>
          <strong>Amit Tent & Light House</strong>
          <small>Decor & Tent Services</small>
        </span>
      </a>

      <nav className={`main-nav ${menuOpen ? "open" : ""}`} aria-label="Main navigation">
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
            {link.label}
          </a>
        ))}
      </nav>

      <a className="header-call" href={phoneHref}>
        <Phone size={17} />
        <span>{contactInfo.phoneNumber}</span>
      </a>

      <button
        className="menu-toggle"
        type="button"
        aria-label="Toggle navigation"
        onClick={() => setMenuOpen((value) => !value)}
      >
        {menuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>
    </header>
  );
}
