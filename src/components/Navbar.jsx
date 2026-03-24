import { useState } from "react";
import "./Navbar.css";

export default function Navbar({ activePage, navigateTo }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const goTo = (page) => {
    navigateTo(page);
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">

        {/* Left */}
        <div className="nav-left">
          <button
            className={`nav-link ${activePage === "home" ? "active" : ""}`}
            onClick={() => goTo("home")}
          >
            HOME
          </button>
        </div>

        {/* Center — desktop */}
        <div className="nav-center">
          <button
            className={`nav-link ${activePage === "works" ? "active" : ""}`}
            onClick={() => goTo("works")}
          >
            WORKS
          </button>
          <button className="nav-about-sub" onClick={() => goTo("about")}>
            About meey
          </button>
        </div>

        {/* Right — desktop */}
        <div className="nav-right">
          <button
            className={`nav-link ${activePage === "contact" ? "active" : ""}`}
            onClick={() => goTo("contact")}
          >
            CONTACT
          </button>
          <div className="nav-icons">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="nav-icon" aria-label="Instagram">
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
              </svg>
            </a>
            <a href="https://t.me" target="_blank" rel="noreferrer" className="nav-icon" aria-label="Telegram">
              <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.93 6.79l-1.77 8.35c-.13.59-.48.73-.97.46l-2.69-1.98-1.3 1.25c-.14.14-.27.27-.55.27l.19-2.73 4.97-4.49c.22-.19-.05-.3-.33-.11L7.68 14.77l-2.65-.83c-.58-.18-.59-.58.12-.86l10.34-3.99c.48-.18.9.11.74.7z"/>
              </svg>
            </a>
            <a href="#" className="nav-icon" aria-label="Messenger">
              <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 2.95 1.16 5.63 3.05 7.6V22l2.77-1.52A10.2 10.2 0 0012 21.96C17.523 21.96 22 17.477 22 12S17.523 2 12 2zm1.19 13.42l-2.56-2.73L5.8 15.42l5.28-5.62 2.62 2.73 4.77-2.73-5.28 5.62z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Hamburger tugmasi — faqat mobileda */}
        <button
          className={`hamburger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span />
          <span />
          <span />
        </button>

      </div>

      {/* Mobile dropdown */}
      <div className={`mobile-menu ${menuOpen ? "show" : ""}`}>
        {[
          { label: "HOME",    page: "home" },
          { label: "ABOUT",   page: "about" },
          { label: "WORKS",   page: "works" },
          { label: "CONTACT", page: "contact" },
        ].map((item) => (
          <button
            key={item.page}
            className={`mobile-link ${activePage === item.page ? "active" : ""}`}
            onClick={() => goTo(item.page)}
          >
            {item.label}
          </button>
        ))}

        <div className="mobile-icons">
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="nav-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5"/>
              <circle cx="12" cy="12" r="4"/>
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
            </svg>
          </a>
          <a href="https://t.me" target="_blank" rel="noreferrer" className="nav-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.93 6.79l-1.77 8.35c-.13.59-.48.73-.97.46l-2.69-1.98-1.3 1.25c-.14.14-.27.27-.55.27l.19-2.73 4.97-4.49c.22-.19-.05-.3-.33-.11L7.68 14.77l-2.65-.83c-.58-.18-.59-.58.12-.86l10.34-3.99c.48-.18.9.11.74.7z"/>
            </svg>
          </a>
        </div>
      </div>
    </nav>
  );
}