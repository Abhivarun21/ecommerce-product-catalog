import React from "react";

function ProductCard({ product }) {
  return (
    <div className="card" style={{
      border: "1px solid #ccc",
      padding: "10px",
      margin: "10px",
      width: "220px",
      textAlign: "center"
    }}>
      
      <img 
        src={product.image} 
        alt={product.name} 
        style={{
          width: "100%",
          height: "150px",
          objectFit: "contain"
        }} 
      />

      <h3>{product.name}</h3>
      <p>{product.price}</p>
      <p>{product.description}</p>
      <p>{product.rating}</p>
      <p className="category"> {product.category}</p>
    </div>
  );
}

export default ProductCard;