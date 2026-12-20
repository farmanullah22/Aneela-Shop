import React, { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import Myfooter from "../components/Myfooter";
import ProductManager from "../components/ProductManager";
import { CONTENT_FIELDS } from "../data/siteContent";
import { formatPrice, useStore } from "../store/StoreContext";
import { useSite } from "../store/SiteContext";
import "./Dashboard.css";

const STATUSES = ["Processing", "Shipped", "Delivered", "Cancelled"];
const TABS = [
  { id: "overview", label: "Overview" },
  { id: "products", label: "Products" },
  { id: "content", label: "Website content" },
  { id: "settings", label: "Admin settings" },
];

const Dashboard = () => {
  const { isLoggedIn, logout, credentials, updateCredentials, content, updateContent, resetContent } = useSite();
  const { products, activeProducts, orders, cartCount, updateOrderStatus } = useStore();
  const [tab, setTab] = useState("overview");
  const [credForm, setCredForm] = useState({ currentPassword: "", username: credentials.username, password: "", confirm: "" });
  const [credError, setCredError] = useState("");
  const [credSaved, setCredSaved] = useState(false);
  const [contentDraft, setContentDraft] = useState(content);
  const [contentSaved, setContentSaved] = useState(false);

  if (!isLoggedIn()) {
    return <Navigate to="/login" replace />;
  }

  const revenue = orders
    .filter((order) => order.status !== "Cancelled")
    .reduce((total, order) => total + Number(order.total || 0), 0);

  const stats = [
    { label: "Total orders", value: String(orders.length), note: "Placed on this device" },
    { label: "Revenue", value: formatPrice(revenue), note: "Excludes cancelled" },
    { label: "Live products", value: String(activeProducts.length), note: `of ${products.length} in catalog` },
    { label: "Cart items", value: String(cartCount), note: "Currently in cart" },
  ];

  const handleLogout = () => {
    logout();
    window.location.assign(`${import.meta.env.BASE_URL}login`);
  };

  const saveCredentials = (e) => {
    e.preventDefault();
    setCredError("");
    setCredSaved(false);

    if (credForm.currentPassword !== credentials.password) {
      setCredError("Current password is incorrect.");
      return;
    }
    if (!credForm.username.trim() || !credForm.password.trim()) {
      setCredError("Username and new password are required.");
      return;
    }
    if (credForm.password !== credForm.confirm) {
      setCredError("New password and confirmation do not match.");
      return;
    }

    updateCredentials({ username: credForm.username.trim(), password: credForm.password });
    setCredForm({ currentPassword: "", username: credForm.username.trim(), password: "", confirm: "" });
    setCredSaved(true);
  };

  const saveContent = (e) => {
    e.preventDefault();
    updateContent(contentDraft);
    setContentSaved(true);
  };

  const resetWebsiteContent = () => {
    if (window.confirm("Reset all website text to the original content?")) {
      resetContent();
      setContentDraft(content);
      setContentSaved(false);
    }
  };

  return (
    <>
      <div className="dashboard-page">
        <div className="dashboard-shell">
          <div className="dashboard-top">
            <div>
              <p className="dashboard-eyebrow">Aneela&apos;s Admin</p>
              <h1 className="dashboard-title">Dashboard</h1>
              <p className="dashboard-subtitle">Manage your store from one place.</p>
            </div>
            <button type="button" className="dashboard-logout" onClick={handleLogout}>
              Log out
            </button>
          </div>

          <div className="dashboard-tabs" role="tablist" aria-label="Dashboard sections">
            {TABS.map((item) => (
              <button
                type="button"
                key={item.id}
                role="tab"
                aria-selected={tab === item.id}
                className={`dashboard-tab ${tab === item.id ? "active" : ""}`}
                onClick={() => setTab(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          {tab === "overview" && (
            <>
              <div className="dashboard-stats">
                {stats.map((stat) => (
                  <div className="stat-card" key={stat.label}>
                    <p className="stat-label">{stat.label}</p>
                    <p className="stat-value">{stat.value}</p>
                    <p className="stat-note">{stat.note}</p>
                  </div>
                ))}
              </div>

              <div className="dashboard-panels">
                <section className="dashboard-panel">
                  <h2 className="panel-title">Recent orders</h2>
                  <div className="table-wrap">
                    <table className="orders-table">
                      <thead>
                        <tr>
                          <th>Order</th>
                          <th>Customer</th>
                          <th>Items</th>
                          <th>Total</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.slice(0, 8).map((order) => (
                          <tr key={order.id}>
                            <td>{order.id}</td>
                            <td>{order.customer?.name || "—"}</td>
                            <td>{order.items?.reduce((sum, item) => sum + item.qty, 0) || 0}</td>
                            <td>{formatPrice(order.total)}</td>
                            <td>
                              <select
                                className="status-select"
                                value={order.status}
                                onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                                aria-label={`Status for ${order.id}`}
                              >
                                {STATUSES.map((status) => (
                                  <option value={status} key={status}>{status}</option>
                                ))}
                              </select>
                            </td>
                          </tr>
                        ))}
                        {!orders.length && (
                          <tr>
                            <td colSpan="5" className="dashboard-empty-orders">
                              No orders yet. Orders placed at checkout will appear here.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </section>

                <section className="dashboard-panel">
                  <h2 className="panel-title">Quick actions</h2>
                  <div className="quick-links">
                    <button type="button" className="quick-link" onClick={() => setTab("products")}>
                      <span>Edit / delete products</span><span>→</span>
                    </button>
                    <button type="button" className="quick-link" onClick={() => setTab("content")}>
                      <span>Change website text</span><span>→</span>
                    </button>
                    <button type="button" className="quick-link" onClick={() => setTab("settings")}>
                      <span>Change admin credentials</span><span>→</span>
                    </button>
                    <Link className="quick-link" to="/shop">
                      <span>View storefront</span><span>→</span>
                    </Link>
                  </div>
                  <p className="demo-note">
                    Products, content, cart and orders are saved in this browser. To share real data
                    across customers and devices, connect a backend database.
                  </p>
                </section>
              </div>
            </>
          )}

          {tab === "products" && <ProductManager compact />}

          {tab === "content" && (
            <section className="dashboard-panel content-panel">
              <div className="panel-head-row">
                <div>
                  <h2 className="panel-title">Website content</h2>
                  <p className="pm-subtitle">Change the text shown across the storefront.</p>
                </div>
                <button type="button" className="store-btn store-btn-secondary" onClick={resetWebsiteContent}>
                  Reset to original
                </button>
              </div>
              <form className="content-form" onSubmit={saveContent}>
                {CONTENT_FIELDS.map((field) => (
                  <div className="store-field" key={field.key}>
                    <label className="store-label" htmlFor={`content-${field.key}`}>{field.label}</label>
                    {field.multiline ? (
                      <textarea
                        id={`content-${field.key}`}
                        className="store-textarea"
                        value={contentDraft[field.key] || ""}
                        onChange={(e) => {
                          setContentDraft((prev) => ({ ...prev, [field.key]: e.target.value }));
                          setContentSaved(false);
                        }}
                        rows="3"
                      />
                    ) : (
                      <input
                        id={`content-${field.key}`}
                        className="store-input"
                        value={contentDraft[field.key] || ""}
                        onChange={(e) => {
                          setContentDraft((prev) => ({ ...prev, [field.key]: e.target.value }));
                          setContentSaved(false);
                        }}
                      />
                    )}
                  </div>
                ))}
                <div className="content-actions">
                  <button type="submit" className="store-btn store-btn-primary">Save website content</button>
                  {contentSaved && <span className="saved-note">Saved</span>}
                </div>
              </form>
            </section>
          )}

          {tab === "settings" && (
            <section className="dashboard-panel settings-panel">
              <h2 className="panel-title">Admin credentials</h2>
              <p className="pm-subtitle">Update the username and password used for admin login.</p>
              <form className="settings-form" onSubmit={saveCredentials}>
                <div className="store-field">
                  <label className="store-label" htmlFor="current-password">Current password</label>
                  <input
                    id="current-password"
                    className="store-input"
                    type="password"
                    value={credForm.currentPassword}
                    onChange={(e) => setCredForm((prev) => ({ ...prev, currentPassword: e.target.value }))}
                    required
                  />
                </div>
                <div className="store-field">
                  <label className="store-label" htmlFor="new-username">New username</label>
                  <input
                    id="new-username"
                    className="store-input"
                    value={credForm.username}
                    onChange={(e) => setCredForm((prev) => ({ ...prev, username: e.target.value }))}
                    required
                  />
                </div>
                <div className="store-field">
                  <label className="store-label" htmlFor="new-password">New password</label>
                  <input
                    id="new-password"
                    className="store-input"
                    type="password"
                    value={credForm.password}
                    onChange={(e) => setCredForm((prev) => ({ ...prev, password: e.target.value }))}
                    required
                  />
                </div>
                <div className="store-field">
                  <label className="store-label" htmlFor="confirm-password">Confirm new password</label>
                  <input
                    id="confirm-password"
                    className="store-input"
                    type="password"
                    value={credForm.confirm}
                    onChange={(e) => setCredForm((prev) => ({ ...prev, confirm: e.target.value }))}
                    required
                  />
                </div>
                {credError && <p className="store-error" role="alert">{credError}</p>}
                {credSaved && <p className="saved-note">Credentials updated. Use them next time you log in.</p>}
                <div className="content-actions">
                  <button type="submit" className="store-btn store-btn-primary">Save credentials</button>
                </div>
              </form>
            </section>
          )}
        </div>
      </div>
      <Myfooter />
    </>
  );
};

export default Dashboard;
