import { getProducts } from "@/api/products";
import React from "react";
import ProductCard from "../products/_components/ProductCard";
import Link from "next/link";
import { PRODUCTS_ROUTE } from "@/constants/routes";

const Featured = async () => {
  let products = [];

  try {
    const result = await getProducts({
      filter: JSON.stringify({ limit: 4 }),
    });
    products = Array.isArray(result) ? result : [];
  } catch (error) {
    console.error("Unable to load featured products:", error);
  }

  return (
    <section
      id="clothes"
      className="bg-gradient-to-b from-slate-50 to-white py-20 dark:from-gray-950 dark:to-gray-900 dark:text-white"
    >
      <div className="container mx-auto px-4">
        <h2 className="text-center text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Featured Products
        </h2>
        <p className="mx-auto max-w-2xl py-3 text-center leading-7 text-slate-500 dark:text-gray-400">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae
          rerum quas distinctio vitae id est ex provident nam quam omnis?
        </p>
        <div className="grid grid-cols-1 gap-6 py-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
        {products.length === 0 && (
          <p className="py-6 text-center text-slate-500 dark:text-gray-400">
            Featured products are temporarily unavailable.
          </p>
        )}
        <div className="flex justify-center">
          <Link
            href={PRODUCTS_ROUTE}
            className="rounded-xl border border-primary/30 bg-white px-8 py-3 font-semibold text-primary shadow-sm transition hover:-translate-y-0.5 hover:border-primary hover:shadow-md dark:bg-gray-800"
          >
            View all →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Featured;
