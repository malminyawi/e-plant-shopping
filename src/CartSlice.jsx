import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],       // Array of { id, name, price, image, quantity, category }
  },
  reducers: {
    /**
     * addItem – adds a new plant to the cart.
     * If the item already exists (by id), it increments quantity instead.
     */
    addItem(state, action) {
      const incoming = action.payload;
      const existing = state.items.find((item) => item.id === incoming.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ ...incoming, quantity: 1 });
      }
    },

    /**
     * removeItem – removes a plant from the cart entirely by id.
     */
    removeItem(state, action) {
      const id = action.payload;
      state.items = state.items.filter((item) => item.id !== id);
    },

    /**
     * updateQuantity – sets the quantity of an item.
     * If the new quantity is 0 or less, the item is removed.
     */
    updateQuantity(state, action) {
      const { id, quantity } = action.payload;
      if (quantity <= 0) {
        state.items = state.items.filter((item) => item.id !== id);
      } else {
        const item = state.items.find((item) => item.id === id);
        if (item) item.quantity = quantity;
      }
    },

    /**
     * clearCart – empties the entire cart (used post-checkout).
     */
    clearCart(state) {
      state.items = [];
    },
  },
});

/* ── Selectors ──────────────────────────────────────────────── */

/** Total number of individual units in the cart (sum of all quantities). */
export const selectCartCount = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0);

/** Total monetary value of all items in the cart. */
export const selectCartTotal = (state) =>
  state.cart.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

/** All cart items. */
export const selectCartItems = (state) => state.cart.items;

/** Check whether a specific plant (by id) is already in the cart. */
export const selectIsInCart = (id) => (state) =>
  state.cart.items.some((item) => item.id === id);

export const { addItem, removeItem, updateQuantity, clearCart } = cartSlice.actions;

export default cartSlice.reducer;
