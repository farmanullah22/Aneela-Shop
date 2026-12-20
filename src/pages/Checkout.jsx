import React, { useState } from "react";
import { Link } from "react-router-dom";
import Myfooter from "../components/Myfooter";
import { formatPrice, productImage, useStore } from "../store/StoreContext";
import { useSite } from "../store/SiteContext";
import "./Store.css";

const initial = { name: "", phone: "", city: "Peshawar", address: "", notes: "" };

const Checkout = () => {
  const { cartItems, subtotal, placeOrder } = useStore();
  const { content } = useSite();
  const [form, setForm] = useState(initial);
  const [error, setError] = useState("");
  const [order, setOrder] = useState(null);

  const update = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    setError("");

    if (!cartItems.length) {
      setError("Your cart is empty. Add products before placing an order.");
      return;
    }
    if (!form.name.trim() || !form.phone.trim() || !form.address.trim()) {
      setError("Please enter your name, phone number and delivery address.");
      return;
    }

    const placed = placeOrder(form);
    if (placed) {
      setOrder(placed);
      setForm(initial);
    }
  };

  if (order) {
    return (
      <>
        <div className="store-page">
          <div className="store-shell">
            <div className="store-success">
              <div className="store-success-mark">✓</div>
              <h1>Order placed</h1>
              <p>
                Order number: <span className="store-order-id">{order.id}</span>
              </p>
              <p>
                We will call <strong>{order.customer.phone}</strong> to confirm delivery at{" "}
                {order.customer.address}, {order.customer.city}.
              </p>
              <p>Total: {formatPrice(order.total)}</p>
              <div className="store-success-actions">
                <Link className="store-btn store-btn-primary" to="/shop">
                  Continue shopping
                </Link>
                <Link className="store-btn store-btn-secondary" to="/">
                  Back to home
                </Link>
              </div>
            </div>
          </div>
        </div>
        <Myfooter />
      </>
    );
  }

  return (
    <>
      <div className="store-page">
        <div className="store-shell">
          <Link className="store-back" to="/cart">
            ← Back to cart
          </Link>
          <h1 className="store-heading">{content.checkoutHeading}</h1>
          <p className="store-subheading">Enter your delivery details to place the order.</p>

          {!cartItems.length && (
            <div className="store-error" style={{ marginBottom: "18px" }}>
              Your cart is empty.{" "}
              <Link to="/shop" style={{ color: "#a12626", textDecoration: "underline" }}>
                Browse products
              </Link>
            </div>
          )}

          <div className="store-cart-layout">
            <form className="store-panel" onSubmit={submit} noValidate>
              <h2 className="store-panel-title">Delivery details</h2>
              <div className="store-form">
                <div className="store-field">
                  <label className="store-label" htmlFor="name">Full name</label>
                  <input
                    id="name"
                    className="store-input"
                    value={form.name}
                    onChange={update("name")}
                    placeholder="Your full name"
                    autoComplete="name"
                  />
                </div>
                <div className="store-field">
                  <label className="store-label" htmlFor="phone">Phone number</label>
                  <input
                    id="phone"
                    className="store-input"
                    type="tel"
                    value={form.phone}
                    onChange={update("phone")}
                    placeholder="03XX-XXXXXXX"
                    autoComplete="tel"
                  />
                </div>
                <div className="store-field">
                  <label className="store-label" htmlFor="city">City</label>
                  <input
                    id="city"
                    className="store-input"
                    value={form.city}
                    onChange={update("city")}
                    placeholder="Peshawar"
                    autoComplete="address-level2"
                  />
                </div>
                <div className="store-field">
                  <label className="store-label" htmlFor="address">Delivery address</label>
                  <input
                    id="address"
                    className="store-input"
                    value={form.address}
                    onChange={update("address")}
                    placeholder="House, street, area"
                    autoComplete="street-address"
                  />
                </div>
                <div className="store-field full">
                  <label className="store-label" htmlFor="notes">Notes (optional)</label>
                  <textarea
                    id="notes"
                    className="store-textarea"
                    value={form.notes}
                    onChange={update("notes")}
                    placeholder="Delivery time or other instructions"
                  />
                </div>

                {error && <p className="store-error" role="alert">{error}</p>}

                <div className="store-field full">
                  <button
                    type="submit"
                    className="store-btn store-btn-primary"
                    disabled={!cartItems.length}
                  >
                    Place order · {formatPrice(subtotal)}
                  </button>
                </div>
              </div>
            </form>

            <aside className="store-panel store-summary">
              <h2 className="store-panel-title">Your order</h2>
              {cartItems.map((item) => (
                <div className="store-cart-item" key={item.id}>
                  <img className="store-thumb" src={productImage(item.image)} alt={item.name} />
                  <div className="store-cart-info">
                    <div className="store-item-name">{item.name}</div>
                    <p className="store-item-price">Qty {item.qty} × {formatPrice(item.price)}</p>
                  </div>
                  <span className="store-item-line-total">
                    {formatPrice(item.price * item.qty)}
                  </span>
                </div>
              ))}
              <div className="store-summary-line store-summary-total">
                <span>Total</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="store-note">
                Orders are stored on this device. Payment is collected on delivery.
              </div>
            </aside>
          </div>
        </div>
      </div>
      <Myfooter />
    </>
  );
};

export default Checkout;
