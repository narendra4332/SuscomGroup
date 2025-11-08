import React, { useEffect, useRef } from "react";
import industrial from "./Images/ia.png";
import factory from "./Images/factory.png";
import robot from "./Images/robot.png";
import fmcg from "./Images/fmcg.png";
import it from "./Images/it.png";
import education from "./Images/education.png";
import globe from "./Images/globe.png";
import electrical from "./Images/electrical.png";
import energy from "./Images/energy.png";
import realestate from "./Images/realstate.png";
import security from "./Images/security.png";
import robotics from "./Images/robotics.png";

import "./industries.css";

const industries = [
  { icon: industrial, title: "Industrial Automation", desc: "Driving efficiency with advanced automation solutions." },
  { icon: factory, title: "Factory Automation", desc: "Optimizing workflows with smart technologies." },
  { icon: robot, title: "Servo Cable & Wires", desc: "Reliable cabling for precise motion control." },
  { icon: fmcg, title: "FMCG Manufacturing", desc: "Supporting fast-moving consumer industries." },
  { icon: it, title: "Information Technology", desc: "Innovating digital transformation." },
  { icon: education, title: "Education", desc: "Empowering institutions with modern solutions." },
  { icon: globe, title: "Import & Export", desc: "Global connectivity for business growth." },
  { icon: electrical, title: "Electrical & Electronic System", desc: "Advanced systems for future-ready industries." },
  { icon: energy, title: "Energy System", desc: "Sustainable energy and infrastructure solutions." },
  { icon: realestate, title: "Real Estate & Infrastructure", desc: "Building resilient and smart infrastructures." },
  { icon: robotics, title: "Robotic Application", desc: "Powering automation with robotics." },
  { icon: security, title: "Security Management & Devices", desc: "Smart and safe security solutions." },
];

const Industries = () => {
  const cardsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate");
          }
        });
      },
      { threshold: 0.3 }
    );

    cardsRef.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="industries-section">
      <div className="center-heading">
        <h3>Industries We Serve</h3>
        <p className="center-para">
          At Suscom Group, we serve diverse sectors by combining innovation,
          quality, and impact with a deep sense of commitment.
        </p>
      </div>
      <div className="box-container">
        {industries.map((c, i) => {
          const slideClass = i % 2 === 0 ? "slide-left" : "slide-right";
          return (
            <div
              key={i}
              className={`box-card ${slideClass}`}
              ref={(el) => (cardsRef.current[i] = el)}
            >
              <img src={c.icon} alt={c.title} />
              <div className="box-overlay">
                <h2 className="industry-title">{c.title}</h2>
                <p className="industry-desc">{c.desc}</p>
                <a href="#" className="read-more">Read More →</a>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Industries;
