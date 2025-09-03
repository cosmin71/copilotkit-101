import { create } from "zustand";

type FilterState = {
  filters: Record<string, boolean>;
  setFilter: (name: string, value: boolean) => void;
};

export const useFilterStore = create<FilterState>((set) => ({
  filters: {
    romania: false,
    spain: false,
    india: false,
    usa: false,
    canda: false,
    japan: false,
    mexic: false,
    australia: false,
    china: false,
  },

  setFilter: (name, value) =>
    set((state) => {
      const normalized = name.toLowerCase();
      if (!(normalized in state.filters)) {
        console.warn(`Unknown filter: ${name}`);
        return state;
      }
      return {
        filters: {
          ...state.filters,
          [normalized]: value,
        },
      };
    }),
}));
