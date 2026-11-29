"use client";

import { useRouter } from "next/navigation";
import { DEFAULT_PRODUCT_FILTER, filterUrl, parseFilter } from "@/utils/queryFormatter";

const sorts = [
  ["Latest", { createdAt: -1 }],
  ["Name: A - Z", { name: 1 }],
  ["Name: Z - A", { name: -1 }],
  ["Price: Low - High", { price: 1 }],
  ["Price: High - Low", { price: -1 }],
];

const ProductSort = ({ initialFilter }) => {
  const router = useRouter();
  const filters = { ...DEFAULT_PRODUCT_FILTER, ...parseFilter(initialFilter) };
  const sortValue = typeof filters.sort === "string"
    ? filters.sort
    : JSON.stringify(filters.sort);

  function sortProducts(sort) {
    router.push(filterUrl({ ...filters, sort }));
  }

  return (
    <select
      value={sortValue}
      onChange={(event) => sortProducts(event.target.value)}
      className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
    >
      {sorts.map(([label, value]) => (
        <option key={label} value={JSON.stringify(value)}>
          Sort by: {label}
        </option>
      ))}
    </select>
  );
};

export default ProductSort;
