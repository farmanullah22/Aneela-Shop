import React from "react";
import { PRODUCT_IMAGES } from "../data/catalog";
import { productImage } from "../store/StoreContext";
import "./ImagePicker.css";

export default function ImagePicker({ value, onChange }) {
  const options = PRODUCT_IMAGES;
  const isCustom = Boolean(value) && !options.some((option) => option.value === value);

  return (
    <div className="image-picker">
      <div className="image-picker-grid">
        {options.map((option) => (
          <button
            type="button"
            key={option.value}
            className={`image-picker-option ${value === option.value ? "selected" : ""}`}
            onClick={() => onChange(option.value)}
            title={option.label}
            aria-label={option.label}
          >
            <img src={productImage(option.value)} alt={option.label} />
          </button>
        ))}
      </div>
      {isCustom && (
        <img className="image-picker-preview" src={productImage(value)} alt="Selected product" />
      )}
      <p className="image-picker-hint">Choose a product photo from the store gallery.</p>
    </div>
  );
}
