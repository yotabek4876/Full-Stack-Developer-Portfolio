import { useState } from "react";
import useScrollAnimation from "../components/useScrollAnimation";
import "./Contact.css";

export default function Contact() {
  const ref = useScrollAnimation();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section className="contact-section" ref={ref}>
      <div className="contact-container">

        {/* Left */}
        <div className="contact-left fade-in-left">
          <h2 className="section-title">CONTACTS</h2>
          <p className="contact-subtitle">Work with mee</p>

          <div className="contact-socials">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="social-icon"
              aria-label="Instagram"
            >
              <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/>
              </svg>
            </a>
            <a
              href="https://t.me"
              target="_blank"
              rel="noreferrer"
              className="social-icon"
              aria-label="Telegram"
            >
              <svg width="46" height="46" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.93 6.79l-1.77 8.35c-.13.59-.48.73-.97.46l-2.69-1.98-1.3 1.25c-.14.14-.27.27-.55.27l.19-2.73 4.97-4.49c.22-.19-.05-.3-.33-.11L7.68 14.77l-2.65-.83c-.58-.18-.59-.58.12-.86l10.34-3.99c.48-.18.9.11.74.7z"/>
              </svg>
            </a>
          </div>

          <p className="contact-email">YOTABEK933@GMAIL.COM</p>
        </div>

        {/* Right - form */}
        <div className="contact-right fade-in-right" style={{ transitionDelay: "0.2s" }}>
          <div className="contact-form-box">
            <h3 className="form-title">Contact us</h3>
            <form onSubmit={handleSubmit} className="contact-form">
              <input
                type="text"
                name="name"
                placeholder="Your name"
                value={form.name}
                onChange={handleChange}
                className="form-input"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your email"
                value={form.email}
                onChange={handleChange}
                className="form-input"
                required
              />
              <textarea
                name="message"
                placeholder="Your message"
                value={form.message}
                onChange={handleChange}
                className="form-input form-textarea"
                rows={3}
                required
              />
              <button type="submit" className="form-submit">
                {sent ? "SENT ✓" : "TIKTOK FREE1"}
              </button>
            </form>
          </div>
        </div>

      </div>
    </section>
  );
}