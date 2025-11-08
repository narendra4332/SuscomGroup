import React from "react";
import "./AboutSes.css";
import prod1 from "./Image/prod1.png";
import prod2 from "./Image/prod2.png";
import prod3 from "./Image/prod3.png";
import prod4 from "./Image/prod4.png";

const AboutSes = () => {
  const whatWeDo = [
    "Cable assemblies (Power, Encoder, CNC)",
    "Industrial connectors & components",
    "Data-signal converters",
    "Custom wiring solutions",
    "Industrial automation products",
    "Power electronics support",
    "Fast & reliable global delivery",
  ];

  const customers = [
    "Indian Railways",
    "Tepsai",
    "Millennium Baby Care",
    "Prathiba",
    "Yaskawa",
    "Jindal Steel & Power",
    "NTPS",
    "Eicher",
    "Ganit Glow Happiness",
  ];

  const partners = [
    "TATA",
    "Omron",
    "Fuzee",
    "Mustivisi",
    "Yaskawa",
    "Schneider Electric",
    "Siemens",
    "ABB",
    "Molex",
    "LAPP Cables",
    "Delta Electronics",
    "Panasonic",
    "Allen-Bradley",
    "Hummel",
    "Fanuc",
    "Amphenol Fci",
    "Igus",
    "Santone",
    "Mahindra",
  ];

  const products = [
    { img: prod1, title: "MR-J3CBL03M-A1M-A2L" },
    { img: prod2, title: "FANUC A660-2151S-V001 SIGNAL CABLE" },
    { img: prod3, title: "Panasonic 3.5kW BRAKE P/C-5M" },
    { img: prod4, title: "Panasonic USB MINI CABLE-5M" },
  ];

  return (
    <section className="about-ses">
      <div className="who-we-are">
        <h2>Who Are We</h2>
        <p>
          <strong>SUSCOM ENERGY SOLUTIONS</strong> is a leading manufacturer, distributor,
          and importer for all types of connectors, cable assemblies, and data-signal
          converters. We are recognized for industrial automation, power electronics,
          and data solution excellence — offering tailor-made cable assemblies with the
          fastest delivery and assured quality worldwide.
        </p>
      </div>

      <div className="about-grid">
        <div className="info-card">
          <h3>What We Do</h3>
          <ul>{whatWeDo.map((item, i) => <li key={i}>{item}</li>)}</ul>
        </div>

        <div className="info-card">
          <h3>Our Customers</h3>
          <ul>{customers.map((item, i) => <li key={i}>{item}</li>)}</ul>
        </div>

        <div className="info-card">
          <h3>OEM Partners</h3>
          <ul>{partners.map((item, i) => <li key={i}>{item}</li>)}</ul>
        </div>
      </div>

      <div className="product-showcase">
        {products.map((item, index) => (
          <div key={index} className="product-card">
            <img src={item.img} alt={item.title} />
            <p>{item.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AboutSes;
