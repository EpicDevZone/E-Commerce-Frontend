import ProductCard from "./_components/ProductCard";
import { getBrands, getCategories, getProducts } from "@/api/products";
import ProductFilter from "./_components/ProductFilter";
import ProductSort from "./_components/ProductSort";
import ProductLimit from "./_components/ProductLimit";
import FilterButton from "./_components/FilterButton";
import filterProducts from "@/utils/filterProducts";
import { DEFAULT_PRODUCT_FILTER, parseFilter } from "@/utils/queryFormatter";

export const metadata = {
  title: "Products",
  description: "Electroshop products page",
};

async function ProductsPage({ searchParams }) {
  const query = await searchParams;

  const filters = { ...DEFAULT_PRODUCT_FILTER, ...parseFilter(query) };
  const [allProducts, categories, brands] = await Promise.all([
    getProducts({ ...filters, limit: 100 }),
    getCategories(),
    getBrands(),
  ]);
  const products = filterProducts(allProducts, filters);

  return (
    <section
      id="clothes"
      className="py-16 bg-primary/5 dark:bg-gray-950 dark:text-white"
    >
      <div className="container mx-auto px-4">
        <div className="items-center grid grid-cols-1 gap-2 md:grid-cols-[1fr_auto_auto_auto]">
          <h2 className="text-3xl font-semibold">Popular Products</h2>
          <ProductSort initialFilter={query} />
          <ProductLimit initialFilter={query} />
          <FilterButton />
        </div>
        <ProductFilter
          categories={categories}
          brands={brands}
          initialFilter={query}
        />
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 py-8">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProductsPage;
