import useScrollAnimation from "../components/useScrollAnimation";
import "./Works.css";

const projects = [
  { id: 1, title: "TIKTOK FREE1", bg: "#c8d48a" },
  { id: 2, title: "TIKTOK FREE1", bg: "#c8d48a" },
  { id: 3, title: "TIKTOK FREE1", bg: "#c8d48a" },
  { id: 4, title: "TIKTOK FREE1", bg: "#c8d48a" },
  { id: 5, title: "TIKTOK FREE1", bg: "#c8d48a" },
  { id: 6, title: "TIKTOK FREE1", bg: "#c8d48a" },
];
export default function Works({ navigateTo }) {
  const ref = useScrollAnimation();

  return (
    <section className="works-section" ref={ref}>
      <div className="works-container">

        <div className="fade-in">
          <h2 className="section-title">WORKS</h2>
        </div>

        <div className="works-grid">
          {projects.map((p, i) => (
            <div
              key={p.id}
              className="work-card fade-in"
              style={{ transitionDelay: `${0.1 * i}s` }}
            >
              <div className="work-card-image">
                <div className="work-card-overlay">
                  <span className="work-view-text">View Project</span>
                </div>
              </div>
              <p className="work-card-label">{p.title}</p>
            </div>
          ))}
        </div>

        {/* Arrow */}
        <div onClick={() => navigateTo("contact")} style={{ cursor: "pointer" }}>
  <span className="arrow-down">↓</span>
</div>
      </div>
    </section>
  );
}