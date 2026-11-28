"use client";

import useCartStore from "@/stores/cartStore";
import { toast } from "react-toastify";

const AddToCart = ({ product }) => {
  const { addToCart } = useCartStore.getState();

  function addProductToCart() {
    addToCart(product);

    toast.info(`${product.name} added to cart.`);
  }

  return (
    <button
      onClick={addProductToCart}
      className="w-full rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      Add to Cart
    </button>
  );
};

export default AddToCart;
