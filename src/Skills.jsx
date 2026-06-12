import React from "react";
import "./Hero.css";
import { div } from "framer-motion/client";
const VLSISkills = () => {
 
  return (
    <div className="skillset">
      <div className="s1">
      <h1 className="">Skills</h1>
      </div>
      <div className="fl">
        
  <h3 className="l1">Verilog HDL</h3>
  <h3 className="l1">SystemVerilog</h3>
  <h3 className="l1">RTL Design</h3>
  <h3 className="l1">ASIC Design</h3>
  </div>
  <div className="sl">
  <h3 className="l1">FPGA Design</h3>
  <h3 className="l">Static Timing Analysis (STA)</h3>
  <h3 className="l">Physical Design (PnR)</h3>
</div>
</div>
  );
};

export default VLSISkills;