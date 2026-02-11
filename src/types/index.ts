/**
 * Property Types & Interfaces
 * Real estate domain models with strict typing
 */

export type PropertyType = 'single-family' | 'condo' | 'townhouse' | 'multi-family' | 'land' | 'luxury-estate';
export type PropertyStatus = 'active' | 'pending' | 'sold' | 'off-market';
export type TransactionType = 'sale' | 'rent' | 'lease';

export interface PropertyLocation {
  address: string;
  city: string;
  state: string;
  zipCode: string;
  neighborhood: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface PropertyFeatures {
  bedrooms: number;
  bathrooms: number;
  squareFeet: number;
  lotSize?: number;
  yearBuilt: number;
  parkingSpaces?: number;
  stories?: number;
  hasPool?: boolean;
  hasGym?: boolean;
  hasElevator?: boolean;
  hasConcierge?: boolean;
}

export interface PropertyFinancials {
  price: number;
  pricePerSqFt: number;
  estimatedPayment?: number;
  hoaFees?: number;
  propertyTax?: number;
  insurance?: number;
}

export interface PropertyMedia {
  images: string[];
  virtualTourUrl?: string;
  videoUrl?: string;
  floorPlanUrl?: string;
}

export interface Property {
  id: string;
  title: string;
  description: string;
  type: PropertyType;
  status: PropertyStatus;
  transactionType: TransactionType;
  location: PropertyLocation;
  features: PropertyFeatures;
  financials: PropertyFinancials;
  media: PropertyMedia;
  amenities: string[];
  tags: string[];
  mlsNumber: string;
  listedDate: Date;
  agentId: string;
  viewCount: number;
  savedCount: number;
  featured?: boolean;
}

/**
 * Agent Types
 */
export interface Agent {
  id: string;
  name: string;
  title: string;
  specialty: string[];
  location: string;
  photoUrl: string;
  rating: number;
  reviewCount: number;
  transactionCount: number;
  yearsExperience: number;
  bio: string;
  phone: string;
  email: string;
  languages: string[];
  certifications: string[];
}

/**
 * Search & Filter Types
 */
export interface SearchFilters {
  query?: string;
  propertyTypes?: PropertyType[];
  transactionType?: TransactionType;
  priceRange?: [number, number];
  bedrooms?: number[];
  bathrooms?: number[];
  squareFeetRange?: [number, number];
  amenities?: string[];
  neighborhoods?: string[];
  status?: PropertyStatus[];
}

export interface SearchResults {
  properties: Property[];
  totalCount: number;
  facets: {
    propertyTypes: Record<PropertyType, number>;
    neighborhoods: Record<string, number>;
    priceRanges: Record<string, number>;
  };
}

/**
 * User & Lead Types
 */
export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  photoUrl?: string;
  role: 'buyer' | 'seller' | 'renter' | 'agent' | 'admin';
  preferences?: SearchFilters;
  savedProperties: string[];
  viewHistory: string[];
}

export interface LeadFormData {
  intent: 'buy' | 'rent' | 'invest' | 'sell';
  budget?: [number, number];
  timeline: 'immediate' | '1-3-months' | '3-6-months' | '6-12-months' | 'exploring';
  preApproved?: boolean;
  workingWithAgent?: boolean;
  name: string;
  email: string;
  phone: string;
  message?: string;
  propertyId?: string;
}

/**
 * UI State Types
 */
export type ViewMode = 'grid' | 'list' | 'map';
export type SortOption = 'newest' | 'price-high' | 'price-low' | 'featured' | 'popular';

export interface UIState {
  viewMode: ViewMode;
  sortBy: SortOption;
  isFilterDrawerOpen: boolean;
  selectedPropertyId?: string;
}
