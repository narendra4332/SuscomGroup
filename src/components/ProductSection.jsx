import React from "react";
import "./ProductSection.css";

const ProductSection = ({ title, description, products }) => {
  return (
    <section className="ses-products-section">
      <div className="ses-section-header">
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>

      <div className="ses-products-grid">
        {products.map((item, index) => (
          <div key={index} className="ses-product-card">
            <img src={item.img} alt={item.title} className="ses-product-img" />
            <p className="ses-product-title">{item.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductSection;
