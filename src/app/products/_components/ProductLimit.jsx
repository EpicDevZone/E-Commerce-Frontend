"use client";

import { useRouter } from "next/navigation";
import { DEFAULT_PRODUCT_FILTER, filterUrl, parseFilter } from "@/utils/queryFormatter";

const ProductLimit = ({ initialFilter }) => {
  const router = useRouter();
  const filters = { ...DEFAULT_PRODUCT_FILTER, ...parseFilter(initialFilter) };

  function limitProducts(limit) {
    router.push(filterUrl({ ...filters, limit }));
  }

  return (
    <select
      value={filters.limit}
      onChange={(event) => limitProducts(event.target.value)}
      className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
    >
      <option value="10">Limit: 10</option>
      <option value="20">Limit: 20</option>
      <option value="50">Limit: 50</option>
      <option value="100">Limit: 100</option>
    </select>
  );
};

export default ProductLimit;
