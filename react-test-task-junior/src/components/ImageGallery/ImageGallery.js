import React from "react";
import "./ImageGallery.css";

function ImageGallery({ images, currentImage, onSelect }) {
  return (
    <div className="image-section">
      <img src={currentImage} alt="product" className="main-image" />
      <div className="thumbnails">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt="preview"
            className={`thumbnail ${currentImage === img ? "active" : ""}`}
            onClick={() => onSelect(img)}
          />
        ))}
      </div>
    </div>
  );
}

export default ImageGallery;
