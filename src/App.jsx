import React from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

function App() {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      {/* Decorative floating leaves */}
      <span className="leaf-deco">🌿</span>
      <span className="leaf-deco">🍃</span>
      <span className="leaf-deco">🌱</span>
      <span className="leaf-deco">🍀</span>

      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-logo">🌿 Paradise Nursery</div>
        <div className="nav-links">
          <span onClick={() => navigate("/")}>Home</span>
          <span onClick={() => navigate("/products")}>Plants</span>
          <span onClick={() => navigate("/about")}>About Us</span>
          <span className="nav-cart" onClick={() => navigate("/cart")}>
            <span className="nav-cart-icon">🛒</span>
            <span>Cart</span>
          </span>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="landing-content">
        <p className="landing-eyebrow">Welcome to</p>

        <h1 className="landing-title">
          Paradise
          <span>Nursery</span>
        </h1>

        <p className="landing-subtitle">
          Bring nature indoors. Discover hand-picked houseplants that purify
          your air, lift your mood, and transform your living space.
        </p>

        <button
          className="landing-btn"
          onClick={() => navigate("/products")}
        >
          Get Started 🌱
        </button>
      </div>
    </div>
  );
}

export default App;
