import React, { useState } from "react";
import ProductList from "./components/productList";
import "./App.css";

import iphone from "./images/iphone.jpg";
import samsung from "./images/samsung.jpg";
import laptop from "./images/laptop.jpg";
import headphones from "./images/headphones.jpg";
import smartwatch from "./images/smartwatch.jpg";

function App() {
  const [products] = useState([
    {
      id: 1,
      name: "iPhone",
      price: "₹70,000",
      image: iphone,
      description: "Apple smartphone",
      rating : 4.5,
      category : "Mobile"
    },
    {
      id: 2,
      name: "Samsung",
      price: "₹60,000",
      image: samsung,
      description: "Android phone",
      rating : 4.8,
      category : "Mobile"
    },
    {
      id: 3,
      name: "Laptop",
      price: "₹50,000",
      image: laptop,
      description: "Work and gaming laptop",
      rating : 4.7,
      category : "Electronics"
    },
    {
      id: 4,
      name: "Headphones",
      price: "₹3,000",
      image: headphones,
      description: "Noise cancelling",
      rating : 4.4,
      category : "Accessories"
    },
    {
      id: 5,
      name: "Watch",
      price: "₹5,000",
      image: smartwatch,
      description: "Smart wearable",
      rating : 4.6,
      category : "Wearable"
    }
  ]);

  return (
    <div>
      <h1>Product Catalog</h1>
      <ProductList products={products} />
    </div>
  );
}

export default App;