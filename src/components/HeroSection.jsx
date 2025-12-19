import React from "react";
import "./HeroSection.css";
import DefaultImage from "./Images/33.png"; // default background image

const HeroSection = ({ title, link }) => {
  return (
    <section
      className="hero-sepl"
      // style={{ backgroundImage: `url(${DefaultImage})` }}
    >
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h3 className="hero-subtitle">Welcome To</h3>
        <div className="hero-line"></div>
        <h1 className="hero-title">{title}</h1>
        <div className="hero-buttons">
          <a
            className="btn-hero"
            href={link}
            target="_blank"
            rel="noopener noreferrer"
          >
            {link ?"Visit Our Website →":"Coming Soon"}
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

