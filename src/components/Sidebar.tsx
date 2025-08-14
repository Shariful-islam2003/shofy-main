import { LuEye } from "react-icons/lu";
import { MdFavoriteBorder, MdFavorite } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { ProductType, StateType } from "../lib/type"; // Adjust the path as necessary
import { useState, useEffect } from "react";
import { addToCart, addToFavorit } from "../store/shofySlice"; // Adjust import based on your project structure

const Sidebar = ({ product }: { product: ProductType }) => {
  const dispatch = useDispatch();
  const { favourite } = useSelector((state: StateType) => state.shofy);
  const [existingProduct, setExistingProduct] = useState<ProductType | null>(null);
  

  useEffect(() => {
    // Find the product in the favourite list to track its status
    const availableProduct = favourite?.find((item) => item?.id === product?.id);
    if (availableProduct) {
      setExistingProduct(availableProduct);
    } else {
      setExistingProduct(null);
    }
  }, [favourite, product]);

  const handleFavorite=()=>{
    dispatch(addToFavorit(product))
  }

  const onAddToCart = () => {
    if (existingProduct) {
      dispatch(addToCart(existingProduct){
        toast.
      });
    } else
  };

  const onView = () => {
    // You can handle the viewing logic here, maybe open a modal or redirect to the product page
    console.log("Viewing product", existingProduct);
  };

  const onWishlist = () => {
    if (existingProduct) {
      dispatch(addToFavorit(existingProduct));
    }
  };

  return (
    <div className="absolute top-4 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-300">
      <button
        onClick={onAddToCart}
        className="p-3 bg-white shadow-md rounded-md hover:bg-gray-100"
      >
        <LuEye size={18} />
      </button>
      <button
        onClick={onView}
        className="p-3 bg-white shadow-md rounded-md hover:bg-gray-100"
      >
        <MdFavoriteBorder size={18} />
      </button>
      <button
        onClick={onWishlist}
        className="p-3 bg-white shadow-md rounded-md hover:bg-gray-100"
      >
        {existingProduct ? (
          <MdFavorite size={18} className="text-sky-500" />
        ) : (
          <MdFavoriteBorder size={18} />
        )}
      </button>
    </div>
  );
};

export default Sidebar;
 