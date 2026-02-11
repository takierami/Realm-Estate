import { motion } from 'motion/react';
import { Search, SlidersHorizontal, Grid3x3, List, Map, X } from 'lucide-react';
import { useState, useMemo } from 'react';
import { PropertyCard } from './PropertyCard';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Drawer } from './ui/Drawer';
import { useSearchStore, useUIStore } from '@/lib/store';
import { searchProperties } from '@/lib/data';
import type { PropertyType, SortOption } from '@/types';

const PROPERTY_TYPES: { value: PropertyType; label: string }[] = [
  { value: 'single-family', label: 'Single Family' },
  { value: 'condo', label: 'Condo' },
  { value: 'townhouse', label: 'Townhouse' },
  { value: 'multi-family', label: 'Multi Family' },
  { value: 'luxury-estate', label: 'Luxury Estate' },
];

const PRICE_RANGES = [
  { label: 'Under $500K', value: [0, 500000] },
  { label: '$500K - $1M', value: [500000, 1000000] },
  { label: '$1M - $2M', value: [1000000, 2000000] },
  { label: '$2M - $5M', value: [2000000, 5000000] },
  { label: '$5M - $10M', value: [5000000, 10000000] },
  { label: '$10M+', value: [10000000, 100000000] },
];

const BEDROOMS = [1, 2, 3, 4, 5, 6];
const BATHROOMS = [1, 2, 3, 4, 5, 6];

export function PropertyGrid() {
  const { query, filters, setQuery, updateFilters, clearFilters } = useSearchStore();
  const { viewMode, setViewMode, sortBy, setSortBy, isFilterDrawerOpen, toggleFilterDrawer } = useUIStore();
  const [localQuery, setLocalQuery] = useState(query);

  // Search properties with filters
  const results = useMemo(() => {
    let properties = searchProperties(query, filters);

    // Sort
    switch (sortBy) {
      case 'newest':
        properties.sort((a, b) => b.listedDate.getTime() - a.listedDate.getTime());
        break;
      case 'price-high':
        properties.sort((a, b) => b.financials.price - a.financials.price);
        break;
      case 'price-low':
        properties.sort((a, b) => a.financials.price - b.financials.price);
        break;
      case 'featured':
        properties.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
      case 'popular':
        properties.sort((a, b) => b.viewCount - a.viewCount);
        break;
    }

    return properties;
  }, [query, filters, sortBy]);

  const handleSearch = () => {
    setQuery(localQuery);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (filters.propertyTypes?.length) count++;
    if (filters.priceRange) count++;
    if (filters.bedrooms?.length) count++;
    if (filters.bathrooms?.length) count++;
    return count;
  }, [filters]);

  return (
    <section className="py-16">
      <div className="container-default">
        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Input
                type="text"
                placeholder="Search by location, property type, or keyword..."
                value={localQuery}
                onChange={(e) => setLocalQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                icon={<Search className="w-5 h-5" />}
                className="pr-24"
              />
              {localQuery && (
                <button
                  onClick={() => {
                    setLocalQuery('');
                    setQuery('');
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-[var(--color-mist)] rounded-full"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <Button onClick={handleSearch} size="md" variant="primary">
              Search
            </Button>
          </div>
        </motion.div>

        {/* Toolbar */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
          {/* Results Count & Filters */}
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-semibold">
              {results.length} Properties
            </h2>
            <Button
              variant="outline"
              size="sm"
              onClick={toggleFilterDrawer}
              className="relative"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
              {activeFiltersCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[var(--color-gold)] text-[var(--color-obsidian)] text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {activeFiltersCount}
                </span>
              )}
            </Button>
          </div>

          {/* View Mode & Sort */}
          <div className="flex items-center gap-4">
            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="px-4 py-2 border border-[var(--color-border)] bg-white text-[var(--color-obsidian)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="price-high">Price: High to Low</option>
              <option value="price-low">Price: Low to High</option>
              <option value="popular">Most Popular</option>
            </select>

            {/* View Mode */}
            <div className="hidden md:flex items-center border border-[var(--color-border)]">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 ${
                  viewMode === 'grid'
                    ? 'bg-[var(--color-obsidian)] text-white'
                    : 'bg-white text-[var(--color-obsidian)] hover:bg-[var(--color-mist)]'
                }`}
                aria-label="Grid view"
              >
                <Grid3x3 className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 ${
                  viewMode === 'list'
                    ? 'bg-[var(--color-obsidian)] text-white'
                    : 'bg-white text-[var(--color-obsidian)] hover:bg-[var(--color-mist)]'
                }`}
                aria-label="List view"
              >
                <List className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('map')}
                className={`p-2 ${
                  viewMode === 'map'
                    ? 'bg-[var(--color-obsidian)] text-white'
                    : 'bg-white text-[var(--color-obsidian)] hover:bg-[var(--color-mist)]'
                }`}
                aria-label="Map view"
              >
                <Map className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Active Filters */}
        {activeFiltersCount > 0 && (
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="text-sm text-[var(--color-muted)]">Active filters:</span>
            {filters.propertyTypes?.map((type) => (
              <FilterChip
                key={type}
                label={PROPERTY_TYPES.find((t) => t.value === type)?.label || type}
                onRemove={() => {
                  updateFilters({
                    propertyTypes: filters.propertyTypes?.filter((t) => t !== type),
                  });
                }}
              />
            ))}
            {filters.priceRange && (
              <FilterChip
                label={`$${filters.priceRange[0] / 1000}K - $${filters.priceRange[1] / 1000}K`}
                onRemove={() => updateFilters({ priceRange: undefined })}
              />
            )}
            {filters.bedrooms?.map((bed) => (
              <FilterChip
                key={bed}
                label={`${bed} Beds`}
                onRemove={() => {
                  updateFilters({
                    bedrooms: filters.bedrooms?.filter((b) => b !== bed),
                  });
                }}
              />
            ))}
            {filters.bathrooms?.map((bath) => (
              <FilterChip
                key={bath}
                label={`${bath} Baths`}
                onRemove={() => {
                  updateFilters({
                    bathrooms: filters.bathrooms?.filter((b) => b !== bath),
                  });
                }}
              />
            ))}
            <button
              onClick={clearFilters}
              className="text-sm text-[var(--color-gold)] hover:underline"
            >
              Clear all
            </button>
          </div>
        )}

        {/* Property Grid */}
        {results.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {results.map((property, index) => (
              <PropertyCard key={property.id} property={property} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-xl text-[var(--color-muted)] mb-4">
              No properties found matching your criteria
            </p>
            <Button variant="outline" onClick={clearFilters}>
              Clear Filters
            </Button>
          </div>
        )}
      </div>

      {/* Filter Drawer */}
      <Drawer
        isOpen={isFilterDrawerOpen}
        onClose={toggleFilterDrawer}
        title="Filter Properties"
      >
        <div className="space-y-8">
          {/* Property Type */}
          <div>
            <h3 className="font-semibold mb-4">Property Type</h3>
            <div className="space-y-2">
              {PROPERTY_TYPES.map((type) => (
                <label key={type.value} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.propertyTypes?.includes(type.value)}
                    onChange={(e) => {
                      const current = filters.propertyTypes || [];
                      updateFilters({
                        propertyTypes: e.target.checked
                          ? [...current, type.value]
                          : current.filter((t) => t !== type.value),
                      });
                    }}
                    className="w-5 h-5 border-2 border-[var(--color-border)] checked:bg-[var(--color-gold)]"
                  />
                  <span>{type.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div>
            <h3 className="font-semibold mb-4">Price Range</h3>
            <div className="space-y-2">
              {PRICE_RANGES.map((range) => (
                <label key={range.label} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="priceRange"
                    checked={
                      filters.priceRange?.[0] === range.value[0] &&
                      filters.priceRange?.[1] === range.value[1]
                    }
                    onChange={() => {
                      updateFilters({ priceRange: range.value as [number, number] });
                    }}
                    className="w-5 h-5 border-2 border-[var(--color-border)]"
                  />
                  <span>{range.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Bedrooms */}
          <div>
            <h3 className="font-semibold mb-4">Bedrooms</h3>
            <div className="grid grid-cols-3 gap-2">
              {BEDROOMS.map((num) => (
                <button
                  key={num}
                  onClick={() => {
                    const current = filters.bedrooms || [];
                    updateFilters({
                      bedrooms: current.includes(num)
                        ? current.filter((b) => b !== num)
                        : [...current, num],
                    });
                  }}
                  className={`py-2 px-4 border transition-colors ${
                    filters.bedrooms?.includes(num)
                      ? 'bg-[var(--color-obsidian)] text-white border-[var(--color-obsidian)]'
                      : 'bg-white text-[var(--color-obsidian)] border-[var(--color-border)] hover:border-[var(--color-obsidian)]'
                  }`}
                >
                  {num}+
                </button>
              ))}
            </div>
          </div>

          {/* Bathrooms */}
          <div>
            <h3 className="font-semibold mb-4">Bathrooms</h3>
            <div className="grid grid-cols-3 gap-2">
              {BATHROOMS.map((num) => (
                <button
                  key={num}
                  onClick={() => {
                    const current = filters.bathrooms || [];
                    updateFilters({
                      bathrooms: current.includes(num)
                        ? current.filter((b) => b !== num)
                        : [...current, num],
                    });
                  }}
                  className={`py-2 px-4 border transition-colors ${
                    filters.bathrooms?.includes(num)
                      ? 'bg-[var(--color-obsidian)] text-white border-[var(--color-obsidian)]'
                      : 'bg-white text-[var(--color-obsidian)] border-[var(--color-border)] hover:border-[var(--color-obsidian)]'
                  }`}
                >
                  {num}+
                </button>
              ))}
            </div>
          </div>

          {/* Apply Button */}
          <Button variant="accent" className="w-full" onClick={toggleFilterDrawer}>
            Apply Filters
          </Button>
        </div>
      </Drawer>
    </section>
  );
}

function FilterChip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--color-obsidian)] text-white text-sm"
    >
      {label}
      <button
        onClick={onRemove}
        className="hover:text-[var(--color-gold)] transition-colors"
        aria-label={`Remove ${label} filter`}
      >
        <X className="w-3 h-3" />
      </button>
    </motion.span>
  );
}
