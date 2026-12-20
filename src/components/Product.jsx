import React from "react";
import { Link } from "react-router-dom";
import "./HomeHero.css";
import CustomerReviews from "./CustomerReviews";
import { formatPrice, productImage, useStore } from "../store/StoreContext";
import { useSite } from "../store/SiteContext";

const Product = () => {
  const { activeProducts, addToCart } = useStore();
  const { content } = useSite();
  const featured = activeProducts.slice(0, 8);

  return (
    <div>
      <section id="shop" className="shop-section">
        <h2 className="shop-head-text">{content.featuredTitle}</h2>
        <div className="product-list">
          {featured.map((product) => (
            <div className="product" key={product.id}>
              <Link to={`/product/${product.id}`}>
                <img src={productImage(product.image)} alt={product.name} />
              </Link>
              <h3 className="product-name">
                <Link to={`/product/${product.id}`}>{product.name}</Link>
              </h3>
              <p className="product-price">{formatPrice(product.price)}</p>
              <button className="add-to-cart" onClick={() => addToCart(product, 1)}>
                {content.addToCartButton}
              </button>
            </div>
          ))}
          {!featured.length && (
            <p className="product-empty">No products are currently available.</p>
          )}
        </div>
        <div className="product-view-all">
          <Link to="/shop" className="store-btn store-btn-secondary">
            {content.viewAllButton}
          </Link>
        </div>
      </section>

      <CustomerReviews />
    </div>
  );
};

export default Product;
