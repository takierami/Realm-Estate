import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ViewMode, SortOption, SearchFilters } from '@/types';

/**
 * Global UI state store
 */
interface UIStore {
  viewMode: ViewMode;
  sortBy: SortOption;
  isFilterDrawerOpen: boolean;
  isMobileMenuOpen: boolean;
  setViewMode: (mode: ViewMode) => void;
  setSortBy: (sort: SortOption) => void;
  toggleFilterDrawer: () => void;
  toggleMobileMenu: () => void;
}

export const useUIStore = create<UIStore>((set) => ({
  viewMode: 'grid',
  sortBy: 'featured',
  isFilterDrawerOpen: false,
  isMobileMenuOpen: false,
  setViewMode: (mode) => set({ viewMode: mode }),
  setSortBy: (sort) => set({ sortBy: sort }),
  toggleFilterDrawer: () => set((state) => ({ isFilterDrawerOpen: !state.isFilterDrawerOpen })),
  toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
}));

/**
 * Search and filter state store
 */
interface SearchStore {
  query: string;
  filters: SearchFilters;
  setQuery: (query: string) => void;
  updateFilters: (filters: Partial<SearchFilters>) => void;
  clearFilters: () => void;
}

export const useSearchStore = create<SearchStore>((set) => ({
  query: '',
  filters: {},
  setQuery: (query) => set({ query }),
  updateFilters: (newFilters) =>
    set((state) => ({
      filters: { ...state.filters, ...newFilters },
    })),
  clearFilters: () => set({ filters: {} }),
}));

/**
 * User preferences store with persistence
 */
interface UserStore {
  savedProperties: string[];
  viewHistory: string[];
  toggleSavedProperty: (propertyId: string) => void;
  addToViewHistory: (propertyId: string) => void;
  clearViewHistory: () => void;
}

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      savedProperties: [],
      viewHistory: [],
      toggleSavedProperty: (propertyId) =>
        set((state) => ({
          savedProperties: state.savedProperties.includes(propertyId)
            ? state.savedProperties.filter((id) => id !== propertyId)
            : [...state.savedProperties, propertyId],
        })),
      addToViewHistory: (propertyId) =>
        set((state) => ({
          viewHistory: [
            propertyId,
            ...state.viewHistory.filter((id) => id !== propertyId),
          ].slice(0, 50), // Keep last 50
        })),
      clearViewHistory: () => set({ viewHistory: [] }),
    }),
    {
      name: 'luxe-realty-user-store',
    }
  )
);

/**
 * Authentication store with persistence
 */
interface AuthStore {
  user: {
    name: string;
    email: string;
  } | null;
  isAuthenticated: boolean;
  signIn: (name: string, email: string) => void;
  signUp: (name: string, email: string) => void;
  signOut: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      signIn: (name, email) =>
        set({
          user: { name, email },
          isAuthenticated: true,
        }),
      signUp: (name, email) =>
        set({
          user: { name, email },
          isAuthenticated: true,
        }),
      signOut: () =>
        set({
          user: null,
          isAuthenticated: false,
        }),
    }),
    {
      name: 'luxe-realty-auth-store',
    }
  )
);

/**
 * Lead form state store
 */
interface LeadStore {
  currentStep: number;
  formData: Partial<any>;
  setCurrentStep: (step: number) => void;
  updateFormData: (data: Partial<any>) => void;
  resetForm: () => void;
}

export const useLeadStore = create<LeadStore>((set) => ({
  currentStep: 0,
  formData: {},
  setCurrentStep: (step) => set({ currentStep: step }),
  updateFormData: (data) =>
    set((state) => ({
      formData: { ...state.formData, ...data },
    })),
  resetForm: () => set({ currentStep: 0, formData: {} }),
}));