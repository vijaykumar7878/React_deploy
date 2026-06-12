import Hero from "./Hero";
import Skills from "./Skills";
import Projects from "./Projects";
import Contact from "./Contact";
import { useState } from "react";
import "./App.css";

function App() {
const [page,setpage]=useState("hero");

  return (
  
   <>
      <div className="navbar">
        <div className="logo">VLSI engineer</div>

        <div className="nav-links">
          <button onClick={() => setpage("hero")}>Home</button>
          <button onClick={() => setpage("skills")}>Skills</button>
          <button onClick={() => setpage("project")}>Projects</button>
          <button onClick={() => setpage("contact")}>Contact</button>
        </div>
      </div>

      {/* Content below navbar */}
      <div className="content">
        {page === "hero" && <Hero />}
        {page === "skills" && <Skills />}
        {page === "project" && <Projects />}
        {page === "contact" && <Contact />}
      </div>
    </>
  );
}

export default App;