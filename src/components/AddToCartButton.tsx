"use client";

import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { twMerge } from "tailwind-merge";
import { useEffect, useState } from "react";
import { FaMinus, FaPlus } from "react-icons/fa";
import { ProductType, StateType } from "../lib/type";
import { addToCart, decreaseQuantity } from "../redux/shofySlice";
import PriceFormat from "./PriceFormat";  // Assuming PriceFormat is used to format prices

interface Props {
  className?: string;
  product: ProductType;
}

const AddToCartButton = ({ className, product }: Props) => {
  const [existingProduct, setExistingProduct] = useState<ProductType | null>(null);
  const { cart } = useSelector((state: StateType) => state?.shofy);
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    toast.success(`${product?.title.substring(0, 10)}... added successfully!`);
  };

  useEffect(() => {
    // Find the product in the cart to track its quantity
    const availableProduct = cart?.find((item) => item?.id === product?.id);
    if (availableProduct) {
      setExistingProduct(availableProduct);
    } else {
      setExistingProduct(null);
    }
  }, [cart, product]);

  const handleMinus = () => {
    if (existingProduct?.quantity && existingProduct.quantity > 1) {
      dispatch(decreaseQuantity(product?.id));
      toast.success("Quantity decreased successfully!");
    } else {
      toast.error("Quantity cannot be less than 1");
    }
  };

  // Price calculation logic with safe fallback for quantity
  const regularPrice = product?.price || 0;
  const discountPercentage = product?.discountPercentage || 0;
  const discountedPrice = regularPrice - (regularPrice * discountPercentage / 100);

  // Safe quantity handling: If quantity is undefined, default to 1
  const quantity = existingProduct?.quantity ?? 1;
  const finalRegularPrice = regularPrice * quantity;
  const finalDiscountedPrice = discountedPrice * quantity;

  return (
    <>
      <div className="flex items-center gap-4">
        {/* Displaying Discounted Price */}
        {discountPercentage > 0 && (
          <div className="text-red-500 font-bold">
            <PriceFormat amount={finalDiscountedPrice} />
          </div>
        )}

        {/* Regular Price (strikethrough if discount is present) */}
        {discountPercentage > 0 && (
          <div className="text-gray-500 line-through font-normal">
            <PriceFormat amount={finalRegularPrice} />
          </div>
        )}

        {/* Displaying Discount Percentage */}
        {discountPercentage > 0 && (
          <div className="text-red-500 text-sm">
            {discountPercentage}% OFF
          </div>
        )}
      </div>

      {/* Add to Cart or Quantity Control */}
      {existingProduct ? (
        <div className="flex self-start items-center gap-2 py-2 mb-2">
          <button
            disabled={(existingProduct?.quantity ?? 0) <= 1}  // Default to 0 if quantity is undefined or null
            onClick={handleMinus}
            className="bg-[#f7f7f7] text-black p-2 border border-gray-200 hover:border-skyColor rounded-full text-sm hover:bg-white duration-300 disabled:text-gray-300 disabled:hover:bg-[#f7f7f7] disabled:hover:border-gray-200 disabled:cursor-not-allowed"
          >
            <FaMinus />
          </button>
          <p className="text-base font-semibold w-10 text-center">
            {existingProduct?.quantity}
          </p>
          <button
            onClick={handleAddToCart}
            className="bg-[#f7f7f7] text-black p-2 border border-gray-200 hover:border-skyColor rounded-full text-sm hover:bg-white duration-300 cursor-pointer"
          >
            <FaPlus />
          </button>
        </div>
      ) : (
        <button
          onClick={handleAddToCart}
          className={twMerge(
            "bg-transparent border w-full border-skyColor text-black rounded-full py-2 hover:bg-skyColor hover:text-white duration-300 my-2 text-sm",
            className
          )}
        >
          Add to cart
        </button>
      )}
    </>
  );
};

export default AddToCartButton;
