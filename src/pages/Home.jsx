import { useState, useEffect } from "react";
import "./Home.css";

const FULL_TEXT = "FULL STACK\nDEVELOPER";

export default function Home({ navigateTo }) {
  const [displayText, setDisplayText] = useState("");
  const [charIndex, setCharIndex] = useState(0);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    if (charIndex < FULL_TEXT.length) {
      const timeout = setTimeout(() => {
        setDisplayText((prev) => prev + FULL_TEXT[charIndex]);
        setCharIndex((i) => i + 1);
      }, 80);
      return () => clearTimeout(timeout);
    }
  }, [charIndex]);

  useEffect(() => {
    const interval = setInterval(() => setShowCursor((c) => !c), 530);
    return () => clearInterval(interval);
  }, []);

  const renderTypedText = () => {
    const lines = displayText.split("\n");
    return lines.map((line, i) => (
      <div key={i} className="typed-line">
        {line}
        {i === lines.length - 1 && (
          <span className={`cursor ${showCursor ? "blink" : ""}`}>|</span>
        )}
      </div>
    ));
  };

  return (
    <section className="home-section">
      <div className="home-container">

        {/* Left content */}
        <div className="home-left">
          <p className="hello-text">Hello , I'm Otabek</p>
          <h1 className="title-typed">{renderTypedText()}</h1>
          <button className="resume-btn" onClick={() => window.open("#", "_blank")}>
            ReSuMe
          </button>
        </div>

        {/* Right - photo */}
        <div className="home-right">
          <div className="photo-frame">
            <img
              src="/photo_2026-03-24_09-21-56.jpg"
              alt="Otabek"
              className="photo-img"
            />
          </div>
        </div>

      </div>

      {/* Arrow down */}
      <div className="home-arrow" onClick={() => navigateTo("about")}>
        <span className="arrow-down">↓</span>
      </div>
    </section>
  );
}