import React, { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Myfooter from "../components/Myfooter";
import { formatPrice, productImage, useStore } from "../store/StoreContext";
import { useSite } from "../store/SiteContext";
import "./Store.css";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart } = useStore();
  const { content } = useSite();
  const [quantity, setQuantity] = useState(1);

  const product = products.find((p) => p.id === Number(id));

  if (!product || product.active === false) {
    return (
      <>
        <div className="store-page">
          <div className="store-shell">
            <div className="store-empty">
              <h2>Product not found</h2>
              <p>This product is no longer available in the catalog.</p>
              <Link className="store-btn store-btn-primary" to="/shop">
                Back to shop
              </Link>
            </div>
          </div>
        </div>
        <Myfooter />
      </>
    );
  }

  const stock = Number(product.stock || 0);
  const maxQty = Math.max(1, stock);
  const related = products
    .filter((p) => p.active !== false && p.id !== product.id && p.category === product.category)
    .slice(0, 4);

  const setQty = (value) =>
    setQuantity(Math.min(maxQty, Math.max(1, Number.parseInt(value, 10) || 1)));

  return (
    <>
      <div className="store-page">
        <div className="store-shell">
          <Link className="store-back" to="/shop">
            ← Back to shop
          </Link>

          <div className="store-detail">
            <img
              className="store-detail-image"
              src={productImage(product.image)}
              alt={product.name}
            />

            <div className="store-detail-info">
              <span className="store-tag">{product.category}</span>
              <h1 className="store-heading">{product.name}</h1>
              <p className="store-price">{formatPrice(product.price)}</p>
              <p className="store-description">
                {product.description || "Fresh homemade frozen food, prepared with care."}
              </p>
              <p className={`store-stock ${stock <= 5 ? "low" : ""}`}>
                {stock > 0 ? `${stock} in stock` : "Out of stock"}
              </p>

              <div className="store-row">
                <div className="store-qty">
                  <button
                    type="button"
                    onClick={() => setQty(quantity - 1)}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <input
                    type="text"
                    aria-label="Quantity"
                    value={quantity}
                    onChange={(e) => setQty(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setQty(quantity + 1)}
                    disabled={quantity >= maxQty}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  className="store-btn store-btn-primary"
                  onClick={() => addToCart(product, quantity)}
                  disabled={stock <= 0}
                >
                  {content.addToCartButton}
                </button>
                <button
                  type="button"
                  className="store-btn store-btn-secondary"
                  onClick={() => {
                    addToCart(product, quantity);
                    navigate("/cart");
                  }}
                  disabled={stock <= 0}
                >
                  Buy now
                </button>
              </div>

              <div className="store-note">{content.productNote}</div>
            </div>
          </div>

          {related.length > 0 && (
            <section className="store-related">
              <h2 className="store-panel-title">You may also like</h2>
              <div className="store-related-grid">
                {related.map((item) => (
                  <Link className="store-related-card" to={`/product/${item.id}`} key={item.id}>
                    <img src={productImage(item.image)} alt={item.name} />
                    <span className="store-related-name">{item.name}</span>
                    <span className="store-related-price">{formatPrice(item.price)}</span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
      <Myfooter />
    </>
  );
};

export default ProductDetail;
