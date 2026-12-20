import React, { useState } from "react";
import ImagePicker from "./ImagePicker";
import { PRODUCT_IMAGES } from "../data/catalog";
import { formatPrice, productImage, useStore } from "../store/StoreContext";
import "./ProductManager.css";

const emptyForm = {
  name: "",
  price: "",
  category: "Snacks",
  image: PRODUCT_IMAGES[0].value,
  description: "",
  stock: "",
  active: true,
};

export default function ProductManager({ compact = false }) {
  const { products, addProduct, updateProduct, deleteProduct, resetProducts } = useStore();
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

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
      image: form.image,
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
    <section className={`product-manager ${compact ? "compact" : ""}`}>
      <div className="pm-head">
        <div>
          <h2 className="panel-title">Manage products</h2>
          <p className="pm-subtitle">Add, edit, hide or delete products in the catalog.</p>
        </div>
        <div className="pm-actions">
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
        <form className="pm-form" onSubmit={submit}>
          <div className="pm-form-head">
            <h3>{editingId ? "Edit product" : "New product"}</h3>
            <button type="button" className="store-btn store-btn-secondary store-btn-small" onClick={() => setShowForm(false)}>
              Close
            </button>
          </div>
          <div className="pm-form-grid">
            <div className="store-field">
              <label className="store-label" htmlFor="pm-name">Product name</label>
              <input id="pm-name" className="store-input" value={form.name} onChange={update("name")} placeholder="e.g. Chicken Nuggets" />
            </div>
            <div className="store-field">
              <label className="store-label" htmlFor="pm-price">Price (Rs)</label>
              <input id="pm-price" className="store-input" type="number" min="1" value={form.price} onChange={update("price")} placeholder="850" />
            </div>
            <div className="store-field">
              <label className="store-label" htmlFor="pm-category">Category</label>
              <input id="pm-category" className="store-input" value={form.category} onChange={update("category")} placeholder="Snacks" />
            </div>
            <div className="store-field">
              <label className="store-label" htmlFor="pm-stock">Stock</label>
              <input id="pm-stock" className="store-input" type="number" min="0" value={form.stock} onChange={update("stock")} placeholder="20" />
            </div>
            <div className="store-field full">
              <label className="store-label">Product photo</label>
              <ImagePicker value={form.image} onChange={(value) => setForm((prev) => ({ ...prev, image: value }))} />
            </div>
            <div className="store-field full">
              <label className="store-label" htmlFor="pm-description">Description</label>
              <textarea id="pm-description" className="store-textarea" value={form.description} onChange={update("description")} placeholder="Short product description for the product page" />
            </div>
            <div className="store-field full pm-check">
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

      <div className="pm-list-head">
        <h3>Catalog ({products.length})</h3>
        <input
          className="store-input pm-search"
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products…"
          aria-label="Search products"
        />
      </div>
      <div className="pm-table-wrap">
        <table className="pm-table">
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
                  <div className="pm-product-cell">
                    <img src={productImage(product.image)} alt="" />
                    <span>{product.name}</span>
                  </div>
                </td>
                <td>{product.category}</td>
                <td>{formatPrice(product.price)}</td>
                <td>{product.stock ?? 0}</td>
                <td>
                  <span className={`pm-status ${product.active !== false ? "on" : "off"}`}>
                    {product.active !== false ? "Active" : "Hidden"}
                  </span>
                </td>
                <td>
                  <div className="pm-actions">
                    <button type="button" className="store-btn store-btn-secondary store-btn-small" onClick={() => startEdit(product)}>Edit</button>
                    <button type="button" className="store-btn store-btn-danger store-btn-small" onClick={() => remove(product)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
            {!filtered.length && (
              <tr><td colSpan="6" className="pm-no-results">No products match your search.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
