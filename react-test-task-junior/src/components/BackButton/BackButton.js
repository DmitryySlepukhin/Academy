import React from "react";
import { Link } from "react-router-dom";
import "./BackButton.css";

function BackButton() {
  return (
    <div className="back-button">
      <Link to="/">← Назад в каталог</Link>
    </div>
  );
}

export default BackButton;
