import Image from "next/image";
import Link from "next/link";
import React from "react";
import { ProductType } from "../lib/type";
import ProductPrice from "./ProductPrice";
import AddToCartButton from "./AddToCartButton";
import { FiShoppingCart, FiEye, FiHeart } from "react-icons/fi";

const ProductCard = ({ product }: { product: ProductType }) => {
  const regularPrice = product.price;
  const discountedPrice =
    product.discountPercentage > 0
      ? product.price - (product.price * product.discountPercentage) / 100
      : product.price;

  return (
    <div className="relative border rounded-md border-gray-300 group overflow-hidden flex flex-col h-full bg-white">
      {/* Image Section */}
      <Link
        href={{ pathname: `/products/${product.id}` }}
        className="block w-full h-64 overflow-hidden p-5 relative flex items-center justify-center"
      >
        <Image
          src={product.images?.[0] || "/placeholder.png"}
          alt={product.title || "Product Image"}
          width={500}
          height={500}
          className="w-full h-full object-contain group-hover:scale-110 duration-300"
        />

        {/* Discount Badge */}
        {product.discountPercentage > 0 && (
          <span className="text-xs bg-themeColor text-white/90 absolute top-2 left-2 py-1 px-4 rounded-full">
            {product.discountPercentage}% OFF
          </span>
        )}

        {/* Hover Sidebar Icons */}
        <div className="absolute top-5 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 translate-x-5 group-hover:translate-x-0 transition-all duration-300">
          <button className="p-3 bg-white shadow-md rounded-md hover:bg-sky-500/5 hover:text-sky-500 duration-200">
            <FiShoppingCart size={18} />
          </button>
          <button className="p-3 bg-white shadow-md rounded-md hover:bg-sky-500/5 hover:text-sky-500 duration-200">
            <FiEye size={18} />
          </button>
          <button className="p-3 bg-white shadow-md rounded-md hover:bg-sky-500/5 hover:text-sky-500 duration-200">
            <FiHeart size={18} />
          </button>
        </div>
      </Link>

      {/* Product Info Section */}
      <div className="border-t p-5 flex flex-col justify-between flex-grow">
        <div>
          <p className="text-sm capitalize font-semibold text-gray-500">
            {product.category}
          </p>
          <Link href={{ pathname: `/products/${product.id}` }}>
            <h2 className="font-semibold text-base hover:text-themeColor duration-200">
              {product.title}
            </h2>
          </Link>

          <ProductPrice
             discountedPrice={discountedPrice}
            regularPrice={regularPrice}
            
          />
        </div>

        {/* Add to Cart Button */}
        <div className="mt-4">
          <AddToCartButton product={product} />
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
