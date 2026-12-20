import React from "react";
import { Link } from "react-router-dom";
import Myfooter from "../components/Myfooter";
import { formatPrice, productImage, useStore } from "../store/StoreContext";
import { useSite } from "../store/SiteContext";
import "./Store.css";

const Cart = () => {
  const { cartItems, cartCount, subtotal, updateCartQty, removeFromCart } = useStore();
  const { content } = useSite();

  if (!cartItems.length) {
    return (
      <>
        <div className="store-page">
          <div className="store-shell">
            <div className="store-empty">
              <h2>Your cart is empty</h2>
              <p>Browse our frozen food range and add something delicious.</p>
              <Link className="store-btn store-btn-primary" to="/shop">
                Shop products
              </Link>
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
          <Link className="store-back" to="/shop">
            ← Continue shopping
          </Link>
          <h1 className="store-heading">{content.cartHeading}</h1>
          <p className="store-subheading">{cartCount} item{cartCount === 1 ? "" : "s"} in your cart</p>

          <div className="store-cart-layout">
            <section className="store-panel">
              <h2 className="store-panel-title">Cart items</h2>
              {cartItems.map((item) => (
                <div className="store-cart-item" key={item.id}>
                  <Link to={`/product/${item.id}`}>
                    <img className="store-thumb" src={productImage(item.image)} alt={item.name} />
                  </Link>
                  <div className="store-cart-info">
                    <Link className="store-item-name" to={`/product/${item.id}`}>
                      {item.name}
                    </Link>
                    <p className="store-item-price">{formatPrice(item.price)} each</p>
                    <div className="store-row" style={{ marginTop: "10px" }}>
                      <div className="store-qty">
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.id, item.qty - 1)}
                          disabled={item.qty <= 1}
                          aria-label={`Decrease ${item.name} quantity`}
                        >
                          −
                        </button>
                        <input type="text" value={item.qty} readOnly aria-label="Quantity" />
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.id, item.qty + 1)}
                          disabled={item.qty >= item.stock}
                          aria-label={`Increase ${item.name} quantity`}
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        className="store-btn store-btn-danger store-btn-small"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <span className="store-item-line-total">
                    {formatPrice(item.price * item.qty)}
                  </span>
                </div>
              ))}
            </section>

            <aside className="store-panel store-summary">
              <h2 className="store-panel-title">Order summary</h2>
              <div className="store-summary-line">
                <span>Subtotal</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
              <div className="store-summary-line">
                <span>Delivery</span>
                <span>Confirmed on order</span>
              </div>
              <div className="store-summary-line store-summary-total">
                <span>Total</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <Link className="store-btn store-btn-primary" to="/checkout">
                Proceed to checkout
              </Link>
              <div className="store-note">
                We deliver within Peshawar. Add your address at checkout and we will confirm
                delivery details by phone.
              </div>
            </aside>
          </div>
        </div>
      </div>
      <Myfooter />
    </>
  );
};

export default Cart;
