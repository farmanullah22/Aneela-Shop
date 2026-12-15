import React from "react";
import { Link, Navigate } from "react-router-dom";
import Myfooter from "../components/Myfooter";
import { formatPrice, useStore } from "../store/StoreContext";
import "./Dashboard.css";

const STATUSES = ["Processing", "Shipped", "Delivered", "Cancelled"];

const Dashboard = () => {
  const loggedIn = localStorage.getItem("aneela_admin") === "1";
  const { products, activeProducts, orders, cartCount, updateOrderStatus } = useStore();

  if (!loggedIn) {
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
    localStorage.removeItem("aneela_admin");
    window.location.assign(`${import.meta.env.BASE_URL}login`);
  };

  return (
    <>
      <div className="dashboard-page">
        <div className="dashboard-shell">
          <div className="dashboard-top">
            <div>
              <p className="dashboard-eyebrow">Aneela&apos;s Admin</p>
              <h1 className="dashboard-title">Dashboard</h1>
              <p className="dashboard-subtitle">Store overview and quick access.</p>
            </div>
            <button type="button" className="dashboard-logout" onClick={handleLogout}>
              Log out
            </button>
          </div>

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
                              <option value={status} key={status}>
                                {status}
                              </option>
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
                <Link className="quick-link" to="/admin/products">
                  <span>Manage products</span>
                  <span>→</span>
                </Link>
                <Link className="quick-link" to="/shop">
                  <span>View products</span>
                  <span>→</span>
                </Link>
                <Link className="quick-link" to="/cart">
                  <span>View cart</span>
                  <span>→</span>
                </Link>
                <Link className="quick-link" to="/">
                  <span>View storefront</span>
                  <span>→</span>
                </Link>
              </div>
              <p className="demo-note">
                Products, cart and orders are saved in this browser. To share real data across
                customers and devices, connect a backend database.
              </p>
            </section>
          </div>
        </div>
      </div>
      <Myfooter />
    </>
  );
};

export default Dashboard;
