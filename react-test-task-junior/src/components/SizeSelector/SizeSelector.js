import React from "react";
import "./SizeSelector.css";

function SizeSelector({ sizes, availableSizes }) {
  return (
    <div className="sizes">
      <p>Размеры:</p>
      {sizes.map((size) => {
        const isAvailable = availableSizes.includes(size.id);
        return (
          <button
            key={size.id}
            className={`size-button ${isAvailable ? "" : "disabled"}`}
            disabled={!isAvailable}
          >
            {size.label}
          </button>
        );
      })}
    </div>
  );
}

export default SizeSelector;
