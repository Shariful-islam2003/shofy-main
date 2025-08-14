"use client";

import React, { useState, useEffect } from "react";
import PriceFormat from "./PriceFormat";
import { ProductType } from "../lib/type";
import { useSelector } from "react-redux";

// Add type for the Redux store if needed
interface StateType {
  shofy: {
    cart: ProductType[];
  };
}

const ProductPrice = ({ product }: { product: ProductType }) => {
  const { cart } = useSelector((state: StateType) => state.shofy);
  const [existingProduct, setExistingProduct] = useState<ProductType | null>(null);

  useEffect(() => {
    const availableProduct = cart?.find((item) => item?.id === product?.id);
    if (availableProduct) {
      setExistingProduct(availableProduct);
    } else {
      setExistingProduct(null);
    }
  }, [cart, product]);

  if (!product) {
    return null; // Ensure no error if product is undefined
  }

  // Fallback values for price and discount
  const regularPrice = product?.price || 0;  // Default price if not available
  const discountPercentage = product?.discountPercentage || 0;  // Default discount if not available
  const discountedPrice = regularPrice - (regularPrice * discountPercentage / 100);  // Safe discount calculation

  // Safely handle the quantity calculation, default to 1 if undefined or invalid
  const quantity = existingProduct?.quantity || 1; // Default to 1 if quantity is undefined

  // Calculate final prices based on the quantity
  const finalRegularPrice = regularPrice * quantity;
  const finalDiscountedPrice = discountedPrice * quantity;

  return (
    <div className="flex items-center gap-4">
      {/* Discounted Price */}
      {discountPercentage > 0 && (
        <div className="text-gray-500 line-through font-normal">
          <PriceFormat amount={finalDiscountedPrice} />
        </div>
      )}
      
      {/* Regular Price */}
      <div className="text-themeColor font-bold">
        <PriceFormat amount={finalRegularPrice} />
      </div>
      
      {/* Displaying Discount Percentage */}
      {discountPercentage > 0 && (
        <div className="text-red-500 text-sm">
          {discountPercentage}% OFF
        </div>
      )}
    </div>
  );
};

export default ProductPrice;
