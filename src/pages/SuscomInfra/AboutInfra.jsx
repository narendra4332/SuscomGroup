import React from "react";
// import "./AboutInfra.css";

const AboutInfra = () => {
  const services = [
    "Industrial Infrastructure Development",
    "Factory Setup & Automation Support",
    "Electrical & Power Line Installation",
    "Solar Energy Solutions",
    "CCTV & Security System Setup",
    "Networking & Server Room Setup",
    "Warehouse Electrical Planning",
    "Maintenance & Annual Service Contracts",
  ];

  const strengths = [
    "Strong Technical Expertise",
    "Quality-First Execution",
    "Skilled On‑Site Workforce",
    "Timely Project Delivery",
    "Safety‑Focused Operations",
    "PAN‑India Service Capability",
  ];

  const process = [
    "Requirement Study",
    "Planning & Blueprinting",
    "Material Procurement",
    "On‑Site Execution",
    "Testing & Safety Checks",
    "Delivery & Maintenance Support",
  ];

  return (
    <section className="infra-about-section">
      <div className="infra-intro-box">
        <h2>Who Are We</h2>
        <p>
          <strong>Suscom Infra Solutions</strong> is a dedicated infrastructure
          service provider delivering industrial, electrical, and security setup
          solutions with precision and reliability.We support factories,
          warehouses, businesses, and institutions with cutting‑edge
          infrastructure services — ensuring safety, compliance, and long‑term
          performance.Our mission is to empower industries with seamless
          infrastructure execution backed by technology, experience, and trust.
        </p>
      </div>

      <div className="infra-grid">
        <div className="infra-card">
          <h3>Our Services</h3>
          <ul>
            {services.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="infra-card">
          <h3>Why Choose Us</h3>
          <ul>
            {strengths.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="infra-card">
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

export default AboutInfra;
