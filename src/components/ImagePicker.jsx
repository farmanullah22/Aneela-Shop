import React, { useState } from "react";
import { PRODUCT_IMAGES } from "../data/catalog";
import { productImage } from "../store/StoreContext";
import "./ImagePicker.css";

function resizeImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read the image."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Unsupported image file."));
      img.onload = () => {
        const maxSize = 1200;
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export default function ImagePicker({ value, onChange }) {
  const [uploadError, setUploadError] = useState("");
  const [busy, setBusy] = useState(false);
  const options = PRODUCT_IMAGES;
  const isCustom = Boolean(value) && !options.some((option) => option.value === value);
  const uploadSelected = isCustom && String(value).startsWith("data:image/");

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setUploadError("");
    if (!file.type.startsWith("image/")) {
      setUploadError("Please choose an image file.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setUploadError("Image is too large. Choose a file under 10 MB.");
      return;
    }

    try {
      setBusy(true);
      const dataUrl = await resizeImage(file);
      onChange(dataUrl);
    } catch (error) {
      setUploadError(error.message || "Could not upload the image.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="image-picker">
      <div className="image-picker-grid">
        {options.map((option) => (
          <button
            type="button"
            key={option.value}
            className={`image-picker-option ${value === option.value ? "selected" : ""}`}
            onClick={() => {
              setUploadError("");
              onChange(option.value);
            }}
            title={option.label}
            aria-label={option.label}
          >
            <img src={productImage(option.value)} alt={option.label} />
          </button>
        ))}
      </div>

      <div className="image-picker-upload">
        <label className="image-upload-btn">
          <input type="file" accept="image/*" onChange={handleFile} disabled={busy} />
          {busy ? "Processing image…" : "Upload from computer"}
        </label>
        {uploadSelected && (
          <img className="image-picker-preview" src={value} alt="Selected upload" />
        )}
      </div>

      {uploadError && <p className="image-picker-error" role="alert">{uploadError}</p>}
      <p className="image-picker-hint">
        Choose a gallery photo or upload your own (stored in this browser).
      </p>
    </div>
  );
}
