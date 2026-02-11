import { useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useAppStore } from '@/lib/store/appStore';
import { neighborhoods } from '@/lib/data/mockData';
import { formatCurrency } from '@/lib/utils';

interface PropertyFiltersProps {
  onSearch: (query: string) => void;
  searchQuery: string;
}

export function PropertyFilters({ onSearch, searchQuery }: PropertyFiltersProps) {
  const [showFilters, setShowFilters] = useState(false);
  const { searchFilters, updateSearchFilters, resetSearchFilters } = useAppStore();
  
  const propertyTypes = ['Single Family', 'Condo', 'Townhouse', 'Multi-Family', 'Estate', 'Land'];
  
  const handlePriceChange = (type: 'min' | 'max', value: string) => {
    const numValue = parseInt(value) || 0;
    if (type === 'min') {
      updateSearchFilters({ priceMin: numValue });
    } else {
      updateSearchFilters({ priceMax: numValue });
    }
  };
  
  const togglePropertyType = (type: string) => {
    const current = searchFilters.propertyTypes;
    if (current.includes(type)) {
      updateSearchFilters({ propertyTypes: current.filter(t => t !== type) });
    } else {
      updateSearchFilters({ propertyTypes: [...current, type] });
    }
  };
  
  const toggleNeighborhood = (neighborhood: string) => {
    const current = searchFilters.neighborhoods;
    if (current.includes(neighborhood)) {
      updateSearchFilters({ neighborhoods: current.filter(n => n !== neighborhood) });
    } else {
      updateSearchFilters({ neighborhoods: [...current, neighborhood] });
    }
  };
  
  const activeFilterCount = 
    searchFilters.propertyTypes.length +
    searchFilters.neighborhoods.length +
    (searchFilters.bedrooms > 0 ? 1 : 0) +
    (searchFilters.bathrooms > 0 ? 1 : 0);
  
  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="flex gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search by address, neighborhood, or city..."
            value={searchQuery}
            onChange={(e) => onSearch(e.target.value)}
            className="pl-11"
          />
        </div>
        
        <Button
          variant={showFilters ? 'accent' : 'outline'}
          onClick={() => setShowFilters(!showFilters)}
          className="relative"
        >
          <SlidersHorizontal className="w-5 h-5" />
          Filters
          {activeFilterCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-accent-foreground text-xs rounded-full flex items-center justify-center">
              {activeFilterCount}
            </span>
          )}
        </Button>
      </div>
      
      {/* Filter Panel */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="bg-card rounded-lg border border-border p-6 space-y-6">
              {/* Price Range */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-medium">Price Range</label>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Input
                    type="number"
                    placeholder="Min Price"
                    value={searchFilters.priceMin || ''}
                    onChange={(e) => handlePriceChange('min', e.target.value)}
                  />
                  <Input
                    type="number"
                    placeholder="Max Price"
                    value={searchFilters.priceMax || ''}
                    onChange={(e) => handlePriceChange('max', e.target.value)}
                  />
                </div>
                <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
                  <span>{formatCurrency(searchFilters.priceMin)}</span>
                  <span>{formatCurrency(searchFilters.priceMax)}</span>
                </div>
              </div>
              
              {/* Bedrooms & Bathrooms */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-3 block">Bedrooms</label>
                  <div className="flex gap-2">
                    {[0, 1, 2, 3, 4, 5].map(num => (
                      <button
                        key={num}
                        onClick={() => updateSearchFilters({ bedrooms: num })}
                        className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                          searchFilters.bedrooms === num
                            ? 'bg-accent text-accent-foreground'
                            : 'bg-muted text-muted-foreground hover:bg-muted/80'
                        }`}
                      >
                        {num === 0 ? 'Any' : num === 5 ? '5+' : num}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium mb-3 block">Bathrooms</label>
                  <div className="flex gap-2">
                    {[0, 1, 2, 3, 4].map(num => (
                      <button
                        key={num}
                        onClick={() => updateSearchFilters({ bathrooms: num })}
                        className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                          searchFilters.bathrooms === num
                            ? 'bg-accent text-accent-foreground'
                            : 'bg-muted text-muted-foreground hover:bg-muted/80'
                        }`}
                      >
                        {num === 0 ? 'Any' : num === 4 ? '4+' : num}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Property Types */}
              <div>
                <label className="text-sm font-medium mb-3 block">Property Type</label>
                <div className="flex flex-wrap gap-2">
                  {propertyTypes.map(type => (
                    <button
                      key={type}
                      onClick={() => togglePropertyType(type)}
                      className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                        searchFilters.propertyTypes.includes(type)
                          ? 'bg-accent text-accent-foreground'
                          : 'bg-muted text-muted-foreground hover:bg-muted/80'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Neighborhoods */}
              <div>
                <label className="text-sm font-medium mb-3 block">Neighborhood</label>
                <div className="flex flex-wrap gap-2">
                  {neighborhoods.map(neighborhood => (
                    <button
                      key={neighborhood}
                      onClick={() => toggleNeighborhood(neighborhood)}
                      className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                        searchFilters.neighborhoods.includes(neighborhood)
                          ? 'bg-accent text-accent-foreground'
                          : 'bg-muted text-muted-foreground hover:bg-muted/80'
                      }`}
                    >
                      {neighborhood}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <Button
                  variant="ghost"
                  onClick={() => {
                    resetSearchFilters();
                    onSearch('');
                  }}
                >
                  <X className="w-4 h-4" />
                  Clear All
                </Button>
                
                <Button
                  variant="accent"
                  onClick={() => setShowFilters(false)}
                >
                  Apply Filters
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
