import { useEffect, useRef } from "react";
import useScrollAnimation from "../components/useScrollAnimation";
import "./About.css";

export default function About({ navigateTo }) {
  const ref = useScrollAnimation();

  return (
    <section className="about-section" ref={ref}>
      <div className="about-container">

        {/* About title */}
        <div className="fade-in">
          <h2 className="section-title">ABOUT</h2>
        </div>

        {/* About text */}
        <p className="about-text fade-in" style={{ transitionDelay: "0.15s" }}>
          Hi, I'm a student in Computer Science i have 3 years of experience in
          fron end development and rigth now im full stack developer
        </p>

        {/* Skills */}
        <div className="fade-in" style={{ transitionDelay: "0.3s" }}>
          <h2 className="section-title skills-title">SKILLS</h2>
        </div>

        <div className="skills-container fade-in" style={{ transitionDelay: "0.45s" }}>
          {/* Frontend */}
          <div className="skills-col fade-in-left" style={{ transitionDelay: "0.5s" }}>
            <p className="skill-category">Front end</p>
            <p className="skill-item">: React</p>
            <p className="skill-item">: Javascript</p>
            <p className="skill-item">: Html/css</p>
          </div>

          {/* Backend */}
          <div className="skills-col skills-right fade-in-right" style={{ transitionDelay: "0.5s" }}>
            <p className="skill-category">Backend</p>
            <p className="skill-item">Python:</p>
            <p className="skill-item">FastAPI:</p>
            <p className="skill-item">Sql mongodb:</p>
          </div>
        </div>

        {/* Arrow down */}
        <div onClick={() => navigateTo("contact")} style={{ cursor: "pointer" }}>
  <span className="arrow-down">↓</span>
</div>
      </div>
    </section>
  );
}