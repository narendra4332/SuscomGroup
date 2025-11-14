import React from "react";
import "./Certificates.css";

import cert1 from "./Images/cert1.jpg";
import cert2 from "./Images/cert2.jpg";
import cert3 from "./Images/cert3.jpg";

const Certificates = () => {
  const certificates = [
    { img: cert1, title: "Certificate 1" },
    { img: cert2, title: "Certificate 2" },
    { img: cert3, title: "Certificate 3" },
  ];

  return (
    <section className="certificates-section">
      <div className="section-header">
        <h2>Our Certifications</h2>
        <p>
          We take pride in our internationally recognized certifications that
          validate our quality standards and reliability across industries.
        </p>
      </div>

      <div className="certificates-grid">
        {certificates.map((item, index) => (
          <div key={index} className="cert-card">
            <img src={item.img} alt={item.title} />
            <p>{item.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certificates;
