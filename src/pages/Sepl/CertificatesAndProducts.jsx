import React from "react";
import "./CertificatesAndProducts.css";

// Import your image files
import cert1 from "./Images/cert1.jpg";
import cert2 from "./Images/cert2.jpg";
import cert3 from "./Images/cert3.jpg";
import prod1 from "./Images/prod1.jpg";
import prod2 from "./Images/prod2.jpg";
import prod3 from "./Images/prod3.jpg";
import prod4 from "./Images/prod4.jpg";

const CertificatesAndProducts = () => {
  const certificates = [
    { img: cert1, title: "Certificate 1" },
    { img: cert2, title: "Certificate 2" },
    { img: cert3, title: "Certificate 3" },
  ];

  const products = [
    { img: prod1, title: "A6CON1 terminal block" },
    { img: prod2, title: "Delta power cable (1-2kw)" },
    { img: prod3, title: "Delta-ASDA-A2-Series-AC-Servo-Motor" },
    { img: prod4, title: "hummel M23-power connectors" },
  ];

  return (
    <section className="certificates-products">
      <div className="section-header">
        <h2>Our Certifications</h2>
        <p>
          We take pride in our internationally recognized certifications that validate our
          quality standards and reliability across industries.
        </p>
      </div>

      {/* Certificates Section */}
      <div className="certificates-grid">
        {certificates.map((item, index) => (
          <div key={index} className="cert-card">
            <img src={item.img} alt={item.title} />
            <p>{item.title}</p>
          </div>
        ))}
      </div>

      {/* Product Section */}
      <div className="section-header product-header">
        <h2>Our Product Showcase</h2>
        <p>
          A glimpse of some of our high-performance industrial automation and connectivity products.
        </p>
      </div>

      <div className="products-grid">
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

export default CertificatesAndProducts;
