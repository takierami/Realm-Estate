import { motion } from 'motion/react';
import { Link } from 'react-router';
import { Heart, Share2, Bed, Bath, Maximize, MapPin } from 'lucide-react';
import { useState } from 'react';
import type { Property } from '@/types';
import { formatCurrency, formatNumber } from '@/lib/utils';
import { useUserStore } from '@/lib/store';
import { useToast } from './ui/Toast';

interface PropertyCardProps {
  property: Property;
  index?: number;
}

export function PropertyCard({ property, index = 0 }: PropertyCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const { savedProperties, toggleSavedProperty } = useUserStore();
  const { showToast } = useToast();
  const isSaved = savedProperties.includes(property.id);

  // Use first image or fallback to stock images
  const propertyImages = [
    'https://images.unsplash.com/photo-1746458258536-b9ee5db20a73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    'https://images.unsplash.com/photo-1707299231603-6c0a93e0f7fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    'https://images.unsplash.com/photo-1642979427252-13d5fd18bb61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    'https://images.unsplash.com/photo-1625579002297-aeebbf69de89?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    'https://images.unsplash.com/photo-1768413292551-10011d6c354e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    'https://images.unsplash.com/photo-1568115286680-d203e08a8be6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
  ];
  
  const imageUrl = propertyImages[index % propertyImages.length];

  const handleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleSavedProperty(property.id);
    showToast({
      title: isSaved ? 'Removed from saved' : 'Added to saved',
      message: property.title,
      type: isSaved ? 'info' : 'success',
    });
  };

  const handleShare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Share functionality
    if (navigator.share) {
      navigator.share({
        title: property.title,
        text: property.description,
        url: `/property/${property.id}`,
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: (index % 12) * 0.05 }}
      className="group"
    >
      <Link
        to={`/property/${property.id}`}
        className="block bg-white overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500"
      >
        {/* Image Container */}
        <div className="relative aspect-[4/3] overflow-hidden bg-[var(--color-mist)]">
          <motion.img
            src={imageUrl}
            alt={property.title}
            className={`w-full h-full object-cover transition-all duration-700 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.6 }}
          />

          {/* Status Badge */}
          {property.status === 'pending' && (
            <div className="absolute top-4 left-4 bg-[var(--color-gold)] text-[var(--color-obsidian)] px-3 py-1 text-xs font-semibold uppercase tracking-wider">
              Pending
            </div>
          )}

          {property.featured && (
            <div className="absolute top-4 left-4 bg-[var(--color-obsidian)] text-[var(--color-alabaster)] px-3 py-1 text-xs font-semibold uppercase tracking-wider">
              Featured
            </div>
          )}

          {/* Action Buttons */}
          <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <motion.button
              onClick={handleSave}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className={`p-2 rounded-full backdrop-blur-sm transition-colors ${
                isSaved
                  ? 'bg-[var(--color-gold)] text-[var(--color-obsidian)]'
                  : 'bg-white/90 text-[var(--color-obsidian)] hover:bg-[var(--color-gold)]'
              }`}
              aria-label={isSaved ? 'Remove from saved' : 'Save property'}
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
            </motion.button>
            <motion.button
              onClick={handleShare}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 bg-white/90 rounded-full hover:bg-[var(--color-gold)] transition-colors backdrop-blur-sm"
              aria-label="Share property"
            >
              <Share2 className="w-4 h-4 text-[var(--color-obsidian)]" />
            </motion.button>
          </div>

          {/* Overlay Info Slide-up */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <p className="text-white text-sm line-clamp-2">
              {property.description}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Price */}
          <div className="flex items-baseline justify-between mb-2">
            <span className="text-3xl font-semibold text-[var(--color-obsidian)]">
              {formatCurrency(property.financials.price, true)}
            </span>
            {property.transactionType === 'rent' && (
              <span className="text-sm text-[var(--color-muted)]">/month</span>
            )}
          </div>

          {/* Title */}
          <h3 className="text-xl font-semibold mb-2 line-clamp-1 group-hover:text-[var(--color-gold)] transition-colors">
            {property.title}
          </h3>

          {/* Location */}
          <div className="flex items-center gap-1 text-[var(--color-muted)] mb-4">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">
              {property.location.neighborhood}, {property.location.city}
            </span>
          </div>

          {/* Features */}
          <div className="flex items-center gap-4 text-sm text-[var(--color-obsidian)] border-t border-[var(--color-border)] pt-4">
            <div className="flex items-center gap-1.5">
              <Bed className="w-4 h-4 text-[var(--color-muted)]" />
              <span>{property.features.bedrooms} Beds</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Bath className="w-4 h-4 text-[var(--color-muted)]" />
              <span>{property.features.bathrooms} Baths</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Maximize className="w-4 h-4 text-[var(--color-muted)]" />
              <span>{formatNumber(property.features.squareFeet)} sqft</span>
            </div>
          </div>

          {/* Tags */}
          {property.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {property.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2 py-1 bg-[var(--color-mist)] text-[var(--color-muted)] uppercase tracking-wide"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
}