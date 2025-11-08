import React from "react";
import './HeroSection.css';


const HeroSection = ({ scrollToSection }) => {
  return (
    <section className="about-hero">
      <div className="about-overlay"></div>
      <div className="about-content">
        <p className="about-subtitle">Our Expertise</p>
        <hr className="about-line" />
        <h1 className="about-title">About Us</h1>
        <div className="about-links">
          <button onClick={() => scrollToSection("who")} className="link-btn">Who We Are</button>
          <button onClick={() => scrollToSection("vision")} className="link-btn">Our Vision</button>
          <button onClick={() => scrollToSection("work")} className="link-btn">What We Do</button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
