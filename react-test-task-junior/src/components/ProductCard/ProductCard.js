import React from "react";
import { Link } from "react-router-dom";
import "./ProductCard.css";

function ProductCard({ product }) {
  const previewImage = product.colors[0]?.images[0];

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`}>
        <img src={previewImage} alt={product.name} className="product-image" />
        <p className="product-name">{product.name}</p>
      </Link>
    </div>
  );
}

export default ProductCard;
