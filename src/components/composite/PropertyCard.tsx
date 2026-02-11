import { Link } from 'react-router';
import { Heart, Bed, Bath, Maximize, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { Property } from '@/lib/data/mockData';
import { useAppStore } from '@/lib/store/appStore';
import { formatCurrency, formatNumber } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface PropertyCardProps {
  property: Property;
  index?: number;
}

export function PropertyCard({ property, index = 0 }: PropertyCardProps) {
  const { isFavorite, addFavorite, removeFavorite } = useAppStore();
  const favorite = isFavorite(property.id);
  
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (favorite) {
      removeFavorite(property.id);
    } else {
      addFavorite(property.id);
    }
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Link to={`/properties/${property.id}`}>
        <div className="group relative bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          {/* Image Container */}
          <div className="relative aspect-[4/3] overflow-hidden bg-muted">
            <img
              src={property.images[0]}
              alt={property.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              loading="lazy"
            />
            
            {/* Status Badge */}
            <div className="absolute top-4 left-4">
              <span className={cn(
                'px-3 py-1 text-xs font-medium rounded-full backdrop-blur-sm',
                property.status === 'For Sale' && 'bg-accent/90 text-accent-foreground',
                property.status === 'Sold' && 'bg-muted/90 text-muted-foreground',
                property.status === 'Pending' && 'bg-primary/90 text-primary-foreground',
                property.status === 'Coming Soon' && 'bg-secondary/90 text-secondary-foreground'
              )}>
                {property.status}
              </span>
            </div>
            
            {/* Favorite Button */}
            <button
              onClick={handleFavoriteClick}
              className={cn(
                'absolute top-4 right-4 w-10 h-10 rounded-full backdrop-blur-sm',
                'flex items-center justify-center transition-all',
                'hover:scale-110 active:scale-95',
                favorite
                  ? 'bg-accent text-accent-foreground'
                  : 'bg-white/90 text-primary hover:bg-white'
              )}
            >
              <Heart
                className={cn('w-5 h-5', favorite && 'fill-current')}
              />
            </button>
            
            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
          
          {/* Content */}
          <div className="p-5">
            {/* Price */}
            <div className="mb-3">
              <span className="text-2xl font-bold text-accent">
                {formatCurrency(property.price)}
              </span>
            </div>
            
            {/* Title */}
            <h3 className="text-lg font-semibold mb-2 line-clamp-1 group-hover:text-accent transition-colors">
              {property.title}
            </h3>
            
            {/* Location */}
            <div className="flex items-start gap-2 text-muted-foreground mb-4">
              <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <p className="text-sm line-clamp-1">
                {property.address}, {property.neighborhood}, {property.city}
              </p>
            </div>
            
            {/* Property Details */}
            <div className="flex items-center gap-4 pt-4 border-t border-border">
              <div className="flex items-center gap-1.5">
                <Bed className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium">{property.bedrooms} Bed</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Bath className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium">{property.bathrooms} Bath</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Maximize className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium">{formatNumber(property.sqft)} sqft</span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
