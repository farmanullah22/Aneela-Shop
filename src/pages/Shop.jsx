import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Shop.css";
import Myfooter from "../components/Myfooter";
import { formatPrice, productImage, useStore } from "../store/StoreContext";
import { useSite } from "../store/SiteContext";

const Shop = () => {
  const { activeProducts, addToCart } = useStore();
  const { content } = useSite();
  const [quantities, setQuantities] = useState({});
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", ...new Set(activeProducts.map((p) => p.category))];
  const filtered = activeProducts.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || product.category === category;
    return matchesSearch && matchesCategory;
  });

  const qtyOf = (id) => quantities[id] || 1;

  const increment = (product) => {
    setQuantities((prev) => ({
      ...prev,
      [product.id]: Math.min(qtyOf(product.id) + 1, Math.max(1, Number(product.stock) || 1)),
    }));
  };

  const decrement = (id) => {
    setQuantities((prev) => ({ ...prev, [id]: Math.max(1, qtyOf(id) - 1) }));
  };

  const add = (product) => {
    addToCart(product, qtyOf(product.id));
    setQuantities((prev) => ({ ...prev, [product.id]: 1 }));
  };

  return (
    <div>
      <section id="shop" className="shop-section">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link> / Shop
        </nav>
        <h2 className="shop-head-text">Showing all {filtered.length} results</h2>

        <div className="shop-toolbar">
          <input
            className="shop-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products…"
            aria-label="Search products"
          />
          <select
            className="shop-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Filter by category"
          >
            {categories.map((option) => (
              <option value={option} key={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="product-list">
          {filtered.map((product) => (
            <div className="product" key={product.id}>
              <Link to={`/product/${product.id}`}>
                <img src={productImage(product.image)} alt={product.name} />
              </Link>
              <h3>
                <Link to={`/product/${product.id}`}>{product.name}</Link>
              </h3>
              <p>{formatPrice(product.price)}</p>
              <div className="quantity-control">
                <button onClick={() => decrement(product.id)} aria-label={`Decrease ${product.name} quantity`}>
                  -
                </button>
                <input type="text" className="input-text" value={qtyOf(product.id)} readOnly />
                <button onClick={() => increment(product)} aria-label={`Increase ${product.name} quantity`}>
                  +
                </button>
              </div>
              <button className="add-to-cart" onClick={() => add(product)}>
                {content.addToCartButton}
              </button>
            </div>
          ))}
          {!filtered.length && (
            <p className="shop-no-results">
              No products found. Try another search or category.
            </p>
          )}
        </div>
      </section>

      <Myfooter />
    </div>
  );
};

export default Shop;
