import React from "react";
import "./AboutSit.css";

const AboutSit = () => {
  const whatWeDo = [
    "Website Development",
    "Mobile App Development",
    "Cloud Solutions",
    "Software Development",
    "Cybersecurity",
    "Data Analytics",
    "IT Consulting",
    "CRM & ERP Solutions",
    "UI/UX Design",
    "Automation & AI Tools",
  ];

  const techUse = [
    "React.js",
    "HTML",
    "CSS",
    "JavaScript",
    "Firebase",
    "MySQL",
    "UI/UX Design",
    "Git",
    "GitHub",
    "WordPress",
    "Python",
    "Django",
  ];

  const process = [
    "Discover",
    "Define",
    "Design",
    "Develop",
    "Deploy",
    "Deliver",
  ];

  return (
    <section className="about-sit-section">
      <div className="sit-intro-box">
        <h2>Who Are We</h2>
        <p>
          We are a passionate startup fueled by innovation, curiosity, and a
          commitment to creating smart IT solutions for the modern world.At{" "}
          <strong>Suscom Information Technology</strong>, we may be new in the
          industry, but we carry big dreams and bigger dedication. Our team is
          focused on solving real business problems through technology — with
          fresh ideas, flexible solutions, and a future-ready mindset.We believe
          in <strong>growing with our clients</strong>, learning every day, and
          building strong foundations for long-term success.
        </p>
      </div>

      <div className="sit-grid">
        <div className="sit-card">
          <h3>What We Do</h3>
          <ul>
            {whatWeDo.map((i, k) => (
              <li key={k}>{i}</li>
            ))}
          </ul>
        </div>

        <div className="sit-card">
          <h3>Technologies We Use</h3>
          <ul>
            {techUse.map((i, k) => (
              <li key={k}>{i}</li>
            ))}
          </ul>
        </div>

        <div className="sit-card">
          <h3>Our Process</h3>
          <ul>
            {process.map((i, k) => (
              <li key={k}>{i}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default AboutSit;
