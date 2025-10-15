import React, { useState } from "react";

const ProductList = () => {
  const products = [
    { name: "Notebook", price: 50, category: "Stationery" },
    { name: "Pencil", price: 10, category: "Stationery" },
    { name: "Laptop Bag", price: 800, category: "Bags" },
    { name: "Smartphone", price: 15000, category: "Electronics" },
    { name: "Headphones", price: 2000, category: "Electronics" },
  ];

  const [category, setCategory] = useState("All");

  const filteredProducts =
    category === "All"
      ? products
      : products.filter((p) => p.category === category);

  return (
    <div style={{ padding: 20, fontFamily: "Arial, sans-serif" }}>
      <h2>🛍️ Product List</h2>

      <div style={{ marginBottom: 15 }}>
        {["All", "Stationery", "Bags", "Electronics"].map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            style={{
              margin: 5,
              padding: "8px 15px",
              backgroundColor: category === cat ? "#4CAF50" : "#ddd",
              color: category === cat ? "white" : "black",
              border: "none",
              borderRadius: 5,
              cursor: "pointer",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <ul>
        {filteredProducts.map((p, index) => (
          <li key={index}>
            <strong>{p.name}</strong> — ₹{p.price} ({p.category})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductList;
