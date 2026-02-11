import { useState, useMemo } from 'react';
import { PropertyCard } from '@/components/composite/PropertyCard';
import { PropertyFilters } from '@/components/composite/PropertyFilters';
import { properties } from '@/lib/data/mockData';
import { useAppStore } from '@/lib/store/appStore';
import { Grid, List, Map } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function PropertiesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const { searchFilters, viewMode, setViewMode } = useAppStore();
  
  // Filter properties based on search and filters
  const filteredProperties = useMemo(() => {
    return properties.filter(property => {
      // Text search
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesSearch = 
          property.title.toLowerCase().includes(query) ||
          property.address.toLowerCase().includes(query) ||
          property.neighborhood.toLowerCase().includes(query) ||
          property.city.toLowerCase().includes(query);
        
        if (!matchesSearch) return false;
      }
      
      // Price range
      if (property.price < searchFilters.priceMin || property.price > searchFilters.priceMax) {
        return false;
      }
      
      // Bedrooms
      if (searchFilters.bedrooms > 0 && property.bedrooms < searchFilters.bedrooms) {
        return false;
      }
      
      // Bathrooms
      if (searchFilters.bathrooms > 0 && property.bathrooms < searchFilters.bathrooms) {
        return false;
      }
      
      // Property types
      if (searchFilters.propertyTypes.length > 0 && 
          !searchFilters.propertyTypes.includes(property.type)) {
        return false;
      }
      
      // Neighborhoods
      if (searchFilters.neighborhoods.length > 0 && 
          !searchFilters.neighborhoods.includes(property.neighborhood)) {
        return false;
      }
      
      return true;
    });
  }, [searchQuery, searchFilters]);
  
  const sortedProperties = useMemo(() => {
    return [...filteredProperties].sort((a, b) => {
      // Prioritize 'For Sale' status
      if (a.status === 'For Sale' && b.status !== 'For Sale') return -1;
      if (a.status !== 'For Sale' && b.status === 'For Sale') return 1;
      // Then sort by price (high to low)
      return b.price - a.price;
    });
  }, [filteredProperties]);
  
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-fluid-3xl font-serif mb-3">
            Luxury Properties
          </h1>
          <p className="text-muted-foreground">
            Discover {properties.length} exceptional properties
          </p>
        </div>
        
        {/* Filters */}
        <div className="mb-8">
          <PropertyFilters
            onSearch={setSearchQuery}
            searchQuery={searchQuery}
          />
        </div>
        
        {/* View Mode & Results Count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{sortedProperties.length}</span> properties
          </p>
          
          <div className="flex gap-2">
            <Button
              variant={viewMode === 'grid' ? 'accent' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('grid')}
            >
              <Grid className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'accent' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('list')}
            >
              <List className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === 'map' ? 'accent' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('map')}
            >
              <Map className="w-4 h-4" />
            </Button>
          </div>
        </div>
        
        {/* Properties Grid */}
        {sortedProperties.length > 0 ? (
          <div className={`grid gap-8 ${
            viewMode === 'list' 
              ? 'grid-cols-1' 
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}>
            {sortedProperties.map((property, index) => (
              <PropertyCard key={property.id} property={property} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-20 h-20 mx-auto mb-6 bg-muted rounded-full flex items-center justify-center">
              <Map className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="text-2xl font-semibold mb-2">No Properties Found</h3>
            <p className="text-muted-foreground mb-6">
              Try adjusting your filters or search criteria
            </p>
            <Button
              variant="accent"
              onClick={() => {
                setSearchQuery('');
                useAppStore.getState().resetSearchFilters();
              }}
            >
              Clear All Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
