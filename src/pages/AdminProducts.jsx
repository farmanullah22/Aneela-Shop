import React, { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import Myfooter from "../components/Myfooter";
import { PRODUCT_IMAGES } from "../data/catalog";
import { formatPrice, productImage, useStore } from "../store/StoreContext";
import "./Admin.css";

const emptyForm = {
  name: "",
  price: "",
  category: "Snacks",
  image: PRODUCT_IMAGES[0].value,
  customImage: "",
  description: "",
  stock: "",
  active: true,
};

const AdminProducts = () => {
  const loggedIn = localStorage.getItem("aneela_admin") === "1";
  const { products, addProduct, updateProduct, deleteProduct, resetProducts } = useStore();
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  if (!loggedIn) return <Navigate to="/login" replace />;

  const filtered = products.filter((product) =>
    `${product.name} ${product.category}`.toLowerCase().includes(search.toLowerCase())
  );

  const update = (field) => (e) => {
    const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const startAdd = () => {
    setForm(emptyForm);
    setEditingId(null);
    setError("");
    setShowForm(true);
  };

  const startEdit = (product) => {
    setForm({
      name: product.name,
      price: String(product.price),
      category: product.category,
      image: PRODUCT_IMAGES.some((option) => option.value === product.image)
        ? product.image
        : PRODUCT_IMAGES[0].value,
      customImage: PRODUCT_IMAGES.some((option) => option.value === product.image)
        ? ""
        : product.image,
      description: product.description || "",
      stock: String(product.stock ?? 0),
      active: product.active !== false,
    });
    setEditingId(product.id);
    setError("");
    setShowForm(true);
  };

  const submit = (e) => {
    e.preventDefault();
    setError("");

    if (!form.name.trim()) {
      setError("Product name is required.");
      return;
    }
    if (!(Number(form.price) > 0)) {
      setError("Enter a valid price greater than zero.");
      return;
    }

    const data = {
      name: form.name,
      price: Number(form.price),
      category: form.category.trim() || "General",
      image: form.customImage.trim() || form.image,
      description: form.description,
      stock: Number(form.stock) || 0,
      active: form.active,
    };

    if (editingId) updateProduct(editingId, data);
    else addProduct(data);

    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  const remove = (product) => {
    if (window.confirm(`Delete "${product.name}" from the catalog?`)) {
      deleteProduct(product.id);
    }
  };

  return (
    <>
      <div className="ad-page">
        <div className="ad-shell">
          <Link className="store-back" to="/dashboard">
            ← Back to dashboard
          </Link>

          <div className="ad-header">
            <div>
              <p className="ad-eyebrow">Aneela&apos;s Admin</p>
              <h1 className="ad-title">Manage products</h1>
              <p className="ad-subtitle">
                Add, edit, hide or delete products in the store catalog.
              </p>
            </div>
            <div className="ad-header-actions">
              <button type="button" className="store-btn store-btn-secondary" onClick={startAdd}>
                + Add product
              </button>
              <button
                type="button"
                className="store-btn store-btn-danger"
                onClick={() => {
                  if (window.confirm("Reset the catalog to the original products?")) {
                    resetProducts();
                  }
                }}
              >
                Reset catalog
              </button>
            </div>
          </div>

          {showForm && (
            <form className="ad-form" onSubmit={submit}>
              <div className="ad-form-head">
                <h2 className="store-panel-title">
                  {editingId ? "Edit product" : "New product"}
                </h2>
                <button
                  type="button"
                  className="store-btn store-btn-secondary store-btn-small"
                  onClick={() => setShowForm(false)}
                >
                  Close
                </button>
              </div>

              <div className="ad-form-grid">
                <div className="store-field">
                  <label className="store-label" htmlFor="p-name">Product name</label>
                  <input
                    id="p-name"
                    className="store-input"
                    value={form.name}
                    onChange={update("name")}
                    placeholder="e.g. Chicken Nuggets"
                  />
                </div>
                <div className="store-field">
                  <label className="store-label" htmlFor="p-price">Price (Rs)</label>
                  <input
                    id="p-price"
                    className="store-input"
                    type="number"
                    min="1"
                    value={form.price}
                    onChange={update("price")}
                    placeholder="850"
                  />
                </div>
                <div className="store-field">
                  <label className="store-label" htmlFor="p-category">Category</label>
                  <input
                    id="p-category"
                    className="store-input"
                    value={form.category}
                    onChange={update("category")}
                    placeholder="Snacks"
                  />
                </div>
                <div className="store-field">
                  <label className="store-label" htmlFor="p-stock">Stock</label>
                  <input
                    id="p-stock"
                    className="store-input"
                    type="number"
                    min="0"
                    value={form.stock}
                    onChange={update("stock")}
                    placeholder="20"
                  />
                </div>
                <div className="store-field">
                  <label className="store-label" htmlFor="p-image">Product photo</label>
                  <select
                    id="p-image"
                    className="store-select"
                    value={form.image}
                    onChange={update("image")}
                  >
                    {PRODUCT_IMAGES.map((option) => (
                      <option value={option.value} key={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="store-field">
                  <label className="store-label" htmlFor="p-custom-image">Or image URL</label>
                  <input
                    id="p-custom-image"
                    className="store-input"
                    value={form.customImage}
                    onChange={update("customImage")}
                    placeholder="https://… (optional)"
                  />
                </div>
                <div className="store-field full">
                  <label className="store-label" htmlFor="p-description">Description</label>
                  <textarea
                    id="p-description"
                    className="store-textarea"
                    value={form.description}
                    onChange={update("description")}
                    placeholder="Short product description for the product page"
                  />
                </div>
                <div className="store-field full ad-check">
                  <label className="ad-check-label">
                    <input type="checkbox" checked={form.active} onChange={update("active")} />
                    Visible in the store
                  </label>
                </div>
                {error && <p className="store-error" role="alert">{error}</p>}
                <div className="store-field full">
                  <button type="submit" className="store-btn store-btn-primary">
                    {editingId ? "Save changes" : "Add product"}
                  </button>
                </div>
              </div>
            </form>
          )}

          <div className="ad-list">
            <div className="ad-list-head">
              <h2 className="store-panel-title">Catalog ({products.length})</h2>
              <input
                className="store-input ad-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products…"
                aria-label="Search products"
              />
            </div>

            <div className="ad-table-wrap">
              <table className="ad-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((product) => (
                    <tr key={product.id}>
                      <td>
                        <div className="ad-product-cell">
                          <img src={productImage(product.image)} alt="" />
                          <span>{product.name}</span>
                        </div>
                      </td>
                      <td>{product.category}</td>
                      <td>{formatPrice(product.price)}</td>
                      <td>{product.stock ?? 0}</td>
                      <td>
                        <span className={`ad-status ${product.active !== false ? "on" : "off"}`}>
                          {product.active !== false ? "Active" : "Hidden"}
                        </span>
                      </td>
                      <td>
                        <div className="ad-actions">
                          <button
                            type="button"
                            className="store-btn store-btn-secondary store-btn-small"
                            onClick={() => startEdit(product)}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="store-btn store-btn-danger store-btn-small"
                            onClick={() => remove(product)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {!filtered.length && (
                    <tr>
                      <td colSpan="6" className="ad-no-results">
                        No products match your search.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      <Myfooter />
    </>
  );
};

export default AdminProducts;
