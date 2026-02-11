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
import { MapPin, DollarSign, Home, User, Mail, Phone, MessageSquare } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface AgentMatchingModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AgentMatchingModal({ open, onOpenChange }: AgentMatchingModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    propertyType: '',
    priceRange: '',
    location: '',
    timeline: '',
    message: '',
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (step === 1) {
      if (!formData.propertyType || !formData.priceRange || !formData.location) {
        toast.error('Please fill in all required fields');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (!formData.name || !formData.email || !formData.phone) {
        toast.error('Please fill in all required fields');
        return;
      }
      setStep(3);
    }
  };

  const handleSubmit = () => {
    if (!formData.timeline) {
      toast.error('Please select your timeline');
      return;
    }

    // Simulate API call
    setTimeout(() => {
      toast.success('Success! We\'ll match you with the perfect agent within 24 hours.');
      onOpenChange(false);
      setStep(1);
      setFormData({
        name: '',
        email: '',
        phone: '',
        propertyType: '',
        priceRange: '',
        location: '',
        timeline: '',
        message: '',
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
          <DialogTitle className="text-2xl text-[var(--color-obsidian)]">Get Matched with Your Perfect Agent</DialogTitle>
          <DialogDescription className="text-[var(--color-obsidian)]/70">
            Answer a few questions to help us find the best agent for your needs
          </DialogDescription>
        </DialogHeader>

        {/* Progress Indicator */}
        <div className="flex items-center gap-2 mb-6">
          {[1, 2, 3].map((i) => (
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
          {/* Step 1: Property Preferences */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <label className="flex items-center gap-2 text-sm font-medium mb-3 text-[var(--color-obsidian)]">
                  <Home className="w-4 h-4 text-[var(--color-gold)]" />
                  What type of property are you looking for? *
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {['Single Family', 'Condo', 'Townhouse', 'Multi-Family', 'Luxury Estate', 'Investment'].map((type) => (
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
                  What's your price range? *
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    'Under $500K',
                    '$500K - $1M',
                    '$1M - $2M',
                    '$2M - $5M',
                    '$5M - $10M',
                    'Over $10M',
                  ].map((range) => (
                    <button
                      key={range}
                      onClick={() => handleInputChange('priceRange', range)}
                      className={`p-4 border rounded-lg text-left transition-all text-[var(--color-obsidian)] font-medium ${
                        formData.priceRange === range
                          ? 'border-[var(--color-gold)] bg-[var(--color-gold)]/5'
                          : 'border-gray-200 hover:border-[var(--color-gold)]/50'
                      }`}
                    >
                      {range}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm font-medium mb-3 text-[var(--color-obsidian)]">
                  <MapPin className="w-4 h-4 text-[var(--color-gold)]" />
                  Preferred location(s) *
                </label>
                <Input
                  placeholder="e.g., Pacific Heights, Beverly Hills, Tribeca"
                  value={formData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  className="w-full"
                />
              </div>
            </div>
          )}

          {/* Step 2: Contact Information */}
          {step === 2 && (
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
                <label className="flex items-center gap-2 text-sm font-medium mb-3 text-[var(--color-obsidian)]">
                  <MessageSquare className="w-4 h-4 text-[var(--color-gold)]" />
                  Additional Information (Optional)
                </label>
                <textarea
                  placeholder="Tell us more about what you're looking for..."
                  value={formData.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-[var(--color-gold)] focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]/20 transition-all text-[var(--color-obsidian)]"
                />
              </div>
            </div>
          )}

          {/* Step 3: Timeline & Confirmation */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <label className="text-sm font-medium mb-3 block text-[var(--color-obsidian)]">
                  When are you looking to buy/sell? *
                </label>
                <div className="grid grid-cols-1 gap-3">
                  {[
                    'Immediately',
                    'Within 1-3 months',
                    'Within 3-6 months',
                    'Within 6-12 months',
                    'Just exploring',
                  ].map((time) => (
                    <button
                      key={time}
                      onClick={() => handleInputChange('timeline', time)}
                      className={`p-4 border rounded-lg text-left transition-all text-[var(--color-obsidian)] font-medium ${
                        formData.timeline === time
                          ? 'border-[var(--color-gold)] bg-[var(--color-gold)]/5'
                          : 'border-gray-200 hover:border-[var(--color-gold)]/50'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-[var(--color-mist)] p-6 rounded-lg">
                <h3 className="font-semibold mb-4 text-[var(--color-obsidian)]">Review Your Information</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[var(--color-obsidian)]/60">Property Type:</span>
                    <span className="font-medium text-[var(--color-obsidian)]">{formData.propertyType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--color-obsidian)]/60">Price Range:</span>
                    <span className="font-medium text-[var(--color-obsidian)]">{formData.priceRange}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--color-obsidian)]/60">Location:</span>
                    <span className="font-medium text-[var(--color-obsidian)]">{formData.location}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--color-obsidian)]/60">Contact:</span>
                    <span className="font-medium text-[var(--color-obsidian)]">{formData.email}</span>
                  </div>
                </div>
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
          {step < 3 ? (
            <Button variant="accent" onClick={handleNext} className="flex-1">
              Next
            </Button>
          ) : (
            <Button variant="accent" onClick={handleSubmit} className="flex-1">
              Get Matched
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}