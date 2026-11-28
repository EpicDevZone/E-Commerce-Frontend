function formatQuery(filter) {
  if (!filter) return "";

  const parsedFilter = JSON.parse(filter);
  const params = new URLSearchParams();

  Object.entries(parsedFilter).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.set(
        key,
        typeof value === "object" ? JSON.stringify(value) : String(value),
      );
    }
  });

  return params.toString();
}

export default formatQuery;