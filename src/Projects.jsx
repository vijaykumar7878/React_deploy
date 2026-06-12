import { useState } from "react";
import "./Project.css";
function Projects() {
  const [hovered, setHovered] = useState(null);

  return (
    <div className="project-container">
      <div className="title">
      <h1 >Projects</h1>
      </div>
      <div className="buttonset">
      <button
        onMouseEnter={() => setHovered("alu")}
        onMouseLeave={() => setHovered(null)}
        className="button"
      >
        ALU Design
      </button>

      <button
        onMouseEnter={() => setHovered("fifo")}
        onMouseLeave={() => setHovered(null)}
        className="button"
      >
        FIFO Memory
      </button>

      <button
        onMouseEnter={() => setHovered("traffic")}
        onMouseLeave={() => setHovered(null)}
        className="button"
      >
        Traffic Controller
      </button>
</div>
      {/* Show information only on hover */}
      {hovered === "alu" && (
        <div className="info-box">
          Designed and implemented an 8-bit Arithmetic Logic Unit using Verilog HDL<br></br> to perform arithmetic and logical operations efficiently.
        </div>
      )}

      {hovered === "fifo" && (
        <div className="info-box">
          Designed and implemented a synchronous FIFO memory using Verilog HDL<br></br> for efficient data buffering and reliable read-write operations.
        </div>
      )}

      {hovered === "traffic" && (
        <div className="info-box">
          Designed and implemented an FSM-based traffic light controller using Verilog HDL<br></br> to manage signal transitions and timing.
        </div>
      )}
    </div>
  );
}

export default Projects;