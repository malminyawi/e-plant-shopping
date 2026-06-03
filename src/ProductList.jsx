import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addItem, selectCartCount, selectIsInCart } from "./CartSlice";
import "./ProductList.css";

/* ── Plant Data ─────────────────────────────────────────────── */
const categories = [
  {
    id: "air-purifiers",
    label: "🌬️ Air Purifiers",
    description: "Plants that cleanse your indoor air naturally",
    plants: [
      {
        id: "p01",
        name: "Peace Lily",
        price: 18.99,
        image: "https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?w=400&q=75",
        description: "Elegant white blooms; removes benzene & formaldehyde.",
      },
      {
        id: "p02",
        name: "Snake Plant",
        price: 14.99,
        image: "https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=400&q=75",
        description: "Indestructible & converts CO₂ to O₂ at night.",
      },
      {
        id: "p03",
        name: "Spider Plant",
        price: 11.99,
        image: "https://images.unsplash.com/photo-1598880940942-89f2c706d616?w=400&q=75",
        description: "Cascading leaves; top-rated NASA air-purifier.",
      },
      {
        id: "p04",
        name: "Rubber Tree",
        price: 22.99,
        image: "https://images.unsplash.com/photo-1616244013240-e6b1a2ef5ba7?w=400&q=75",
        description: "Bold glossy leaves; absorbs airborne toxins effortlessly.",
      },
      {
        id: "p05",
        name: "Bamboo Palm",
        price: 27.99,
        image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400&q=75",
        description: "Tropical flair; removes formaldehyde & benzene.",
      },
      {
        id: "p06",
        name: "Dracaena Marginata",
        price: 19.99,
        image: "https://images.unsplash.com/photo-1637967886160-fd78dc3ce3f5?w=400&q=75",
        description: "Spiky drama; filters trichloroethylene from the air.",
      },
      {
        id: "p07",
        name: "Aloe Vera",
        price: 12.49,
        image: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?w=400&q=75",
        description: "Medicinal succulent that clears formaldehyde & benzene.",
      },
    ],
  },
  {
    id: "low-maintenance",
    label: "🌵 Low Maintenance",
    description: "Forgiving plants perfect for busy plant parents",
    plants: [
      {
        id: "p08",
        name: "ZZ Plant",
        price: 21.99,
        image: "https://images.unsplash.com/photo-1632207691143-643e2a9a9361?w=400&q=75",
        description: "Thrives on neglect; glossy dark-green architectural leaves.",
      },
      {
        id: "p09",
        name: "Pothos",
        price: 9.99,
        image: "https://images.unsplash.com/photo-1587334207476-e1090760e479?w=400&q=75",
        description: "Trailing vines that flourish in almost any light.",
      },
      {
        id: "p10",
        name: "Cast Iron Plant",
        price: 16.99,
        image: "https://images.unsplash.com/photo-1598902108854-10e335adac99?w=400&q=75",
        description: "Lives up to its name — nearly impossible to kill.",
      },
      {
        id: "p11",
        name: "Cactus (Barrel)",
        price: 8.99,
        image: "https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=400&q=75",
        description: "Desert icon; water every few weeks and it thrives.",
      },
      {
        id: "p12",
        name: "Jade Plant",
        price: 13.49,
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=75",
        description: "Lucky succulent with thick emerald leaves.",
      },
      {
        id: "p13",
        name: "Chinese Evergreen",
        price: 17.99,
        image: "https://images.unsplash.com/photo-1611735341450-74d61e660ad2?w=400&q=75",
        description: "Variegated beauty; tolerates low light & irregular watering.",
      },
      {
        id: "p14",
        name: "Haworthia",
        price: 10.49,
        image: "https://images.unsplash.com/photo-1616500155145-4b5e3e302e57?w=400&q=75",
        description: "Tiny sculptural succulent; perfect for desk tops.",
      },
    ],
  },
  {
    id: "tropical",
    label: "🌺 Tropical Beauties",
    description: "Lush, statement-making plants with exotic flair",
    plants: [
      {
        id: "p15",
        name: "Monstera Deliciosa",
        price: 34.99,
        image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400&q=75",
        description: "Iconic split leaves; the star of every plant collection.",
      },
      {
        id: "p16",
        name: "Bird of Paradise",
        price: 44.99,
        image: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?w=400&q=75",
        description: "Grand architectural leaves; brings the tropics indoors.",
      },
      {
        id: "p17",
        name: "Calathea Orbifolia",
        price: 26.99,
        image: "https://images.unsplash.com/photo-1611735341450-74d61e660ad2?w=400&q=75",
        description: "Stunning silver-striped leaves that move with the light.",
      },
      {
        id: "p18",
        name: "Pink Princess Philodendron",
        price: 49.99,
        image: "https://images.unsplash.com/photo-1598902108854-10e335adac99?w=400&q=75",
        description: "Rare variegated stunner; deep green with bubblegum pink.",
      },
      {
        id: "p19",
        name: "Alocasia Polly",
        price: 29.99,
        image: "https://images.unsplash.com/photo-1616244013240-e6b1a2ef5ba7?w=400&q=75",
        description: "Arrow-shaped leaves with dramatic white veining.",
      },
      {
        id: "p20",
        name: "Anthurium",
        price: 24.99,
        image: "https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?w=400&q=75",
        description: "Waxy heart-shaped blooms in fiery red or pink.",
      },
      {
        id: "p21",
        name: "Fiddle Leaf Fig",
        price: 39.99,
        image: "https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=400&q=75",
        description: "Statement tree with large glossy violin-shaped leaves.",
      },
    ],
  },
  {
    id: "flowering",
    label: "🌸 Flowering Indoor",
    description: "Add color and fragrance to every corner",
    plants: [
      {
        id: "p22",
        name: "African Violet",
        price: 10.99,
        image: "https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=400&q=75",
        description: "Velvety purple blooms; thrives on a sunny windowsill.",
      },
      {
        id: "p23",
        name: "Orchid (Phalaenopsis)",
        price: 29.99,
        image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400&q=75",
        description: "Elegant arching blooms that last for months.",
      },
      {
        id: "p24",
        name: "Gardenia",
        price: 18.49,
        image: "https://images.unsplash.com/photo-1637967886160-fd78dc3ce3f5?w=400&q=75",
        description: "Heavenly fragrance; creamy white flowers.",
      },
      {
        id: "p25",
        name: "Bromeliad",
        price: 15.99,
        image: "https://images.unsplash.com/photo-1587334207476-e1090760e479?w=400&q=75",
        description: "Bold tropical rosette with a vibrant central bloom.",
      },
      {
        id: "p26",
        name: "Kalanchoe",
        price: 9.49,
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=75",
        description: "Clusters of long-lasting flowers in fiery hues.",
      },
      {
        id: "p27",
        name: "Cyclamen",
        price: 12.99,
        image: "https://images.unsplash.com/photo-1598880940942-89f2c706d616?w=400&q=75",
        description: "Swept-back petals in pink, white, or red; loves cool rooms.",
      },
      {
        id: "p28",
        name: "Begonia Rex",
        price: 13.99,
        image: "https://images.unsplash.com/photo-1616500155145-4b5e3e302e57?w=400&q=75",
        description: "Spectacular foliage with delicate pink flowers.",
      },
    ],
  },
];

/* ── Plant Card ─────────────────────────────────────────────── */
function PlantCard({ plant }) {
  const dispatch = useDispatch();
  const inCart = useSelector(selectIsInCart(plant.id));

  const handleAdd = () => {
    dispatch(
      addItem({
        id: plant.id,
        name: plant.name,
        price: plant.price,
        image: plant.image,
        description: plant.description,
      })
    );
  };

  return (
    <div className="plant-card">
      <div className="plant-img-wrap">
        <img src={plant.image} alt={plant.name} className="plant-img" loading="lazy" />
        <div className="plant-price-badge">${plant.price.toFixed(2)}</div>
      </div>
      <div className="plant-info">
        <h3 className="plant-name">{plant.name}</h3>
        <p className="plant-desc">{plant.description}</p>
        <button
          className={`add-btn ${inCart ? "added" : ""}`}
          onClick={handleAdd}
          disabled={inCart}
        >
          {inCart ? "✓ Added to Cart" : "+ Add to Cart"}
        </button>
      </div>
    </div>
  );
}

/* ── ProductList Page ───────────────────────────────────────── */
function ProductList() {
  const navigate = useNavigate();
  const cartCount = useSelector(selectCartCount);
  const [activeCategory, setActiveCategory] = useState(null);

  const visibleCategories =
    activeCategory
      ? categories.filter((c) => c.id === activeCategory)
      : categories;

  return (
    <div className="product-page">
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-logo" onClick={() => navigate("/")}>🌿 Paradise Nursery</div>
        <div className="nav-links">
          <span onClick={() => navigate("/")}>Home</span>
          <span className="active-link">Plants</span>
          <span onClick={() => navigate("/about")}>About Us</span>
          <span className="nav-cart" onClick={() => navigate("/cart")}>
            <span className="nav-cart-icon">🛒</span>
            <span>Cart</span>
            {cartCount > 0 && (
              <span className="cart-count">{cartCount}</span>
            )}
          </span>
        </div>
      </nav>

      {/* Page Header */}
      <div className="product-header">
        <h1>Our Plant Collection</h1>
        <p>Handpicked, healthy, and ready for their new home</p>

        {/* Category Filter Pills */}
        <div className="category-pills">
          <button
            className={`pill ${!activeCategory ? "pill-active" : ""}`}
            onClick={() => setActiveCategory(null)}
          >
            All Plants
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              className={`pill ${activeCategory === c.id ? "pill-active" : ""}`}
              onClick={() => setActiveCategory(activeCategory === c.id ? null : c.id)}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Plant Sections */}
      <div className="product-sections">
        {visibleCategories.map((cat) => (
          <section key={cat.id} className="category-section">
            <div className="category-header">
              <h2>{cat.label}</h2>
              <p>{cat.description}</p>
            </div>
            <div className="plant-grid">
              {cat.plants.map((plant) => (
                <PlantCard key={plant.id} plant={plant} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
