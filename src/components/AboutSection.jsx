import React from "react";
import "./AboutSection.css";

const AboutSection = ({ title, description, icon, cards }) => {
  return (
    <section className="about-section">
      <div className="about-container">
        
        <div className="about-box who-we-are">
          <h2>{title}</h2>
          <p>{description}</p>
          <div className="about-icon">
            <i className={icon}></i>
          </div>
        </div>

        <div className="about-grid">
          {cards.map((card, index) => (
            <div className="about-card" key={index}>
              <h3>{card.heading}</h3>
              <ul>
                {card.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default AboutSection;
