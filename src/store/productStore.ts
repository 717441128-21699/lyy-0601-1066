import { create } from 'zustand';
import type { Product, FilterOptions } from '@/types';
import { mockProducts } from '@/data/products';

interface ProductState {
  products: Product[];
  filteredProducts: Product[];
  currentProduct: Product | null;
  compareList: Product[];
  filters: FilterOptions;
  setCurrentProduct: (product: Product | null) => void;
  toggleFavorite: (id: string) => void;
  toggleCompare: (product: Product) => void;
  clearCompare: () => void;
  setFilters: (filters: FilterOptions) => void;
  applyFilters: () => void;
  getFavorites: () => Product[];
}

export const useProductStore = create<ProductState>((set, get) => ({
  products: mockProducts,
  filteredProducts: mockProducts,
  currentProduct: null,
  compareList: [],
  filters: {},

  setCurrentProduct: (product) => set({ currentProduct: product }),

  toggleFavorite: (id) => {
    set((state) => ({
      products: state.products.map((p) =>
        p.id === id ? { ...p, isFavorite: !p.isFavorite } : p
      ),
      filteredProducts: state.filteredProducts.map((p) =>
        p.id === id ? { ...p, isFavorite: !p.isFavorite } : p
      ),
    }));
  },

  toggleCompare: (product) => {
    set((state) => {
      const exists = state.compareList.find((p) => p.id === product.id);
      if (exists) {
        return {
          compareList: state.compareList.filter((p) => p.id !== product.id),
        };
      }
      if (state.compareList.length >= 3) {
        return state;
      }
      return {
        compareList: [...state.compareList, product],
      };
    });
  },

  clearCompare: () => set({ compareList: [] }),

  setFilters: (filters) => {
    set({ filters });
    get().applyFilters();
  },

  applyFilters: () => {
    const { products, filters } = get();
    let filtered = [...products];

    if (filters.industry && filters.industry !== '全部') {
      filtered = filtered.filter((p) => p.industry === filters.industry);
    }
    if (filters.region && filters.region !== '全部') {
      filtered = filtered.filter((p) => p.region === filters.region);
    }
    if (filters.timeliness && filters.timeliness !== '全部') {
      filtered = filtered.filter((p) => p.timeliness === filters.timeliness);
    }
    if (filters.search) {
      const keyword = filters.search.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(keyword) ||
          p.description.toLowerCase().includes(keyword) ||
          p.provider.toLowerCase().includes(keyword)
      );
    }

    set({ filteredProducts: filtered });
  },

  getFavorites: () => {
    return get().products.filter((p) => p.isFavorite);
  },
}));
