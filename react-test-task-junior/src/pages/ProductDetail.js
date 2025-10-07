import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProduct, getSizes } from "../services/api";
import BackButton from "../components/BackButton/BackButton";
import ImageGallery from "../components/ImageGallery/ImageGallery";
import ColorSelector from "../components/ColorSelector/ColorSelector";
import SizeSelector from "../components/SizeSelector/SizeSelector";
import "../styles/ProductDetail.css";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [sizes, setSizes] = useState([]);
  const [selectedColor, setSelectedColor] = useState(null);
  const [currentImage, setCurrentImage] = useState(null);

  useEffect(() => {
    getProduct(id).then((data) => {
      setProduct(data);
      setSelectedColor(data.colors[0]);
      setCurrentImage(data.colors[0].images[0]);
    });
    getSizes().then(setSizes);
  }, [id]);

  if (!product || !selectedColor) return <div className="loading">Загрузка...</div>;

  return (
    <div className="detail-container">
      <BackButton />

      <h1 className="detail-title">{product.name}</h1>

      <ImageGallery
        images={selectedColor.images}
        currentImage={currentImage}
        onSelect={setCurrentImage}
      />

      <ColorSelector
        colors={product.colors}
        selectedColor={selectedColor}
        onSelect={(color) => {
          setSelectedColor(color);
          setCurrentImage(color.images[0]);
        }}
      />

      <p className="price">Цена: {selectedColor.price} ₽</p>
      <p className="description">{selectedColor.description}</p>

      <SizeSelector sizes={sizes} availableSizes={selectedColor.sizes} />
    </div>
  );
}

export default ProductDetail;
