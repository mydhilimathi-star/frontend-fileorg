import React from "react";

function Products() {
  const products = [
    {
      id: 101,
      name: "Laptop",
      description: "High-performance laptop for work and gaming",
    },
    {
      id: 102,
      name: "Mobile",
      description: "Latest Android smartphone with advanced features",
    },
    {
      id: 103,
      name: "Headphones",
      description: "Wireless noise-cancelling headphones",
    },
    {
      id: 104,
      name: "Smart Watch",
      description: "Track fitness and daily activities",
    },
    {
        id: 105,
        name: "Tablet",
        description: "Portable tablet for work and entertainment",
    },
    {
        id: 106,
        name: "Camera",
        description: "High-resolution digital camera for photography enthusiasts",
    }
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h2>Products</h2>

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              width: "250px",
              border: "1px solid #ccc",
              borderRadius: "10px",
              padding: "15px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
            }}
          >
            <h3>{product.name}</h3>
            <p><strong>ID:</strong> {product.id}</p>
            <p>{product.description}</p>
            <button>View Product</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;


