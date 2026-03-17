import { configureStore } from "@reduxjs/toolkit";
import cartReducer from '../featuer/CartSlice'
import authReducer from '../featuer/AuthSlice'

const store = configureStore({
  reducer: {
    cart: cartReducer,
    auth: authReducer,
  },
});

export default store;
