import React from "react";
import { useNavigate } from "react-router-dom";
import "./AboutUs.css";

const AboutUs = () => {
  const navigate = useNavigate();

  return (
    <div className="about-wrapper">
      <nav className="navbar">
        <div className="nav-logo" onClick={() => navigate("/")}>🌿 Paradise Nursery</div>
        <div className="nav-links">
          <span onClick={() => navigate("/")}>Home</span>
          <span onClick={() => navigate("/products")}>Plants</span>
          <span onClick={() => navigate("/cart")}>Cart</span>
        </div>
      </nav>

      <div className="about-hero">
        <h1>About Paradise Nursery</h1>
        <p className="about-tagline">Growing green spaces, one plant at a time.</p>
      </div>

      <div className="about-content">
        <section className="about-section">
          <div className="about-icon">🌱</div>
          <h2>Our Story</h2>
          <p>
            Paradise Nursery was founded in 2010 by a group of passionate plant lovers who
            believed that every home deserves a touch of nature. What started as a small
            backyard greenhouse has grown into one of the most beloved online plant shops,
            serving thousands of happy plant parents across the country.
          </p>
        </section>

        <section className="about-section">
          <div className="about-icon">🌍</div>
          <h2>Our Mission</h2>
          <p>
            Our mission is simple: bring the joy and tranquility of nature into every living
            space. We carefully source and nurture each plant to ensure it arrives at your
            doorstep healthy, vibrant, and ready to thrive. We are committed to sustainable
            practices and eco-friendly packaging.
          </p>
        </section>

        <section className="about-section">
          <div className="about-icon">💚</div>
          <h2>Why Choose Us?</h2>
          <ul className="about-list">
            <li>🌿 Expert-curated plant selections for every skill level</li>
            <li>📦 Eco-friendly packaging & carbon-neutral shipping</li>
            <li>🧑‍🌾 Dedicated care guides included with every order</li>
            <li>🔄 30-day happiness guarantee on all plants</li>
            <li>💬 Live plant care support from our botanist team</li>
          </ul>
        </section>

        <section className="about-section about-team">
          <div className="about-icon">👩‍🌾</div>
          <h2>Meet the Team</h2>
          <div className="team-grid">
            {[
              { name: "Anika Sharma", role: "Founder & Head Botanist", emoji: "🌺" },
              { name: "Leo Martínez", role: "Sustainability Director", emoji: "♻️" },
              { name: "Priya Chen", role: "Customer Experience Lead", emoji: "💬" },
              { name: "James O'Brien", role: "Logistics & Care Specialist", emoji: "📦" },
            ].map((member) => (
              <div className="team-card" key={member.name}>
                <div className="team-avatar">{member.emoji}</div>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="about-cta">
          <button className="cta-btn" onClick={() => navigate("/products")}>
            Browse Our Plants 🌿
          </button>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
