# 🌿 Paradise Nursery

## Project Overview

Paradise Nursery is a dynamic React-based e-commerce web application that allows users to browse a curated collection of houseplants, view plant details (images, names, descriptions, and prices), add plants to a shopping cart, and manage their cart items interactively.

## Features

- 🌱 **Plant Browsing** – Browse plants organized into multiple categories
- 🛒 **Shopping Cart** – Add, remove, and adjust quantities of items
- 🔢 **Live Cart Count** – Navbar cart icon updates dynamically as items are added
- 💵 **Cost Calculation** – Real-time total cost calculated per item and for the whole cart
- 📱 **Responsive Design** – Works across desktop and mobile screen sizes

## Tech Stack

| Technology | Purpose |
|---|---|
| React | UI framework |
| Redux Toolkit | Global state management (cart) |
| React Router DOM | Client-side navigation |
| Vite | Development server & bundler |
| CSS | Styling & animations |

## Project Structure

```
paradise-nursery/
├── public/
├── src/
│   ├── AboutUs.jsx        # Company information page
│   ├── App.css            # Global styles & landing page background
│   ├── App.jsx            # Landing page with "Get Started" button
│   ├── CartItem.jsx       # Shopping cart page
│   ├── CartSlice.jsx      # Redux slice for cart state
│   ├── ProductList.jsx    # Plant listing page with categories
│   ├── store.js           # Redux store configuration
│   └── main.jsx           # App entry point
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js v18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd paradise-nursery

# Install dependencies
npm install

# Start development server
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

## Pages

| Route | Component | Description |
|---|---|---|
| `/` | `App.jsx` | Landing page |
| `/products` | `ProductList.jsx` | Plant catalogue |
| `/cart` | `CartItem.jsx` | Shopping cart |
| `/about` | `AboutUs.jsx` | About the company |

## Cart Functionality

- **Add to Cart** – Adds a plant; button is disabled once added
- **Increase / Decrease Quantity** – Adjusts item count; removing at 1 deletes the item
- **Delete Item** – Removes plant from cart entirely
- **Total Cost** – Updates automatically as the cart changes
- **Checkout** – Displays a "Coming Soon" message

---

*Built with 💚 by the Paradise Nursery development team.*
