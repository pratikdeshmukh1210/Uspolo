import { createSlice } from "@reduxjs/toolkit";

const CartSlice = createSlice({
  name: "cart",
  initialState: { items: [] },
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      console.log(product);
      
      const existing = state.items.find((item) => item.id === product.id);
      if (!existing) {
        state.items.push({ ...product, qty: 1 });
      }
    },
    incrementQty: (state, action) => {
      const id = action.payload;
      const item = state.items.find((i) => i.id === id);
      if (item) item.qty += 1;
    },
    decrementQty: (state, action) => {
      const id = action.payload;
      const item = state.items.find((i) => i.id === id);
      if (item) {
        item.qty -= 1;
        if (item.qty === 0) {
          state.items = state.items.filter((i) => i.id !== id);
        }
      }
    },
  },
});

export const { addToCart, incrementQty, decrementQty } = CartSlice.actions;
export default CartSlice.reducer;
