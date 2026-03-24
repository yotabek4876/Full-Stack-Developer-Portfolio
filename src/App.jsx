import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Works from "./pages/Works";
import Contact from "./pages/Contact";
import "./styles/global.css";

export default function App() {
  const [activePage, setActivePage] = useState("home");

  const navigateTo = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    document.title = "Otabek | Full Stack Developer";
  }, []);

  return (
    <div className="app">
      <Navbar activePage={activePage} navigateTo={navigateTo} />
      <main>
        {activePage === "home" && <Home navigateTo={navigateTo} />}
        {activePage === "about" && <About navigateTo={navigateTo} />}
        {activePage === "works" && <Works navigateTo={navigateTo} />}
        {activePage === "contact" && <Contact />}
      </main>
    </div>
  );
}
