import { create } from "zustand";
import { devtools } from "zustand/middleware";

const useFilterStore = create(
  devtools(
    (set) => ({
      showFilter: false,
      toggleFilter: (showFilter) => set({ showFilter }),
    }),
    {
      name: "zustand:filter-storage",
    },
  ),
);

export default useFilterStore;
