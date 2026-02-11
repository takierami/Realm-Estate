import { useParams, useNavigate, Link } from 'react-router';
import { useState, useEffect } from 'react';
import { 
  Heart, Share2, MapPin, Bed, Bath, Maximize, Calendar, Eye, 
  ChevronLeft, ChevronRight, X, Phone, Mail, Calculator 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getPropertyById, getAgentById, properties } from '@/lib/data/mockData';
import { useAppStore } from '@/lib/store/appStore';
import { 
  formatCurrency, formatCurrencyFull, formatSqft, 
  formatRelativeTime, calculateMortgage 
} from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import { Modal } from '@/components/ui/Modal';
import { Tabs } from '@/components/ui/Tabs';
import { PropertyCard } from '@/components/composite/PropertyCard';

export function PropertyDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const property = getPropertyById(id || '');
  const agent = property ? getAgentById(property.agentId) : undefined;
  
  const { isFavorite, addFavorite, removeFavorite, addRecentlyViewed } = useAppStore();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  
  // Mortgage calculator state
  const [downPayment, setDownPayment] = useState(20);
  const [interestRate, setInterestRate] = useState(6.5);
  const [loanTerm, setLoanTerm] = useState(30);
  
  useEffect(() => {
    if (property) {
      addRecentlyViewed(property.id);
    }
  }, [property, addRecentlyViewed]);
  
  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-4">Property Not Found</h2>
          <Button onClick={() => navigate('/properties')}>
            Back to Properties
          </Button>
        </div>
      </div>
    );
  }
  
  const favorite = isFavorite(property.id);
  const mortgageCalc = property ? calculateMortgage(
    property.price,
    downPayment,
    interestRate,
    loanTerm
  ) : null;
  
  // Get similar properties
  const similarProperties = properties
    .filter(p => 
      p.id !== property.id &&
      p.neighborhood === property.neighborhood &&
      p.status === 'For Sale'
    )
    .slice(0, 3);
  
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: property.title,
          text: property.description,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    }
  };
  
  const nextImage = () => {
    setSelectedImageIndex((prev) => 
      prev === property.images.length - 1 ? 0 : prev + 1
    );
  };
  
  const prevImage = () => {
    setSelectedImageIndex((prev) => 
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };
  
  return (
    <div className="min-h-screen bg-background">
      {/* Image Gallery */}
      <div className="relative">
        <div className="grid grid-cols-4 gap-2 max-h-[600px]">
          {/* Main Image */}
          <div 
            className="col-span-4 md:col-span-3 relative cursor-pointer group overflow-hidden"
            onClick={() => setIsGalleryOpen(true)}
          >
            <img
              src={property.images[selectedImageIndex]}
              alt={property.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
              <Eye className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            
            {/* Navigation Arrows */}
            <button
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
          
          {/* Thumbnail Grid */}
          <div className="hidden md:grid grid-rows-3 gap-2">
            {property.images.slice(1, 4).map((image, idx) => (
              <div
                key={idx}
                className="relative cursor-pointer overflow-hidden group"
                onClick={() => {
                  setSelectedImageIndex(idx + 1);
                  setIsGalleryOpen(true);
                }}
              >
                <img
                  src={image}
                  alt={`${property.title} ${idx + 2}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {idx === 2 && property.images.length > 4 && (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                    <span className="text-white font-semibold">
                      +{property.images.length - 4} more
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <div>
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-sm font-medium rounded-full mb-3">
                    {property.status}
                  </span>
                  <h1 className="text-fluid-3xl font-serif mb-2">{property.title}</h1>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="w-5 h-5" />
                    <span>{property.address}, {property.neighborhood}, {property.city}, {property.state} {property.zipCode}</span>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Button
                    variant={favorite ? 'accent' : 'outline'}
                    size="sm"
                    onClick={() => favorite ? removeFavorite(property.id) : addFavorite(property.id)}
                  >
                    <Heart className={favorite ? 'fill-current' : ''} />
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleShare}>
                    <Share2 />
                  </Button>
                </div>
              </div>
              
              <div className="text-4xl font-bold text-accent mb-6">
                {formatCurrencyFull(property.price)}
              </div>
              
              {/* Quick Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-4 bg-muted/50 rounded-lg">
                  <div className="flex items-center gap-2 text-muted-foreground mb-1">
                    <Bed className="w-5 h-5" />
                    <span className="text-sm">Bedrooms</span>
                  </div>
                  <div className="text-2xl font-semibold">{property.bedrooms}</div>
                </div>
                <div className="p-4 bg-muted/50 rounded-lg">
                  <div className="flex items-center gap-2 text-muted-foreground mb-1">
                    <Bath className="w-5 h-5" />
                    <span className="text-sm">Bathrooms</span>
                  </div>
                  <div className="text-2xl font-semibold">{property.bathrooms}</div>
                </div>
                <div className="p-4 bg-muted/50 rounded-lg">
                  <div className="flex items-center gap-2 text-muted-foreground mb-1">
                    <Maximize className="w-5 h-5" />
                    <span className="text-sm">Square Feet</span>
                  </div>
                  <div className="text-2xl font-semibold">{property.sqft.toLocaleString()}</div>
                </div>
                <div className="p-4 bg-muted/50 rounded-lg">
                  <div className="flex items-center gap-2 text-muted-foreground mb-1">
                    <Calendar className="w-5 h-5" />
                    <span className="text-sm">Year Built</span>
                  </div>
                  <div className="text-2xl font-semibold">{property.yearBuilt}</div>
                </div>
              </div>
            </div>
            
            {/* Tabs */}
            <Tabs
              tabs={[
                {
                  id: 'overview',
                  label: 'Overview',
                  content: (
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-xl font-semibold mb-3">Description</h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {property.description}
                        </p>
                      </div>
                      
                      <div>
                        <h3 className="text-xl font-semibold mb-3">Property Details</h3>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <span className="text-sm text-muted-foreground">Property Type</span>
                            <p className="font-medium">{property.type}</p>
                          </div>
                          <div>
                            <span className="text-sm text-muted-foreground">Lot Size</span>
                            <p className="font-medium">{property.lotSize.toLocaleString()} sqft</p>
                          </div>
                          <div>
                            <span className="text-sm text-muted-foreground">Listed</span>
                            <p className="font-medium">{formatRelativeTime(property.listed)}</p>
                          </div>
                          <div>
                            <span className="text-sm text-muted-foreground">Views</span>
                            <p className="font-medium">{property.views}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ),
                },
                {
                  id: 'features',
                  label: 'Features',
                  content: (
                    <div>
                      <h3 className="text-xl font-semibold mb-4">Property Features</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {property.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-accent rounded-full" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ),
                },
                {
                  id: 'mortgage',
                  label: 'Mortgage Calculator',
                  content: (
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-xl font-semibold mb-4">
                          <Calculator className="w-5 h-5 inline mr-2" />
                          Calculate Your Monthly Payment
                        </h3>
                        
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium mb-2">
                              Down Payment: {downPayment}%
                            </label>
                            <input
                              type="range"
                              min="5"
                              max="50"
                              step="5"
                              value={downPayment}
                              onChange={(e) => setDownPayment(parseInt(e.target.value))}
                              className="w-full accent-accent"
                            />
                            <div className="text-sm text-muted-foreground mt-1">
                              {formatCurrencyFull(property.price * (downPayment / 100))}
                            </div>
                          </div>
                          
                          <div>
                            <label className="block text-sm font-medium mb-2">
                              Interest Rate: {interestRate}%
                            </label>
                            <input
                              type="range"
                              min="3"
                              max="10"
                              step="0.1"
                              value={interestRate}
                              onChange={(e) => setInterestRate(parseFloat(e.target.value))}
                              className="w-full accent-accent"
                            />
                          </div>
                          
                          <div>
                            <label className="block text-sm font-medium mb-2">
                              Loan Term: {loanTerm} years
                            </label>
                            <div className="flex gap-2">
                              {[15, 20, 30].map(term => (
                                <button
                                  key={term}
                                  onClick={() => setLoanTerm(term)}
                                  className={`px-4 py-2 rounded-md font-medium transition-colors ${
                                    loanTerm === term
                                      ? 'bg-accent text-accent-foreground'
                                      : 'bg-muted text-muted-foreground hover:bg-muted/80'
                                  }`}
                                >
                                  {term}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {mortgageCalc && (
                        <div className="p-6 bg-accent/10 rounded-lg">
                          <div className="text-center mb-4">
                            <div className="text-sm text-muted-foreground mb-1">
                              Estimated Monthly Payment
                            </div>
                            <div className="text-4xl font-bold text-accent">
                              {formatCurrencyFull(mortgageCalc.monthlyPayment)}/mo
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                            <div>
                              <div className="text-sm text-muted-foreground">Total Payment</div>
                              <div className="font-semibold">{formatCurrencyFull(mortgageCalc.totalPayment)}</div>
                            </div>
                            <div>
                              <div className="text-sm text-muted-foreground">Total Interest</div>
                              <div className="font-semibold">{formatCurrencyFull(mortgageCalc.totalInterest)}</div>
                            </div>
                          </div>
                        </div>
                      )}
                      
                      <p className="text-xs text-muted-foreground">
                        * This calculator provides estimates only. Actual payments may vary based on additional factors like property taxes, insurance, and HOA fees.
                      </p>
                    </div>
                  ),
                },
              ]}
            />
          </div>
          
          {/* Sidebar */}
          <div className="space-y-6">
            {/* Agent Card */}
            {agent && (
              <Card>
                <CardHeader>
                  <h3 className="text-lg font-semibold">Contact Agent</h3>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={agent.image}
                      alt={agent.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-semibold">{agent.name}</h4>
                      <p className="text-sm text-muted-foreground">{agent.title}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <a href={`tel:${agent.phone}`}>
                      <Button variant="accent" size="md" className="w-full">
                        <Phone className="w-4 h-4" />
                        Call Agent
                      </Button>
                    </a>
                    <Button
                      variant="outline"
                      size="md"
                      className="w-full"
                      onClick={() => setIsContactModalOpen(true)}
                    >
                      <Mail className="w-4 h-4" />
                      Send Message
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
            
            {/* Property Highlights */}
            <Card>
              <CardHeader>
                <h3 className="text-lg font-semibold">Property Highlights</h3>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Price per sqft</span>
                    <span className="font-medium">
                      {formatCurrency(property.price / property.sqft)}/sqft
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Property Type</span>
                    <span className="font-medium">{property.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Status</span>
                    <span className="font-medium">{property.status}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Neighborhood</span>
                    <span className="font-medium">{property.neighborhood}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        
        {/* Similar Properties */}
        {similarProperties.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-serif mb-6">Similar Properties</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {similarProperties.map(prop => (
                <PropertyCard key={prop.id} property={prop} />
              ))}
            </div>
          </div>
        )}
      </div>
      
      {/* Fullscreen Gallery Modal */}
      <Modal
        isOpen={isGalleryOpen}
        onClose={() => setIsGalleryOpen(false)}
        size="full"
      >
        <div className="relative h-full flex items-center justify-center bg-black p-4">
          <button
            onClick={() => setIsGalleryOpen(false)}
            className="absolute top-4 right-4 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center z-10"
          >
            <X className="w-6 h-6 text-white" />
          </button>
          
          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center z-10"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
          
          <img
            src={property.images[selectedImageIndex]}
            alt={`${property.title} ${selectedImageIndex + 1}`}
            className="max-w-full max-h-full object-contain"
          />
          
          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center z-10"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>
          
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm">
            {selectedImageIndex + 1} / {property.images.length}
          </div>
        </div>
      </Modal>
      
      {/* Contact Modal */}
      <Modal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
        title="Contact Agent"
        size="md"
      >
        <div className="p-6 space-y-4">
          <Input label="Name" placeholder="Your name" />
          <Input label="Email" type="email" placeholder="your@email.com" />
          <Input label="Phone" type="tel" placeholder="(555) 555-5555" />
          <div>
            <label className="block text-sm font-medium mb-1.5">Message</label>
            <textarea
              className="w-full px-4 py-2.5 rounded-md border border-border bg-card min-h-[120px] focus:outline-none focus:ring-2 focus:ring-ring"
              placeholder="I'm interested in this property..."
            />
          </div>
          <Button variant="accent" size="lg" className="w-full">
            Send Message
          </Button>
        </div>
      </Modal>
    </div>
  );
}
