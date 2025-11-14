import React from "react";
import ProductSection from "../../components/ProductSection";
import { Products1 } from "../Data/Products";

const ProductsSes = () => {
  return (
    <div>
      <ProductSection
        title="Our Product Showcase"
        description="A glimpse of some of our high-performance industrial automation and connectivity products."
        products={Products1}
      />
    </div>
  );
};

export default ProductsSes;
