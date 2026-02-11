import { useParams, useNavigate } from 'react-router';
import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  Bed,
  Bath,
  Maximize,
  MapPin,
  Calendar,
  TrendingUp,
  Heart,
  Share2,
  ChevronLeft,
  ChevronRight,
  X,
  Phone,
  Mail,
  MessageSquare,
} from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Button } from '../components/ui/Button';
import { PropertyCard } from '../components/PropertyCard';
import { getPropertyById, getSimilarProperties, getAgentById } from '../lib/data';
import { formatCurrency, formatNumber, formatRelativeDate, calculateMortgage } from '../lib/utils';
import { useUserStore } from '../lib/store';

export function PropertyDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const property = id ? getPropertyById(id) : undefined;
  const agent = property ? getAgentById(property.agentId) : undefined;
  const similarProperties = id ? getSimilarProperties(id) : [];
  const { savedProperties, toggleSavedProperty, addToViewHistory } = useUserStore();

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [mortgageAmount, setMortgageAmount] = useState(0);

  // Stock property images
  const propertyImages = [
    'https://images.unsplash.com/photo-1746458258536-b9ee5db20a73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920',
    'https://images.unsplash.com/photo-1707299231603-6c0a93e0f7fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920',
    'https://images.unsplash.com/photo-1642979427252-13d5fd18bb61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920',
    'https://images.unsplash.com/photo-1625579002297-aeebbf69de89?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920',
    'https://images.unsplash.com/photo-1768413292551-10011d6c354e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920',
    'https://images.unsplash.com/photo-1568115286680-d203e08a8be6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920',
  ];

  useEffect(() => {
    if (id) {
      addToViewHistory(id);
    }
  }, [id, addToViewHistory]);

  useEffect(() => {
    if (property) {
      const payment = calculateMortgage(property.financials.price * 0.8, 6.5, 30);
      setMortgageAmount(payment);
    }
  }, [property]);

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Property Not Found</h1>
          <Button onClick={() => navigate('/properties')}>Browse Properties</Button>
        </div>
      </div>
    );
  }

  const isSaved = savedProperties.includes(property.id);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % propertyImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + propertyImages.length) % propertyImages.length);
  };

  return (
    <div className="min-h-screen">
      <Header />

      <main className="pt-20">
        {/* Image Gallery */}
        <div className="relative h-[70vh] bg-black">
          <img
            src={propertyImages[currentImageIndex]}
            alt={property.title}
            className="w-full h-full object-cover"
          />

          {/* Navigation Arrows */}
          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/90 hover:bg-white rounded-full shadow-lg transition-colors"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6 text-[var(--color-obsidian)]" />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/90 hover:bg-white rounded-full shadow-lg transition-colors"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6 text-[var(--color-obsidian)]" />
          </button>

          {/* Image Counter */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-black/70 text-white rounded-full text-sm backdrop-blur-sm">
            {currentImageIndex + 1} / {propertyImages.length}
          </div>

          {/* Action Buttons */}
          <div className="absolute top-4 right-4 flex gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => toggleSavedProperty(property.id)}
              className={`p-3 rounded-full backdrop-blur-sm transition-colors ${
                isSaved
                  ? 'bg-[var(--color-gold)] text-[var(--color-obsidian)]'
                  : 'bg-white/90 text-[var(--color-obsidian)] hover:bg-[var(--color-gold)]'
              }`}
            >
              <Heart className={`w-6 h-6 ${isSaved ? 'fill-current' : ''}`} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 bg-white/90 rounded-full hover:bg-white transition-colors backdrop-blur-sm"
            >
              <Share2 className="w-6 h-6 text-[var(--color-obsidian)]" />
            </motion.button>
          </div>
        </div>

        {/* Thumbnail Strip */}
        <div className="bg-black/95 py-4 overflow-x-auto">
          <div className="container-default flex gap-2">
            {propertyImages.map((image, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`flex-shrink-0 w-24 h-16 overflow-hidden transition-all ${
                  index === currentImageIndex
                    ? 'ring-2 ring-[var(--color-gold)] opacity-100'
                    : 'opacity-50 hover:opacity-75'
                }`}
              >
                <img src={image} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Property Details */}
        <div className="container-default py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Header */}
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-3">
                  {property.status === 'pending' && (
                    <span className="px-3 py-1 bg-[var(--color-gold)] text-[var(--color-obsidian)] text-sm font-semibold uppercase">
                      Pending
                    </span>
                  )}
                  {property.featured && (
                    <span className="px-3 py-1 bg-[var(--color-obsidian)] text-white text-sm font-semibold uppercase">
                      Featured
                    </span>
                  )}
                  <span className="px-3 py-1 bg-[var(--color-mist)] text-[var(--color-muted)] text-sm font-semibold uppercase">
                    {property.type.replace('-', ' ')}
                  </span>
                </div>

                <h1 className="text-4xl font-bold mb-4">{property.title}</h1>

                <div className="flex items-center gap-2 text-[var(--color-muted)] mb-4">
                  <MapPin className="w-5 h-5" />
                  <span className="text-lg">
                    {property.location.address}, {property.location.city}, {property.location.state}{' '}
                    {property.location.zipCode}
                  </span>
                </div>

                <div className="flex items-baseline gap-3">
                  <span className="text-5xl font-bold text-[var(--color-obsidian)]">
                    {formatCurrency(property.financials.price)}
                  </span>
                  <span className="text-xl text-[var(--color-muted)]">
                    {formatCurrency(property.financials.pricePerSqFt)}/sqft
                  </span>
                </div>
              </div>

              {/* Key Features */}
              <div className="grid grid-cols-4 gap-6 p-6 bg-[var(--color-mist)] mb-8">
                <div className="text-center">
                  <Bed className="w-8 h-8 mx-auto mb-2 text-[var(--color-gold)]" />
                  <div className="text-2xl font-bold">{property.features.bedrooms}</div>
                  <div className="text-sm text-[var(--color-muted)]">Bedrooms</div>
                </div>
                <div className="text-center">
                  <Bath className="w-8 h-8 mx-auto mb-2 text-[var(--color-gold)]" />
                  <div className="text-2xl font-bold">{property.features.bathrooms}</div>
                  <div className="text-sm text-[var(--color-muted)]">Bathrooms</div>
                </div>
                <div className="text-center">
                  <Maximize className="w-8 h-8 mx-auto mb-2 text-[var(--color-gold)]" />
                  <div className="text-2xl font-bold">{formatNumber(property.features.squareFeet)}</div>
                  <div className="text-sm text-[var(--color-muted)]">Sq Ft</div>
                </div>
                <div className="text-center">
                  <Calendar className="w-8 h-8 mx-auto mb-2 text-[var(--color-gold)]" />
                  <div className="text-2xl font-bold">{property.features.yearBuilt}</div>
                  <div className="text-sm text-[var(--color-muted)]">Built</div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">Property Description</h2>
                <p className="text-[var(--color-muted)] leading-relaxed text-lg">
                  {property.description}
                </p>
              </div>

              {/* Amenities */}
              <div className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">Amenities & Features</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {property.amenities.map((amenity) => (
                    <div key={amenity} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-[var(--color-gold)]" />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Property Details */}
              <div className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">Property Details</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex justify-between py-3 border-b border-[var(--color-border)]">
                    <span className="text-[var(--color-muted)]">Property Type</span>
                    <span className="font-medium">{property.type.replace('-', ' ')}</span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-[var(--color-border)]">
                    <span className="text-[var(--color-muted)]">Status</span>
                    <span className="font-medium capitalize">{property.status}</span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-[var(--color-border)]">
                    <span className="text-[var(--color-muted)]">Year Built</span>
                    <span className="font-medium">{property.features.yearBuilt}</span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-[var(--color-border)]">
                    <span className="text-[var(--color-muted)]">Parking</span>
                    <span className="font-medium">{property.features.parkingSpaces} spaces</span>
                  </div>
                  {property.financials.hoaFees && (
                    <div className="flex justify-between py-3 border-b border-[var(--color-border)]">
                      <span className="text-[var(--color-muted)]">HOA Fees</span>
                      <span className="font-medium">{formatCurrency(property.financials.hoaFees)}/mo</span>
                    </div>
                  )}
                  <div className="flex justify-between py-3 border-b border-[var(--color-border)]">
                    <span className="text-[var(--color-muted)]">MLS Number</span>
                    <span className="font-medium">{property.mlsNumber}</span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-[var(--color-border)]">
                    <span className="text-[var(--color-muted)]">Listed</span>
                    <span className="font-medium">{formatRelativeDate(property.listedDate)}</span>
                  </div>
                </div>
              </div>

              {/* Mortgage Calculator */}
              <div className="p-6 bg-[var(--color-mist)]">
                <h2 className="text-2xl font-semibold mb-4">Estimated Monthly Payment</h2>
                <div className="text-4xl font-bold text-[var(--color-gold)] mb-2">
                  {formatCurrency(mortgageAmount)}
                </div>
                <p className="text-sm text-[var(--color-muted)] mb-4">
                  Based on 20% down, 6.5% interest rate, 30-year fixed mortgage
                </p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Principal & Interest</span>
                    <span>{formatCurrency(mortgageAmount)}</span>
                  </div>
                  {property.financials.propertyTax && (
                    <div className="flex justify-between">
                      <span>Property Tax</span>
                      <span>{formatCurrency(property.financials.propertyTax)}</span>
                    </div>
                  )}
                  {property.financials.insurance && (
                    <div className="flex justify-between">
                      <span>Insurance</span>
                      <span>{formatCurrency(property.financials.insurance)}</span>
                    </div>
                  )}
                  {property.financials.hoaFees && (
                    <div className="flex justify-between">
                      <span>HOA Fees</span>
                      <span>{formatCurrency(property.financials.hoaFees)}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              {/* Contact Agent Card */}
              {agent && (
                <div className="sticky top-24 bg-white border border-[var(--color-border)] p-6 mb-6">
                  <h3 className="text-xl font-semibold mb-4">Contact Agent</h3>
                  
                  <div className="flex items-center gap-4 mb-6">
                    <img
                      src={agent.photoUrl}
                      alt={agent.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-semibold text-lg">{agent.name}</div>
                      <div className="text-sm text-[var(--color-muted)]">{agent.title}</div>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="w-4 h-4 text-[var(--color-gold)]" />
                      <span>{agent.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Mail className="w-4 h-4 text-[var(--color-gold)]" />
                      <span>{agent.email}</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Button variant="accent" className="w-full" magnetic>
                      <Phone className="w-5 h-5" />
                      Call Agent
                    </Button>
                    <Button variant="outline" className="w-full">
                      <MessageSquare className="w-5 h-5" />
                      Send Message
                    </Button>
                    <Button variant="ghost" className="w-full">
                      Schedule Tour
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Similar Properties */}
        {similarProperties.length > 0 && (
          <section className="py-16 bg-[var(--color-mist)]">
            <div className="container-default">
              <h2 className="text-3xl font-bold mb-8">Similar Properties</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {similarProperties.map((prop, index) => (
                  <PropertyCard key={prop.id} property={prop} index={index} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
