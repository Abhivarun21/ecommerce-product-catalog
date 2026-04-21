import React from "react";
import ProductCard from "./productCard";

function ProductList({ products }) {
  return (
    <div className="container" style={{ display: "flex", flexWrap: "wrap" }}>
      {products.map((item) => (
        <ProductCard key={item.id} product={item} />
      ))}
    </div>
  );
}

export default ProductList;