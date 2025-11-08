import React from "react";
import './WorkSection.css';


const WorkSection = () => {
  const workItems = [
    "Engineering & Industrial Solutions",
    "Manufacturing & Supply",
    "Agro & Food Industry",
    "Information Technology",
    "Education & Training",
    "Real Estate & Infrastructure",
    "Security & Surveillance Systems",
    "Import–Export Operations",
    // "Textile & Garments",
    // "Social Welfare Initiatives"
  ];

  return (
    <section id="work" className="info-section">
      <h2>What We Do</h2>
      <div className="work-grid">
        {workItems.map((item, index) => (
          <div key={index}>{item}</div>
        ))}
      </div>
    </section>
  );
};

export default WorkSection;
