import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./store";

import App from "./App";
import ProductList from "./ProductList";
import CartItem from "./CartItem";
import AboutUs from "./AboutUs";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/"         element={<App />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/cart"     element={<CartItem />} />
          <Route path="/about"    element={<AboutUs />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
