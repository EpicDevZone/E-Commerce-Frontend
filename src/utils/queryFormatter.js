export const DEFAULT_PRODUCT_FILTER = {
  limit: 10,
  sort: JSON.stringify({ createdAt: -1 }),
};

export function parseFilter(query = {}) {
  if (typeof query === "string") {
    try {
      return parseFilter(JSON.parse(query));
    } catch {
      return {};
    }
  }

  if (!query || typeof query !== "object" || Array.isArray(query)) return {};
  if (query.filter) return parseFilter(query.filter);
  return query;
}

export function filterUrl(filter) {
  const params = new URLSearchParams();

  Object.entries(filter).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.set(key, String(value));
    }
  });

  return `?${params.toString()}`;
}

export default function formatQuery(query) {
  return filterUrl(parseFilter(query)).slice(1);
}
