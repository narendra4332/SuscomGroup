import React from "react";
import "./AboutSuscomAgro.css";

import prod1 from "./Images/prod1.png";
import prod2 from "./Images/prod2.png";
import prod3 from "./Images/prod3.png";
import prod4 from "./Images/prod4.png";

const AboutSuscomAgro = () => {
  const whatWeDo = [
    "Process food with purity and care",
    "Blend tradition with modern technology",
    "Deliver nutrition straight from our heartland",
    "Maintain trust and quality in every pack",
    "Serve both families and businesses",
    "Ensure strict hygiene at every step",
  ];

  const whyChooseUs = [
    "Hygienic processing",
    "Trusted quality",
    "Experienced team",
    "Fast delivery",
    "Affordable pricing",
  ];

  const productRange = [
    "Chana Sattu",
    "Mix Sattu",
    "Sugar Free Sattu",
    "Bajra",
    "Daliya",
    "Besan",
    "Poha",
    "Moong Dal",
    "Masoor Dal",
    "Rajma",
    "Jowar",
    "Maize Atta",
    "Bajra Atta",
    "Toor Dal",
    "Chana Dal",
    "Urad Dal",
    "Kabul Chana",
    "Ajwain",
    "Sarsu",
  ];

  const products = [
    { img: prod1, title: "Sugar Free Sattu" },
    { img: prod2, title: "Premium Chana Sattu" },
    { img: prod3, title: "Daliya Rich In Taste" },
    { img: prod4, title: "Poha Healthy Breakfast" },
  ];

  return (
    <section className="about-ses">
      <div className="who-we-are">
        <h2>Who Are We</h2>
        <p>
          Suscom Agro Foods Processing Unit is dedicated to delivering
          high-quality, hygienically processed food essentials. Our unit blends
          traditional food values with modern processing techniques to ensure
          purity, nutrition, and consistency.
        </p>
      </div>

      <div className="about-grid">
        <div className="info-card">
          <h3>What We Do</h3>
          <ul>{whatWeDo.map((item, i) => <li key={i}>{item}</li>)}</ul>
        </div>

        <div className="info-card">
          <h3>Why Choose Us?</h3>
          <ul>{whyChooseUs.map((item, i) => <li key={i}>{item}</li>)}</ul>
        </div>

        <div className="info-card">
          <h3>Our Products Range</h3>
          <ul>{productRange.map((item, i) => <li key={i}>{item}</li>)}</ul>
        </div>
      </div>

      <div className="product-showcase">
        {products.map((p, index) => (
          <div className="product-card" key={index}>
            <img src={p.img} alt={p.title} />
            <p>{p.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AboutSuscomAgro;
