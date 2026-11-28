import { getProducts } from "@/api/products";
import ProductCard from "../products/_components/ProductCard";

const Premium = async () => {
  let products = [];

  try {
    const result = await getProducts({
      filter: JSON.stringify({ limit: 4, category: "Smartphones" }),
    });
    products = Array.isArray(result) ? result : [];
  } catch (error) {
    console.error("Unable to load premium smartphones:", error);
  }

  return (
    <section id="smartphones" className="py-20 dark:bg-gray-900 dark:text-white">
      <div className="container mx-auto px-4">
        <p className="mb-2 text-center text-sm font-bold uppercase tracking-[0.18em] text-primary">
          Handpicked for you
        </p>
        <h2 className="text-center text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Premium Smartphones
        </h2>
        <p className="mx-auto max-w-2xl py-3 text-center leading-7 text-slate-500 dark:text-gray-400">
          Explore powerful devices chosen for their performance, design, and everyday value.
        </p>
        <div className="grid grid-cols-1 gap-6 py-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
        {products.length === 0 && (
          <p className="py-6 text-center text-slate-500 dark:text-gray-400">
            Smartphones are temporarily unavailable.
          </p>
        )}
      </div>
    </section>
  );
};

export default Premium;
