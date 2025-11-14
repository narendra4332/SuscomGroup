import React from "react";
import ProductSection from "../../components/ProductSection";
import { Products } from "../Data/Products";

const ProductSepl = () => {
  return (
    <div>
      <ProductSection
        title="Our Product Showcase"
        description="A glimpse of some of our high-performance industrial automation and connectivity products."
        products={Products}
      />
    </div>
  );
};

export default ProductSepl;
