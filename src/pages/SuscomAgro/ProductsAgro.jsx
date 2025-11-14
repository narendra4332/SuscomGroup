import React from "react";
import ProductSection from "../../components/ProductSection";
import { Products2 } from "../Data/Products";

const ProductsAgro = () => {
  return (
    <div>
      <ProductSection
        title="Our Product Showcase"
        description="A glimpse of some of our high-performance industrial automation and connectivity products."
        products={Products2}
      />
    </div>
  );
};

export default ProductsAgro;
