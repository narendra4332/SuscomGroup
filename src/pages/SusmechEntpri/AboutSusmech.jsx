import React from "react";
// import "./AboutSusmech.css";

const AboutSusmech = () => {
  const services = [
    "Precision CNC Machining",
    "Custom Mechanical Fabrication",
    "Industrial Machinery Parts Manufacturing",
    "Automotive Components Production",
    "Metal Cutting & Shaping Solutions",
    "Custom Tooling & Fixture Design",
    "High‑Accuracy Component Assembly",
    "Mechanical Maintenance & Support",
  ];

  const strengths = [
    "High‑Precision Manufacturing",
    "Advanced CNC & Mechanical Setup",
    "Skilled Technical Workforce",
    "Durable & Reliable Product Output",
    "Strict Quality Control Standards",
    "On‑Time Delivery Commitment",
  ];

  const process = [
    "Requirement Study",
    "CAD Designing",
    "Material Selection",
    "Machining & Fabrication",
    "Quality Checking",
    "Delivery & Support",
  ];

  return (
    <section className="susmech-about-section">
      <div className="susmech-intro-box">
        <h2>Who Are We</h2>
        <p>
          <strong>Susmech Enterprises</strong> is a trusted provider of
          precision engineering, CNC machining, and mechanical component
          manufacturing. We deliver high‑quality industrial parts designed for
          reliability, performance, and long‑term durability — supporting
          various sectors like automotive, engineering, manufacturing, and
          industrial machinery. Our goal is to provide accurate, custom‑made
          mechanical solutions that help industries operate smoothly and
          efficiently.
        </p>
      </div>

      <div className="susmech-grid">
        <div className="susmech-card">
          <h3>Our Services</h3>
          <ul>
            {services.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="susmech-card">
          <h3>Why Choose Us</h3>
          <ul>
            {strengths.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="susmech-card">
          <h3>Our Process</h3>
          <ul>
            {process.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default AboutSusmech;
