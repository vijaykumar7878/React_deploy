import React from 'react'
import "./Hero.css"
import Image from "./assets/image.png"
const Hero = () => {
  return (
    <div className='hero'>
      <div className='data'>
      
      {/* Profile Image */}
      
      <div className='name'>
      <h1 className='sai'>
      Kaveti Sai Ram
      </h1>
      </div>
       <div className='paragraph'>
      <p className="vlsi">
        VLSI Engineer
      </p>

      <p className="para">
        Passionate VLSI Engineer skilled in RTL Design, Verilog HDL, FPGA,
        ASIC Design Flow <br /> Semiconductor Technologies.
      </p></div>
      </div>
      <div className='image'>
      <img
        src={Image}
        alt="profile"
        className="profile"
      />
      </div>
    </div>
  )
}

export default Hero
