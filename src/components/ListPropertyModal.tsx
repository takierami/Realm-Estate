import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { MapPin, DollarSign, Home, User, Mail, Phone, Bed, Bath, Maximize } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface ListPropertyModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ListPropertyModal({ open, onOpenChange }: ListPropertyModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    propertyType: '',
    address: '',
    city: '',
    zipCode: '',
    price: '',
    bedrooms: '',
    bathrooms: '',
    sqft: '',
    description: '',
    listingType: '',
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (step === 1) {
      if (!formData.propertyType || !formData.listingType) {
        toast.error('Please fill in all required fields');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (!formData.address || !formData.city || !formData.zipCode || !formData.price) {
        toast.error('Please fill in all required fields');
        return;
      }
      setStep(3);
    } else if (step === 3) {
      if (!formData.name || !formData.email || !formData.phone) {
        toast.error('Please fill in all required fields');
        return;
      }
      setStep(4);
    }
  };

  const handleSubmit = () => {
    // Simulate API call
    setTimeout(() => {
      toast.success('Success! Your property listing has been submitted. Our team will contact you within 24 hours.');
      onOpenChange(false);
      setStep(1);
      setFormData({
        name: '',
        email: '',
        phone: '',
        propertyType: '',
        address: '',
        city: '',
        zipCode: '',
        price: '',
        bedrooms: '',
        bathrooms: '',
        sqft: '',
        description: '',
        listingType: '',
      });
    }, 1000);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl text-[var(--color-obsidian)]">List Your Property</DialogTitle>
          <DialogDescription className="text-[var(--color-obsidian)]/70">
            Provide details about your property to get started
          </DialogDescription>
        </DialogHeader>

        {/* Progress Indicator */}
        <div className="flex items-center gap-2 mb-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex-1">
              <div
                className={`h-2 rounded-full transition-all duration-300 ${
                  i <= step ? 'bg-[var(--color-gold)]' : 'bg-gray-200'
                }`}
              />
            </div>
          ))}
        </div>

        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {/* Step 1: Property Type & Listing Type */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <label className="flex items-center gap-2 text-sm font-medium mb-3 text-[var(--color-obsidian)]">
                  <Home className="w-4 h-4 text-[var(--color-gold)]" />
                  What type of property? *
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {['Single Family', 'Condo', 'Townhouse', 'Multi-Family', 'Luxury Estate', 'Land'].map((type) => (
                    <button
                      key={type}
                      onClick={() => handleInputChange('propertyType', type)}
                      className={`p-4 border rounded-lg text-left transition-all text-[var(--color-obsidian)] font-medium ${
                        formData.propertyType === type
                          ? 'border-[var(--color-gold)] bg-[var(--color-gold)]/5'
                          : 'border-gray-200 hover:border-[var(--color-gold)]/50'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm font-medium mb-3 text-[var(--color-obsidian)]">
                  <DollarSign className="w-4 h-4 text-[var(--color-gold)]" />
                  Listing type? *
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {['For Sale', 'For Rent'].map((type) => (
                    <button
                      key={type}
                      onClick={() => handleInputChange('listingType', type)}
                      className={`p-4 border rounded-lg text-left transition-all text-[var(--color-obsidian)] font-medium ${
                        formData.listingType === type
                          ? 'border-[var(--color-gold)] bg-[var(--color-gold)]/5'
                          : 'border-gray-200 hover:border-[var(--color-gold)]/50'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Property Details */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <label className="flex items-center gap-2 text-sm font-medium mb-3 text-[var(--color-obsidian)]">
                  <MapPin className="w-4 h-4 text-[var(--color-gold)]" />
                  Property Address *
                </label>
                <Input
                  placeholder="123 Main Street"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  className="w-full"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-3 block text-[var(--color-obsidian)]">
                    City *
                  </label>
                  <Input
                    placeholder="San Francisco"
                    value={formData.city}
                    onChange={(e) => handleInputChange('city', e.target.value)}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-3 block text-[var(--color-obsidian)]">
                    Zip Code *
                  </label>
                  <Input
                    placeholder="94102"
                    value={formData.zipCode}
                    onChange={(e) => handleInputChange('zipCode', e.target.value)}
                    className="w-full"
                  />
                </div>
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm font-medium mb-3 text-[var(--color-obsidian)]">
                  <DollarSign className="w-4 h-4 text-[var(--color-gold)]" />
                  {formData.listingType === 'For Rent' ? 'Monthly Rent' : 'Asking Price'} *
                </label>
                <Input
                  type="number"
                  placeholder={formData.listingType === 'For Rent' ? '5,000' : '1,500,000'}
                  value={formData.price}
                  onChange={(e) => handleInputChange('price', e.target.value)}
                  className="w-full"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium mb-3 text-[var(--color-obsidian)]">
                    <Bed className="w-4 h-4 text-[var(--color-gold)]" />
                    Bedrooms
                  </label>
                  <Input
                    type="number"
                    placeholder="3"
                    value={formData.bedrooms}
                    onChange={(e) => handleInputChange('bedrooms', e.target.value)}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium mb-3 text-[var(--color-obsidian)]">
                    <Bath className="w-4 h-4 text-[var(--color-gold)]" />
                    Bathrooms
                  </label>
                  <Input
                    type="number"
                    placeholder="2"
                    value={formData.bathrooms}
                    onChange={(e) => handleInputChange('bathrooms', e.target.value)}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium mb-3 text-[var(--color-obsidian)]">
                    <Maximize className="w-4 h-4 text-[var(--color-gold)]" />
                    Sq Ft
                  </label>
                  <Input
                    type="number"
                    placeholder="2,500"
                    value={formData.sqft}
                    onChange={(e) => handleInputChange('sqft', e.target.value)}
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Contact Information */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <label className="flex items-center gap-2 text-sm font-medium mb-3 text-[var(--color-obsidian)]">
                  <User className="w-4 h-4 text-[var(--color-gold)]" />
                  Full Name *
                </label>
                <Input
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm font-medium mb-3 text-[var(--color-obsidian)]">
                  <Mail className="w-4 h-4 text-[var(--color-gold)]" />
                  Email Address *
                </label>
                <Input
                  type="email"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="w-full"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm font-medium mb-3 text-[var(--color-obsidian)]">
                  <Phone className="w-4 h-4 text-[var(--color-gold)]" />
                  Phone Number *
                </label>
                <Input
                  type="tel"
                  placeholder="(555) 123-4567"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className="w-full"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-3 block text-[var(--color-obsidian)]">
                  Property Description (Optional)
                </label>
                <textarea
                  placeholder="Tell us more about your property, its unique features, recent renovations, etc."
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-[var(--color-gold)] focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]/20 transition-all text-[var(--color-obsidian)]"
                />
              </div>
            </div>
          )}

          {/* Step 4: Review & Submit */}
          {step === 4 && (
            <div className="space-y-6">
              <div className="bg-[var(--color-mist)] p-6 rounded-lg">
                <h3 className="font-semibold mb-4 text-[var(--color-obsidian)]">Review Your Listing</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[var(--color-obsidian)]/60">Property Type:</span>
                    <span className="font-medium text-[var(--color-obsidian)]">{formData.propertyType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--color-obsidian)]/60">Listing Type:</span>
                    <span className="font-medium text-[var(--color-obsidian)]">{formData.listingType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--color-obsidian)]/60">Address:</span>
                    <span className="font-medium text-[var(--color-obsidian)] text-right">{formData.address}, {formData.city} {formData.zipCode}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--color-obsidian)]/60">Price:</span>
                    <span className="font-medium text-[var(--color-obsidian)]">${Number(formData.price).toLocaleString()}</span>
                  </div>
                  {formData.bedrooms && (
                    <div className="flex justify-between">
                      <span className="text-[var(--color-obsidian)]/60">Bedrooms:</span>
                      <span className="font-medium text-[var(--color-obsidian)]">{formData.bedrooms}</span>
                    </div>
                  )}
                  {formData.bathrooms && (
                    <div className="flex justify-between">
                      <span className="text-[var(--color-obsidian)]/60">Bathrooms:</span>
                      <span className="font-medium text-[var(--color-obsidian)]">{formData.bathrooms}</span>
                    </div>
                  )}
                  {formData.sqft && (
                    <div className="flex justify-between">
                      <span className="text-[var(--color-obsidian)]/60">Square Feet:</span>
                      <span className="font-medium text-[var(--color-obsidian)]">{Number(formData.sqft).toLocaleString()} sq ft</span>
                    </div>
                  )}
                  <div className="flex justify-between pt-3 border-t border-[var(--color-border)]">
                    <span className="text-[var(--color-obsidian)]/60">Contact:</span>
                    <span className="font-medium text-[var(--color-obsidian)]">{formData.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--color-obsidian)]/60">Email:</span>
                    <span className="font-medium text-[var(--color-obsidian)]">{formData.email}</span>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                <p className="text-sm text-[var(--color-obsidian)]">
                  <strong>Next Steps:</strong> Our team will review your listing and contact you within 24 hours to discuss photography, staging, pricing strategy, and marketing plan.
                </p>
              </div>
            </div>
          )}
        </motion.div>

        {/* Navigation Buttons */}
        <div className="flex gap-3 mt-6">
          {step > 1 && (
            <Button variant="outline" onClick={handleBack} className="flex-1">
              Back
            </Button>
          )}
          {step < 4 ? (
            <Button variant="accent" onClick={handleNext} className="flex-1">
              Next
            </Button>
          ) : (
            <Button variant="accent" onClick={handleSubmit} className="flex-1">
              Submit Listing
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
