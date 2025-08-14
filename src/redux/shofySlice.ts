import { createSlice } from "@reduxjs/toolkit";
import { ProductType } from "../lib/type";

export interface ShofyState {
  cart: ProductType[];
  favourite: ProductType[];
  userInfo: any | null;
}

const initialState: ShofyState = {
  cart: [],
  favourite: [],
  userInfo: null,
};

export const shofySlice = createSlice({
  name: "shofy",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const existingProduct = state.cart.find(
        (item) => item.id === action.payload.id
      );
      if (existingProduct) {
        existingProduct.quantity! += 1;
      } else {
        state.cart.push({ ...action.payload, quantity: 1 });
      }
    },
    increaseQuantity: (state, action) => {
      const existingProduct = state.cart.find(
        (item) => item.id === action.payload
      );
      if (existingProduct) {
        existingProduct.quantity! += 1;
      }
    },
    decreaseQuantity: (state, action) => {
      const existingProduct = state.cart.find(
        (item) => item.id === action.payload
      );
      if (existingProduct) {
        existingProduct.quantity! -= 1;
      }
    },
    addToFavorit: (state, action) => {
      const existingProduct = state.favourite.find(
        (item) => item.id === action.payload.id
      );

      if (existingProduct) {
        state.favourite = state.favourite.filter(
          (item) => item.id !== action.payload.id
        );
      } else {
        state.favourite.push(action.payload);
      }
    },
    resetFavorite: (state) => {
      state.favourite = [];
    },
  },
});

// Action creators are generated for each case reducer function
export const { addToCart, increaseQuantity, decreaseQuantity, addToFavorit, resetFavorite } =
  shofySlice.actions;

export default shofySlice.reducer;
