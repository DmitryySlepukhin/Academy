import React from "react";
import "./ColorSelector.css";

function ColorSelector({ colors, selectedColor, onSelect }) {
  return (
    <div className="colors">
      <p>Цвет:</p>
      {colors.map((color) => (
        <button
          key={color.id}
          className={`color-button ${
            selectedColor.id === color.id ? "active" : ""
          }`}
          onClick={() => onSelect(color)}
        >
          {color.name}
        </button>
      ))}
    </div>
  );
}

export default ColorSelector;
