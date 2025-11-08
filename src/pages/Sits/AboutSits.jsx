import React from "react";
import "./AboutSits.css";

const AboutSits = () => {
  const services = [
    "Software Development",
    "Website Development",
    "Mobile App Development",
    "IT Support & Maintenance",
  ];

  const technologies = ["React", "Node.js", "Python", "MySQL"];

  const workflow = ["Plan", "Design", "Develop", "Deliver"];

  return (
    <section className="sits-about">
      <div className="title-box">
        <h2>Sidesh Info-Tech System (SITS)</h2>
        <p>We provide simple, reliable and smart IT solutions.</p>
      </div>

      <div className="sits-grid">

        <div className="info-card">
          <h3>Services</h3>
          <ul>{services.map((item, i) => <li key={i}>{item}</li>)}</ul>
        </div>

        <div className="info-card">
          <h3>Technologies</h3>
          <ul>{technologies.map((item, i) => <li key={i}>{item}</li>)}</ul>
        </div>

        <div className="info-card">
          <h3>Workflow</h3>
          <ul>{workflow.map((item, i) => <li key={i}>{item}</li>)}</ul>
        </div>

      </div>
    </section>
  );
};

export default AboutSits;
