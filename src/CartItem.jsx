import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  removeItem,
  updateQuantity,
  clearCart,
  selectCartItems,
  selectCartTotal,
  selectCartCount,
} from "./CartSlice";
import "./CartItem.css";

/* ── Single Cart Row ─────────────────────────────────────────── */
function CartRow({ item }) {
  const dispatch = useDispatch();

  const handleIncrease = () =>
    dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }));

  const handleDecrease = () =>
    dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }));

  const handleRemove = () => dispatch(removeItem(item.id));

  const lineTotal = (item.price * item.quantity).toFixed(2);

  return (
    <div className="cart-row">
      <img src={item.image} alt={item.name} className="cart-thumb" />

      <div className="cart-row-details">
        <h3 className="cart-item-name">{item.name}</h3>
        <p className="cart-item-unit">Unit price: ${item.price.toFixed(2)}</p>
      </div>

      <div className="cart-row-qty">
        <button className="qty-btn" onClick={handleDecrease} aria-label="Decrease quantity">−</button>
        <span className="qty-value">{item.quantity}</span>
        <button className="qty-btn" onClick={handleIncrease} aria-label="Increase quantity">+</button>
      </div>

      <div className="cart-row-total">${lineTotal}</div>

      <button className="delete-btn" onClick={handleRemove} aria-label="Remove item">
        🗑
      </button>
    </div>
  );
}

/* ── CartItem Page ───────────────────────────────────────────── */
function CartItem() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const items = useSelector(selectCartItems);
  const cartTotal = useSelector(selectCartTotal);
  const cartCount = useSelector(selectCartCount);

  const [checkoutMsg, setCheckoutMsg] = useState("");

  const handleCheckout = () => {
    setCheckoutMsg("🎉 Coming Soon! Checkout is under construction. Thanks for shopping with us!");
    setTimeout(() => setCheckoutMsg(""), 5000);
  };

  const handleClear = () => {
    dispatch(clearCart());
    setCheckoutMsg("");
  };

  return (
    <div className="cart-page">
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-logo" onClick={() => navigate("/")}>🌿 Paradise Nursery</div>
        <div className="nav-links">
          <span onClick={() => navigate("/")}>Home</span>
          <span onClick={() => navigate("/products")}>Plants</span>
          <span className="active-link nav-cart">
            <span className="nav-cart-icon">🛒</span>
            <span>Cart</span>
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </span>
        </div>
      </nav>

      <div className="cart-container">
        <h1 className="cart-title">Your Shopping Cart</h1>

        {items.length === 0 ? (
          /* ── Empty State ── */
          <div className="cart-empty">
            <div className="cart-empty-icon">🛒</div>
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added any plants yet.</p>
            <button className="continue-btn" onClick={() => navigate("/products")}>
              Browse Plants 🌿
            </button>
          </div>
        ) : (
          <div className="cart-layout">
            {/* ── Items List ── */}
            <div className="cart-items-list">
              {/* Header Row */}
              <div className="cart-header-row">
                <span>Plant</span>
                <span></span>
                <span>Qty</span>
                <span>Subtotal</span>
                <span></span>
              </div>

              {items.map((item) => (
                <CartRow key={item.id} item={item} />
              ))}

              <div className="cart-actions-row">
                <button className="clear-btn" onClick={handleClear}>
                  Clear Cart
                </button>
                <button className="continue-btn secondary" onClick={() => navigate("/products")}>
                  ← Continue Shopping
                </button>
              </div>
            </div>

            {/* ── Order Summary Panel ── */}
            <div className="order-summary">
              <h2>Order Summary</h2>

              <div className="summary-line">
                <span>Items ({cartCount})</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="summary-line">
                <span>Shipping</span>
                <span className="free-ship">FREE</span>
              </div>
              <div className="summary-line">
                <span>Tax (8%)</span>
                <span>${(cartTotal * 0.08).toFixed(2)}</span>
              </div>

              <div className="summary-divider" />

              <div className="summary-total">
                <span>Total</span>
                <span>${(cartTotal * 1.08).toFixed(2)}</span>
              </div>

              <button className="checkout-btn" onClick={handleCheckout}>
                Proceed to Checkout
              </button>

              {checkoutMsg && (
                <div className="checkout-msg">{checkoutMsg}</div>
              )}

              <div className="summary-badges">
                <span>🔒 Secure Checkout</span>
                <span>♻️ Eco Packaging</span>
                <span>🚚 Free Shipping</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CartItem;
