import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SearchFilters {
  priceMin: number;
  priceMax: number;
  bedrooms: number;
  bathrooms: number;
  propertyTypes: string[];
  neighborhoods: string[];
  sqftMin: number;
  sqftMax: number;
}

interface AppState {
  // Favorites
  favorites: string[];
  addFavorite: (propertyId: string) => void;
  removeFavorite: (propertyId: string) => void;
  isFavorite: (propertyId: string) => boolean;
  
  // Search filters
  searchFilters: SearchFilters;
  updateSearchFilters: (filters: Partial<SearchFilters>) => void;
  resetSearchFilters: () => void;
  
  // UI state
  viewMode: 'grid' | 'list' | 'map';
  setViewMode: (mode: 'grid' | 'list' | 'map') => void;
  
  // Recently viewed
  recentlyViewed: string[];
  addRecentlyViewed: (propertyId: string) => void;
}

const defaultFilters: SearchFilters = {
  priceMin: 0,
  priceMax: 50000000,
  bedrooms: 0,
  bathrooms: 0,
  propertyTypes: [],
  neighborhoods: [],
  sqftMin: 0,
  sqftMax: 20000,
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      favorites: [],
      addFavorite: (propertyId) => 
        set((state) => ({ 
          favorites: [...state.favorites, propertyId] 
        })),
      removeFavorite: (propertyId) => 
        set((state) => ({ 
          favorites: state.favorites.filter(id => id !== propertyId) 
        })),
      isFavorite: (propertyId) => get().favorites.includes(propertyId),
      
      searchFilters: defaultFilters,
      updateSearchFilters: (filters) => 
        set((state) => ({ 
          searchFilters: { ...state.searchFilters, ...filters } 
        })),
      resetSearchFilters: () => set({ searchFilters: defaultFilters }),
      
      viewMode: 'grid',
      setViewMode: (mode) => set({ viewMode: mode }),
      
      recentlyViewed: [],
      addRecentlyViewed: (propertyId) => 
        set((state) => {
          const filtered = state.recentlyViewed.filter(id => id !== propertyId);
          return { 
            recentlyViewed: [propertyId, ...filtered].slice(0, 10) 
          };
        }),
    }),
    {
      name: 'luxestate-storage',
    }
  )
);
