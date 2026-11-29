function readSort(sort) {
  try {
    return typeof sort === "string" ? JSON.parse(sort) : sort;
  } catch {
    return {};
  }
}

export default function filterProducts(products, filters) {
  const brands = String(filters.brands || "")
    .split(",")
    .map((brand) => brand.trim().toLowerCase())
    .filter(Boolean);
  const search = String(filters.name || "").trim().toLowerCase();
  const min = filters.min === "" || filters.min == null ? null : Number(filters.min);
  const max = filters.max === "" || filters.max == null ? null : Number(filters.max);

  const result = products.filter((product) => {
    const category = product.category?.name ?? product.category ?? "";
    const brand = product.brand?.name ?? product.brand ?? "";
    const name = String(product.name || "").toLowerCase();
    const price = Number(product.price);

    return (
      (!filters.category || String(category).toLowerCase() === filters.category.toLowerCase()) &&
      (!brands.length || brands.includes(String(brand).toLowerCase())) &&
      (!search || name.includes(search)) &&
      (min === null || price >= min) &&
      (max === null || price <= max)
    );
  });

  const [[field, direction] = []] = Object.entries(readSort(filters.sort));
  if (field) {
    result.sort((a, b) => {
      const left = a[field];
      const right = b[field];
      if (field === "createdAt") {
        return (new Date(left) - new Date(right)) * direction;
      }
      if (typeof left === "string") {
        return left.localeCompare(right) * direction;
      }
      return (Number(left) - Number(right)) * direction;
    });
  }

  return result.slice(0, Number(filters.limit) || 10);
}
