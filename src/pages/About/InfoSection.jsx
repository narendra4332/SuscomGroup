import React from "react";
import './InfoSection.css';


const InfoSection = ({ id, title, items = [], alt }) => {
  return (
    <section id={id} className={`info-section ${alt ? "alt" : ""}`}>
      <h2>{title}</h2>
      <ul className="info-list">
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </section>
  );
};

export default InfoSection;
